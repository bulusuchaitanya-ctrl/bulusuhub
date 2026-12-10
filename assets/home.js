/* Home page motion and the consulting inquiry form. Settings live in data/content.js. */
(function () {
  var CFG = window.SITE_CONFIG || {};
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* Announcement bar */
  var A = CFG.ANNOUNCE || {};
  var bar = $("announce");
  if (bar && A.show !== false) {
    var key = "cb_announce_" + (A.id || "default");
    if (!store(key)) {
      if (A.text) $("announce-text").textContent = A.text;
      if (A.link) $("announce-link").setAttribute("href", A.link);
      if (A.cta) bar.querySelector(".announce-cta").innerHTML = A.cta.replace(/[<>&]/g, "") + " &rarr;";
      bar.hidden = false;
      $("announce-close").addEventListener("click", function () { bar.hidden = true; store(key, "1"); });
    }
  }

  /* Header shadow on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() { if (header) header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  /* Rotating word in the headline */
  var rotor = $("rotor");
  var words = CFG.HERO_ROTATE || ["manufacturers", "factories", "plant teams", "production lines", "operations leaders", "process plants", "discrete manufacturers"];
  if (rotor && !reduce && words.length > 1) {
    var w = 0;
    setInterval(function () {
      rotor.classList.add("out");
      setTimeout(function () {
        w = (w + 1) % words.length;
        rotor.textContent = words[w];
        rotor.classList.remove("out"); rotor.classList.add("in");
        requestAnimationFrame(function () { requestAnimationFrame(function () { rotor.classList.remove("in"); }); });
      }, 350);
    }, 2600);
  }

  /* Reveal sections as they scroll in, and count up the numbers */
  var targets = document.querySelectorAll("main > section.block, .offer, .resource, .start-card, .stats");
  function countUp(el) {
    var end = +el.getAttribute("data-count"), suf = el.getAttribute("data-suffix") || "", t0 = null;
    if (!end || reduce) return;
    function tick(t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / 1100); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(tick); }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("shown");
        Array.prototype.forEach.call(en.target.querySelectorAll("[data-count]"), countUp);
        io.unobserve(en.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    Array.prototype.forEach.call(targets, function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) { if (el.classList.contains("stats")) Array.prototype.forEach.call(el.querySelectorAll("[data-count]"), countUp); return; }
      el.classList.add("reveal"); io.observe(el);
    });
  }

  /* Step line fills as you scroll through "How we'd work together" */
  var steps = document.querySelector(".flow");
  if (steps) {
    var items = steps.querySelectorAll(".flow-step");
    var drawSteps = function () {
      var r = steps.getBoundingClientRect(), mid = window.innerHeight * 0.6;
      var p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      steps.style.setProperty("--progress", p.toFixed(3));
      Array.prototype.forEach.call(items, function (it) { it.classList.toggle("lit", it.getBoundingClientRect().top + 22 < mid); });
    };
    window.addEventListener("scroll", drawSteps, { passive: true }); window.addEventListener("resize", drawSteps); drawSteps();
  }

  /* Earned Autonomy ladder */
  var RUNGS = {
    1: ["Watches, predicts and records what it would have recommended. Nothing reaches the operator as an instruction.",
        "Do the work, exactly as today. The model proves itself against the plant's real history, at zero operational risk."],
    2: ["Proposes a specific, named action, with a confidence level and the cost of waiting.",
        "Approve, edit or reject every recommendation. The edits are the training signal for trust."],
    3: ["Executes pre-approved playbooks inside hard limits: raise a work order, reschedule lubrication, nudge a setpoint within a narrow band.",
        "Own the playbooks and can veto. Checkpoints sit at every threshold that matters for safety or quality."],
    4: ["Acts inside a policy envelope. Every action is logged with the policy that permitted it, the data it used and the outcome.",
        "Stop approving single actions and govern the policy itself. If evidence weakens, the decision drops a rung."]
  };
  var rungBtns = document.querySelectorAll(".rung");
  function showRung(n) {
    Array.prototype.forEach.call(rungBtns, function (b) { b.setAttribute("aria-selected", b.getAttribute("data-rung") === String(n) ? "true" : "false"); });
    var ai = $("rung-ai"), hu = $("rung-human");
    [ai, hu].forEach(function (p) { p.classList.add("fade"); });
    setTimeout(function () { ai.textContent = RUNGS[n][0]; hu.textContent = RUNGS[n][1]; [ai, hu].forEach(function (p) { p.classList.remove("fade"); }); }, reduce ? 0 : 180);
    Array.prototype.forEach.call(document.querySelectorAll(".role-track [data-role]"), function (s) { s.classList.toggle("on", s.getAttribute("data-role") === String(n)); });
  }
  Array.prototype.forEach.call(rungBtns, function (b) {
    b.addEventListener("click", function () { showRung(+b.getAttribute("data-rung")); });
    b.addEventListener("keydown", function (e) {
      var n = +b.getAttribute("data-rung");
      if (e.key === "ArrowUp" && n < 4) { e.preventDefault(); showRung(n + 1); $("rung-" + (n + 1)).focus(); }
      if (e.key === "ArrowDown" && n > 1) { e.preventDefault(); showRung(n - 1); $("rung-" + (n - 1)).focus(); }
    });
  });
  if (rungBtns.length) {
    var sel = document.querySelector('.role-track [data-role="1"]'); if (sel) sel.classList.add("on");
  }

  /* Offer buttons preselect the inquiry topic */
  var form = $("inquiry");
  Array.prototype.forEach.call(document.querySelectorAll("[data-interest]"), function (a) {
    a.addEventListener("click", function () {
      if (!form) return;
      var s = form.querySelector("select[name=interest]"); if (s) s.value = a.getAttribute("data-interest");
      setTimeout(function () { var f = form.querySelector("input[name=name]"); if (f) f.focus({ preventScroll: true }); }, 600);
    });
  });

  /* Booking: every "Book" button opens the calendar booking page when BOOKING_URL is set;
     until then they scroll to the note form, and the "Pick a time" button stays hidden. */
  Array.prototype.forEach.call(document.querySelectorAll("[data-book]"), function (a) {
    if (CFG.BOOKING_URL) { a.href = CFG.BOOKING_URL; a.target = "_blank"; a.rel = "noopener"; }
    else if (a.id === "booking-main") { a.hidden = true; }
    else { a.removeAttribute("target"); }
  });
  if (!CFG.BOOKING_URL && $("announce-link") && !(CFG.ANNOUNCE || {}).link) $("announce-link").href = "#start";
  if (CFG.BOOKING_URL && $("announce-link") && (!(CFG.ANNOUNCE || {}).link || (CFG.ANNOUNCE || {}).link === "#start")) { $("announce-link").href = CFG.BOOKING_URL; $("announce-link").target = "_blank"; }

  /* Inquiry form: saved to the Google Sheet and emailed to CB; falls back to email if not connected */
  if (form) {
    var note = $("inquiry-note");
    function say(m, c) { note.textContent = m; note.className = "form-note " + (c || ""); }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = {}; Array.prototype.forEach.call(form.elements, function (el) { if (el.name) d[el.name] = String(el.value || "").trim(); });
      if (d.company) return say("Thanks. I'll be in touch.", "ok"); // honeypot
      if (!d.name || !d.org || !d.message) return say("Please fill in your name, company and a line about what's going on.", "err");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) return say("Please enter a valid email address.", "err");
      var mail = "mailto:" + (CFG.EMAIL || "bulusu@bulusuhub.com") + "?subject=" + encodeURIComponent("Note: " + d.interest + " (" + d.org + ")") +
        "&body=" + encodeURIComponent("Name: " + d.name + "\nCompany: " + d.org + "\nRole: " + d.role + "\nInterested in: " + d.interest + "\n\n" + d.message);
      if (!CFG.SUBSCRIBE_ENDPOINT || !CFG.INQUIRY_READY) { window.location.href = mail; return say("Opening your email app with the message filled in.", "ok"); }
      var btn = form.querySelector("button[type=submit]"); btn.disabled = true; say("Sending...");
      var body = new URLSearchParams({ type: "inquiry", name: d.name, email: d.email, org: d.org, role: d.role, interest: d.interest, message: d.message, page: location.pathname });
      fetch(CFG.SUBSCRIBE_ENDPOINT, { method: "POST", mode: "no-cors", body: body })
        .then(function () { form.reset(); say("Thank you, " + d.name.split(" ")[0] + ". Your message is with me, and I'll reply personally.", "ok"); })
        .catch(function () { say("That didn't go through. Please email " + (CFG.EMAIL || "bulusu@bulusuhub.com") + " instead.", "err"); })
        .then(function () { btn.disabled = false; });
    });
  }
})();
