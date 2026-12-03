# Publishing a new note (2 minutes, nothing else to edit)

Each note is ONE file in the `_posts` folder. The home page, Writing page, RSS feed and
next/previous links update by themselves within about a minute of saving.

## On GitHub (browser)
1. Open your `bulusuhub` repo and click the `_posts` folder.
2. Click **Add file → Create new file**.
3. Name it: `YYYY-MM-DD-short-title.md`, for example `2026-11-29-why-alerts-get-ignored.md`.
   - Lowercase, hyphens, no spaces. The part after the date becomes the web address:
     `bulusuhub.com/notes/why-alerts-get-ignored/`
4. Paste the template below, write your note, and click **Commit changes**.

## Template (copy everything between the lines)
------------------------------------------------------------
---
title: "Your headline here"
subtitle: "Optional one-line standfirst under the headline"
date: 2026-11-29
track: "Industrial AI"
read_time: "4 min read"
summary: "One or two sentences. Shown on the home page, the Writing page and in link previews."
---

Your first paragraph. Leave a blank line between paragraphs.

## A subheading

- A bullet point
- Another bullet point

**Bold text**, *italic text*, and a [link](https://example.com).
------------------------------------------------------------

## Rules that matter
- `track` must be exactly `"Industrial AI"` or `"Physical AI"` (the filters use it).
- Keep the three dashes `---` above and below the settings block.
- A note dated in the future stays hidden until that day.
- To fix a typo later: open the note's file, click the pencil, edit, commit. Only that note changes.
- To remove a note: open the file, click the three dots, **Delete file**.

## Images
1. Upload the image into `assets/notes/your-note-name/` (Add file → Upload files).
2. In the note, on its own line: `![Short description](/assets/notes/your-note-name/picture.png)`
3. Optional caption on the next line, followed by `{: .caption}` on the line after:

   *Figure 1. What the picture shows.*
   {: .caption}

## Emailing it to subscribers
Add a row to the Google Sheet's **Outbox** tab: Title, URL (`https://bulusuhub.com/notes/short-title/`), Summary.
Then run `sendNextPost` in Apps Script, or let the daily trigger send it.

## Or just send the draft to Claude
Attach your Word file and ask for "a note file". You get one ready-made `.md` file (plus any images) to upload into `_posts`.
