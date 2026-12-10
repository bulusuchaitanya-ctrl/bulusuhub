/**
 * bulusuhub.com subscriber backend (Google Apps Script + Google Sheet)
 *
 * What it does
 *  - doPost:  receives an email from the website's subscribe form and stores it in the
 *             "Subscribers" sheet (no duplicates; re-subscribing reactivates).
 *  - doGet:   handles one-click unsubscribe links sent in every email.
 *  - welcome email: every new subscriber gets a short welcome with the latest note.
 *  - autoSendNewNotes: checks bulusuhub.com/notes.json every hour and emails each NEW note
 *             to all active subscribers, once. Run installTriggers() once to switch it on.
 *  - sendNextPost: emails the next unsent row of the "Outbox" sheet (manual extras).
 *
 * Setup: see SETUP.md. Run setup() once from the editor before deploying.
 */

var SETTINGS = {
  FROM_NAME: "Chaiitanya Bulusu",
  REPLY_TO: "bulusu@bulusuhub.com",
  SITE_URL: "https://bulusuhub.com",
  // This script's own web app address (Deploy > Manage deployments). Used in unsubscribe links.
  WEB_APP_URL: "https://script.google.com/macros/s/AKfycbwvdPq1GdybxLeiD-VylwbRYYixAZ-mhce6ojcgL4WuxfUlP-9yJs2GPpbRHAAAyt38/exec",
  // Required by US anti-spam law (CAN-SPAM) in every commercial email: a valid postal address.
  // A PO box or a registered business address is fine.
  POSTAL_ADDRESS: "REPLACE WITH YOUR POSTAL ADDRESS OR PO BOX"
};

// The Google Sheet that stores subscribers, outbox and ideas ("bulusuhub subscribers").
var SHEET_ID = "19HdN9mN9EokITfmV8IUCrr0SWt02ghXCWSojFNV__9g";
function book() { return SpreadsheetApp.openById(SHEET_ID); }

var SUBS = "Subscribers";
var OUTBOX = "Outbox";
var IDEAS = "Ideas";
var STATS = "Stats";
var NETS = ["linkedin", "x", "facebook", "whatsapp", "telegram", "copy", "native"];

/** Run once from the editor. Creates the sheets and a private unsubscribe secret. */
function setup() {
  var ss = book();
  var s = ss.getSheetByName(SUBS) || ss.insertSheet(SUBS);
  if (s.getLastRow() === 0) {
    s.appendRow(["Email", "Status", "Subscribed at", "Source", "Page", "Unsubscribed at"]);
    s.setFrozenRows(1);
    s.getRange("A1:F1").setFontWeight("bold");
  }
  var o = ss.getSheetByName(OUTBOX) || ss.insertSheet(OUTBOX);
  if (o.getLastRow() === 0) {
    o.appendRow(["Title", "URL", "Summary", "Sent at", "Recipients"]);
    o.setFrozenRows(1);
    o.getRange("A1:E1").setFontWeight("bold");
  }
  var i = ss.getSheetByName(IDEAS) || ss.insertSheet(IDEAS);
  if (i.getLastRow() === 0) {
    i.appendRow(["Received at", "Name", "Role", "Idea", "Status (type: approved)"]);
    i.setFrozenRows(1);
    i.getRange("A1:E1").setFontWeight("bold");
    i.setColumnWidth(4, 480);
  }
  var props = PropertiesService.getScriptProperties();
  if (!props.getProperty("SECRET")) props.setProperty("SECRET", Utilities.getUuid() + Utilities.getUuid());
  Logger.log("Setup complete.");
}

/** Website form posts here. */
function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p.type === "idea") return saveIdea(p);
  if (p.type === "inquiry") return saveInquiry(p);
  var email = String(p.email || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) return json({ ok: false, error: "invalid" });

  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sheet = book().getSheetByName(SUBS);
    var row = findRow(sheet, email);
    var now = new Date();
    if (row) {
      if (sheet.getRange(row, 2).getValue() !== "active") {
        sheet.getRange(row, 2, 1, 5).setValues([["active", now, clip(p.source), clip(p.page), ""]]);
        try { sendWelcome(email); } catch (err) { Logger.log("Welcome email failed: " + err); }
      }
      return json({ ok: true, status: "exists" });
    }
    sheet.appendRow([email, "active", now, clip(p.source), clip(p.page), ""]);
    try { sendWelcome(email); } catch (err) { Logger.log("Welcome email failed: " + err); }
    return json({ ok: true, status: "added" });
  } finally {
    lock.releaseLock();
  }
}

/** Unsubscribe links land here: ?action=unsubscribe&email=...&t=... */
function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === "ideas") return json({ ideas: approvedIdeas() });
  if (p.action === "hit") return json(bump(p.slug, "view"));
  if (p.action === "share") return json(bump(p.slug, String(p.net || "")));
  if (p.action === "stats") return json(bump(p.slug, null));
  if (p.action === "unsubscribe" && p.email && p.t === token(p.email)) {
    var sheet = book().getSheetByName(SUBS);
    var row = findRow(sheet, String(p.email).toLowerCase());
    if (row) sheet.getRange(row, 2, 1, 5).setValues([["unsubscribed",
      sheet.getRange(row, 3).getValue(), sheet.getRange(row, 4).getValue(), sheet.getRange(row, 5).getValue(), new Date()]]);
    return page("You are unsubscribed", "You will not receive further emails. You can subscribe again anytime at " + SETTINGS.SITE_URL + ".");
  }
  return page("bulusuhub.com", "Nothing to see here. Visit " + SETTINGS.SITE_URL + ".");
}

/**
 * Sends the next unsent Outbox row to every active subscriber.
 * Add a row to Outbox (Title, URL, Summary), then run this, or let a daily trigger run it.
 */
function sendNextPost() {
  var ss = book();
  var outbox = ss.getSheetByName(OUTBOX);
  var rows = outbox.getDataRange().getValues();
  var r = -1;
  for (var i = 1; i < rows.length; i++) { if (rows[i][0] && !rows[i][3]) { r = i; break; } }
  if (r < 0) { Logger.log("Nothing to send."); return; }
  var title = rows[r][0], url = rows[r][1], summary = rows[r][2];

  var subs = ss.getSheetByName(SUBS).getDataRange().getValues().slice(1)
    .filter(function (x) { return x[1] === "active"; }).map(function (x) { return x[0]; });
  var quota = MailApp.getRemainingDailyQuota();
  if (subs.length > quota) {
    throw new Error("Daily email quota is " + quota + " but there are " + subs.length +
      " active subscribers. Nothing was sent. Move the list to a newsletter service (see SETUP.md).");
  }

  subs.forEach(function (email) { mailNote(email, title, url, summary, "Daily note"); });

  outbox.getRange(r + 1, 4, 1, 2).setValues([[new Date(), subs.length]]);
  Logger.log("Sent '" + title + "' to " + subs.length + " subscribers.");
}

// ---------- emails ----------
function footerLines(email) {
  var unsub = (SETTINGS.WEB_APP_URL || ScriptApp.getService().getUrl()) + "?action=unsubscribe&email=" + encodeURIComponent(email) + "&t=" + token(email);
  var addr = /REPLACE/i.test(SETTINGS.POSTAL_ADDRESS) ? "" : SETTINGS.POSTAL_ADDRESS;
  return { unsub: unsub, addr: addr };
}

/** One note email to one subscriber. */
function mailNote(email, title, url, summary, kicker) {
  var f = footerLines(email);
  var html =
    '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#15181d;line-height:1.6">' +
    '<p style="font:600 12px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#b4431a">' + escapeHtml(kicker) + '</p>' +
    '<h1 style="font-size:24px;line-height:1.25;margin:8px 0 14px">' + escapeHtml(title) + '</h1>' +
    '<p style="font-size:17px;color:#3a3f47">' + escapeHtml(summary) + '</p>' +
    '<p><a href="' + url + '" style="display:inline-block;background:#15181d;color:#fff;text-decoration:none;font:600 14px Arial,sans-serif;padding:11px 16px;border-radius:6px">Read the note</a></p>' +
    '<hr style="border:0;border-top:1px solid #e6e4de;margin:28px 0 14px">' +
    '<p style="font:12px Arial,sans-serif;color:#9aa0a9">You are receiving this because you subscribed at bulusuhub.com.<br>' +
    (f.addr ? escapeHtml(f.addr) + '<br>' : '') + '<a href="' + f.unsub + '" style="color:#9aa0a9">Unsubscribe</a></p></div>';
  var text = title + "\n\n" + summary + "\n\nRead: " + url + "\n\n--\n" + (f.addr ? f.addr + "\n" : "") + "Unsubscribe: " + f.unsub;
  MailApp.sendEmail({ to: email, subject: title, body: text, htmlBody: html, name: SETTINGS.FROM_NAME, replyTo: SETTINGS.REPLY_TO });
}

/** Sent once to each new subscriber, with the latest note. */
function sendWelcome(email) {
  var latest = fetchNotes()[0];
  var f = footerLines(email);
  var noteHtml = latest ? '<p style="font-size:17px;color:#3a3f47">Here is the latest one to start with:</p>' +
    '<p style="font-size:18px;margin:0 0 6px"><strong>' + escapeHtml(latest.title) + '</strong></p>' +
    '<p style="font-size:16px;color:#3a3f47">' + escapeHtml(latest.summary || "") + '</p>' +
    '<p><a href="' + latest.link + '" style="display:inline-block;background:#15181d;color:#fff;text-decoration:none;font:600 14px Arial,sans-serif;padding:11px 16px;border-radius:6px">Read the note</a></p>' : "";
  var html =
    '<div style="font-family:Georgia,serif;max-width:560px;margin:0 auto;color:#15181d;line-height:1.6">' +
    '<p style="font:600 12px Arial,sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#b4431a">Welcome</p>' +
    '<h1 style="font-size:24px;line-height:1.25;margin:8px 0 14px">Thanks for subscribing.</h1>' +
    '<p style="font-size:17px;color:#3a3f47">You will get each new note on industrial AI by email: what works on the plant floor, what stalls, and why. Reply to any email to reach me directly.</p>' +
    noteHtml +
    '<p style="font-size:17px;color:#3a3f47">CB</p>' +
    '<hr style="border:0;border-top:1px solid #e6e4de;margin:28px 0 14px">' +
    '<p style="font:12px Arial,sans-serif;color:#9aa0a9">You are receiving this because you subscribed at bulusuhub.com.<br>' +
    (f.addr ? escapeHtml(f.addr) + '<br>' : '') + '<a href="' + f.unsub + '" style="color:#9aa0a9">Unsubscribe</a></p></div>';
  var text = "Thanks for subscribing.\n\nYou will get each new note on industrial AI by email. Reply to any email to reach me directly.\n\n" +
    (latest ? "Latest note: " + latest.title + "\n" + latest.link + "\n\n" : "") + "CB\n\n--\n" + (f.addr ? f.addr + "\n" : "") + "Unsubscribe: " + f.unsub;
  MailApp.sendEmail({ to: email, subject: "Welcome to the daily notes", body: text, htmlBody: html, name: SETTINGS.FROM_NAME, replyTo: SETTINGS.REPLY_TO });
}

/** The site's list of notes, newest first, each with an absolute link. */
function fetchNotes() {
  try {
    var res = UrlFetchApp.fetch(SETTINGS.SITE_URL + "/notes.json?ts=" + Date.now(), { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return [];
    var seen = {}, out = [];
    JSON.parse(res.getContentText()).forEach(function (n) {
      if (!n.id || seen[n.id]) return; seen[n.id] = true;
      n.link = SETTINGS.SITE_URL + String(n.url || "").replace(/^https?:\/\/[^\/]+/, "");
      out.push(n);
    });
    return out.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
  } catch (err) { Logger.log(err); return []; }
}

/** Runs every hour: emails each note that has not been emailed yet, once.
 *  First run: notes older than 2 days are marked as already sent, so subscribers are not flooded. */
function autoSendNewNotes() {
  var notes = fetchNotes();
  if (!notes.length) return;
  var props = PropertiesService.getScriptProperties();
  var sent = JSON.parse(props.getProperty("SENT_NOTES") || "null");
  if (!sent) {
    sent = {};
    var cutoff = Utilities.formatDate(new Date(Date.now() - 2 * 864e5), "UTC", "yyyy-MM-dd");
    notes.forEach(function (n) { if (String(n.date) < cutoff) sent[n.id] = "skipped"; });
  }
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(5000)) return;
  try {
    var ss = book();
    notes.slice().reverse().forEach(function (n) {
      if (sent[n.id]) return;
      var subs = ss.getSheetByName(SUBS).getDataRange().getValues().slice(1)
        .filter(function (x) { return x[1] === "active"; }).map(function (x) { return x[0]; });
      if (subs.length > MailApp.getRemainingDailyQuota()) { Logger.log("Not enough email quota today; will retry next hour."); return; }
      subs.forEach(function (email) { mailNote(email, n.title, n.link, n.summary || "", "Daily note"); });
      sent[n.id] = new Date().toISOString();
      ss.getSheetByName(OUTBOX).appendRow([n.title, n.link, n.summary || "", new Date(), subs.length]);
      props.setProperty("SENT_NOTES", JSON.stringify(sent));
    });
    props.setProperty("SENT_NOTES", JSON.stringify(sent));
  } finally {
    lock.releaseLock();
  }
}

/** Run once from the editor: checks for new notes every hour. Safe to run again. */
function installTriggers() {
  ScriptApp.getProjectTriggers().forEach(function (t) {
    if (t.getHandlerFunction() === "autoSendNewNotes" || t.getHandlerFunction() === "sendNextPost") ScriptApp.deleteTrigger(t);
  });
  ScriptApp.newTrigger("autoSendNewNotes").timeBased().everyHours(1).create();
  autoSendNewNotes();
  Logger.log("Hourly note emails are on.");
}

// ---------- ideas (community page) ----------
/** Stores an idea as "pending". Change the Status cell to "approved" to show it on the idea wall. */
/** Notes from the "Send a note" form on the home page: saved to the Inquiries tab and emailed to you. */
function saveInquiry(p) {
  var email = String(p.email || "").trim().toLowerCase();
  var name = String(p.name || "").trim().slice(0, 120);
  var org = String(p.org || "").trim().slice(0, 160);
  var msg = String(p.message || "").trim().slice(0, 3000);
  if (!name || !org || msg.length < 3 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return json({ ok: false, error: "invalid" });
  var role = String(p.role || "").trim().slice(0, 120), interest = String(p.interest || "").trim().slice(0, 80);
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var b = book(), sh = b.getSheetByName("Inquiries");
    if (!sh) { sh = b.insertSheet("Inquiries"); sh.appendRow(["Received", "Name", "Email", "Company", "Role", "Interested in", "Message", "Page", "Status"]); sh.setFrozenRows(1); }
    sh.appendRow([new Date(), name, email, org, role, interest, msg, clip(p.page), "new"]);
  } finally {
    lock.releaseLock();
  }
  try {
    MailApp.sendEmail({
      to: SETTINGS.REPLY_TO,
      replyTo: email,
      name: "bulusuhub.com",
      subject: "New note from bulusuhub.com: " + name + " (" + org + "), " + interest,
      body: "Name: " + name + "\nEmail: " + email + "\nCompany: " + org + "\nRole: " + role + "\nInterested in: " + interest + "\n\n" + msg +
            "\n\nReply to this email to answer " + name + " directly. Saved in the Inquiries tab of your Google Sheet."
    });
  } catch (err) {}
  return json({ ok: true });
}

function saveIdea(p) {
  var idea = String(p.idea || "").trim().slice(0, 1000);
  if (idea.length < 10) return json({ ok: false, error: "too short" });
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    book().getSheetByName(IDEAS)
      .appendRow([new Date(), clip(p.name), String(p.role || "").slice(0, 100), idea, "pending"]);
  } finally { lock.releaseLock(); }
  return json({ ok: true });
}

/** Approved ideas, newest first. Only name, role, idea and date are made public. */
function approvedIdeas() {
  var sheet = book().getSheetByName(IDEAS);
  if (!sheet || sheet.getLastRow() < 2) return [];
  return sheet.getRange(2, 1, sheet.getLastRow() - 1, 5).getValues()
    .filter(function (r) { return String(r[4]).trim().toLowerCase() === "approved" && r[3]; })
    .map(function (r) {
      return { date: Utilities.formatDate(new Date(r[0]), "UTC", "yyyy-MM-dd"), name: String(r[1]), role: String(r[2]), idea: String(r[3]) };
    })
    .reverse()
    .slice(0, 60);
}

// ---------- article views and shares ----------
function statsSheet() {
  var ss = book();
  var s = ss.getSheetByName(STATS);
  if (!s) {
    s = ss.insertSheet(STATS);
    s.appendRow(["Article", "Views", "Shares", "LinkedIn", "X", "Facebook", "WhatsApp", "Telegram", "Copy link", "Phone share", "Last viewed"]);
    s.setFrozenRows(1);
    s.getRange("A1:K1").setFontWeight("bold");
  }
  return s;
}

/** kind: "view", a network name from NETS, or null to just read the counts. */
function bump(slug, kind) {
  slug = String(slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 80);
  if (!slug) return { ok: false };
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var s = statsSheet(), last = s.getLastRow(), row = 0;
    if (last >= 2) {
      var ids = s.getRange(2, 1, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) if (String(ids[i][0]) === slug) { row = i + 2; break; }
    }
    if (!row) {
      if (!kind) return { ok: true, views: 0, shares: 0 };
      s.appendRow([slug, 0, 0, 0, 0, 0, 0, 0, 0, 0, ""]);
      row = s.getLastRow();
    }
    var r = s.getRange(row, 1, 1, 11).getValues()[0];
    var changed = false;
    if (kind === "view") { r[1] = (+r[1] || 0) + 1; r[10] = new Date(); changed = true; }
    else if (kind) {
      var k = NETS.indexOf(kind);
      if (k >= 0) { r[2] = (+r[2] || 0) + 1; r[3 + k] = (+r[3 + k] || 0) + 1; changed = true; }
    }
    if (changed) s.getRange(row, 1, 1, 11).setValues([r]);
    return { ok: true, views: +r[1] || 0, shares: +r[2] || 0 };
  } finally {
    lock.releaseLock();
  }
}

// ---------- helpers ----------
function findRow(sheet, email) {
  var last = sheet.getLastRow();
  if (last < 2) return 0;
  var vals = sheet.getRange(2, 1, last - 1, 1).getValues();
  for (var i = 0; i < vals.length; i++) if (String(vals[i][0]).toLowerCase() === email) return i + 2;
  return 0;
}
function token(email) {
  var secret = PropertiesService.getScriptProperties().getProperty("SECRET");
  var sig = Utilities.computeHmacSha256Signature(String(email).toLowerCase(), secret);
  return Utilities.base64EncodeWebSafe(sig).slice(0, 22);
}
function clip(s) { return String(s || "").slice(0, 120); }
function escapeHtml(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function json(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
function page(h, msg) {
  return HtmlService.createHtmlOutput('<div style="font-family:Georgia,serif;max-width:520px;margin:80px auto;padding:0 24px;color:#15181d"><h1 style="font-size:28px">' +
    escapeHtml(h) + '</h1><p style="color:#5f6672;font-size:18px">' + escapeHtml(msg) + '</p></div>').setTitle(h);
}
