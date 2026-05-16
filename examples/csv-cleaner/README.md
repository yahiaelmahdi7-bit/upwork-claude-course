# CSV cleaner

Single-file, browser-only CSV cleaner. Paste a CSV, pick what to clean,
download the result. No server, no sign-up, no upload — the data never
leaves the browser.

## Why this exists

"Clean my customer list" is one of the most common Upwork data gigs. The
deliverable is almost always the same shape:

- Trim whitespace from cells.
- Normalize emails to lowercase.
- Strip phone numbers to digits only.
- Drop empty rows.
- Dedupe by email (or another column).

This template does all five in one HTML file. Customize for a client in
20–40 minutes: rename columns, tweak the rules, add their logo, host
it on a free static URL, hand them the link.

## How it works

`index.html` is the whole app. Vanilla JS, no build step:

- A minimal RFC-4180-ish CSV parser handles quoted fields and embedded
  commas/newlines.
- Header detection routes "email" / "phone" columns to the right
  normalizer based on column name (case-insensitive match).
- Output is a Blob the user downloads as `cleaned.csv`.

## Run it

Open `index.html` in any browser. That's it.

## Customize for a client

Three knobs that cover 90% of variations:

1. **Different cleaning rules.** Edit the `clean()` function. Each
   option is a checkbox with an `if`-block inside the row-mapper. Add
   yours next to the existing ones.
2. **Client-specific column names.** Edit the regex pairs near
   `emailCols` / `phoneCols`. Add `/^subscriber_email$/i` etc.
3. **Branding.** Swap the CSS custom properties at the top of `<style>`.
   `--accent` is the green button color; `--serif` is the page heading.

## Ship it

- **Free hosting**: drop the folder on Vercel, Netlify, or Cloudflare
  Pages. Single file, no env vars, instant deploy.
- **Embed in their site**: it's a single self-contained HTML file —
  iframe it anywhere.

## What's intentionally missing

- No file upload (paste-only). Adds 20 lines if a client wants it.
- No XLSX support. CSV/TSV only — keeps the file small. If you need
  XLSX, add SheetJS (one CDN script) and a converter button.
- No backend. Every keystroke stays in the browser, which is also the
  privacy story you sell to the client.
