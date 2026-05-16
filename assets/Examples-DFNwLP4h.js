import{j as e,M as v,r as y,a as w}from"./markdown-BnuBSmm9.js";import{d as c,h as z,L as F}from"./react-wPf_asOs.js";import{u as U}from"./index-CsuBM7GL.js";import"./search-DigTKvvb.js";const E=`# Canned Responses — Chrome Extension Starter

A minimal, working Manifest V3 Chrome extension. This is the worked example referenced in Module 4.4 of the course. It exists so you can see what a "1-3 hour" extension actually looks like in code, load it in your own Chrome, and modify it for a real client.

## What it does

- Toolbar icon opens a popup listing your saved phrases.
- Click a phrase → it's inserted at the cursor position in whatever text field is focused on the active tab.
- Keyboard shortcut: \`Cmd+Shift+R\` (Mac) / \`Ctrl+Shift+R\` (Win/Linux) opens the popup.
- "Manage phrases" link opens an options page where you add/edit/delete phrases.
- Phrases persist in \`chrome.storage.local\` — survive Chrome restarts.

## Load it in Chrome

1. Open Chrome.
2. Go to \`chrome://extensions/\`.
3. Toggle "Developer mode" (top-right).
4. Click "Load unpacked."
5. Select this folder (\`examples/chrome-extension-starter\`).

The extension's icon shows up in your toolbar. **First load:** you need to provide the icon PNGs in \`icons/\` (the manifest references 16/48/128 sizes). For testing, you can generate placeholder PNGs with any tool — or load without icons (Chrome will use a default).

## How it works (per file)

- **\`manifest.json\`** — declares MV3, the popup, the service worker, the keyboard shortcut, and \`storage\`/\`activeTab\`/\`scripting\` permissions.
- **\`background.js\`** — runs once on install, seeds 3 default phrases. **It is a service worker** — short-lived, no module-level state.
- **\`popup.html\` + \`popup.js\`** — the UI in the toolbar popup. On click, uses \`chrome.scripting.executeScript\` to inject the phrase into the active page's focused text element.
- **\`options.html\` + \`options.js\`** — the management page (add/edit/delete phrases).

## MV3 things worth noticing

The extension demonstrates several Manifest V3 patterns:

1. **No persistent background page.** \`background.js\` is a service worker — see the comment block at the top of that file.
2. **No remote scripts.** Everything is bundled locally.
3. **\`chrome.scripting.executeScript\` not \`chrome.tabs.executeScript\`.** The V2 form doesn't exist anymore.
4. **\`chrome.storage.local\` not \`localStorage\`.** Service workers can't see \`localStorage\`.
5. **Promise-based APIs.** All \`chrome.*\` calls are \`await\`-able.

## Where you'd extend this for a real client job

- **Sync across devices:** change \`chrome.storage.local\` to \`chrome.storage.sync\` (subject to ~100KB quota).
- **Categorize phrases:** add a \`category\` field, group in the popup.
- **Variables in phrases:** \`{firstName}\` placeholders that prompt before insertion.
- **Different per-site behavior:** add a \`host\` field, filter phrases by \`tab.url\`.
- **Import/export:** options page button to dump/restore phrases as JSON.

Each of those is a 30-60 minute add. A real client job in this category would probably be the base + 2-3 of those additions — sells well at $300-$600.

## Validating the manifest

To check the manifest parses cleanly before loading:

\`\`\`
python3 -c "import json; json.load(open('manifest.json')); print('OK')"
\`\`\`

(JSON-valid is necessary but not sufficient — Chrome's loader will tell you if anything else is wrong when you "Load unpacked.")
`,N=`# CSV cleaner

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

\`index.html\` is the whole app. Vanilla JS, no build step:

- A minimal RFC-4180-ish CSV parser handles quoted fields and embedded
  commas/newlines.
- Header detection routes "email" / "phone" columns to the right
  normalizer based on column name (case-insensitive match).
- Output is a Blob the user downloads as \`cleaned.csv\`.

## Run it

Open \`index.html\` in any browser. That's it.

## Customize for a client

Three knobs that cover 90% of variations:

1. **Different cleaning rules.** Edit the \`clean()\` function. Each
   option is a checkbox with an \`if\`-block inside the row-mapper. Add
   yours next to the existing ones.
2. **Client-specific column names.** Edit the regex pairs near
   \`emailCols\` / \`phoneCols\`. Add \`/^subscriber_email$/i\` etc.
3. **Branding.** Swap the CSS custom properties at the top of \`<style>\`.
   \`--accent\` is the green button color; \`--serif\` is the page heading.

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
`,T=`# Invoice generator

Single-file browser tool that turns a form into a clean, printable
invoice. Live preview updates on every keystroke. Hit print to "Save
as PDF" — no server, no PDF library, no fonts to upload.

## Why this exists

Two real Upwork gigs:

1. **"Make me an invoice template"** — a tiny business wants a recurring
   format for client invoices. Hand them this with their brand swapped in.
2. **"Build a client portal where they can generate quotes/invoices"** —
   the form-driven preview is exactly the UI they want. Drop it into a
   bigger app, swap \`window.print()\` for a server PDF endpoint.

## How it works

\`index.html\` is the whole app. No build, no dependencies:

- Left rail: form for invoice + party info + line items + adjustments.
- Right side: live preview that mirrors the form on every input event.
- \`window.print()\` triggers the browser's "Save as PDF" dialog. CSS
  \`@media print\` strips the left rail and the borders so what you see
  is exactly what gets saved.

## Run it

Open \`index.html\` in any browser.

## Customize for a client

The three most common tweaks:

1. **Branding.** Edit the CSS custom properties at the top of \`<style>\`.
   \`--serif\` is the heading font; \`--accent\` is the primary button.
   Drop their logo into the \`.invoice-header .brand\` div.
2. **Localized currency / dates.** The preview uses
   \`Intl.NumberFormat\` and \`toLocaleDateString\` — change the currency
   field default, or hardcode \`de-DE\` in the format options.
3. **Tax model.** Default is single tax rate applied after discount.
   For VAT-per-line or multi-tax, expand the \`render()\` math and add
   a per-row tax field.

## Ship it

- **Free hosting**: drop the folder on Vercel, Netlify, or Cloudflare
  Pages. Bookmark the URL — the client uses it as a tool.
- **As a downloadable**: zip and email. It runs from \`file://\`, no
  install required.
- **Save state**: add \`localStorage\` calls to persist their business
  info — twenty lines, big UX win.

## What's intentionally missing

- No saved invoices list. Add a simple \`localStorage\` array of past
  invoices with a "Load" dropdown if the client wants it.
- No email-the-invoice. Add a Formspree or Resend integration with a
  one-line \`fetch\`.
- No multi-currency conversion. Per-invoice currency only.
- No real PDF library — \`window.print()\` is good enough for 95% of
  invoice gigs and avoids 200kb of jsPDF.
`,_=`# Landing Page Template — Annotated Reference

A complete, single-file landing page demonstrating the patterns from Module 4.1. Built for a fictional swim school in Dubai but the structure works for any small-business service offering.

## What's in \`index.html\`

A single self-contained HTML file (~230 lines including CSS) with:

- **Hero** with one-line pitch + CTA button + reassurance microcopy ("Takes 60 seconds · No card needed").
- **Three benefits** with one-sentence descriptions.
- **Coach bio section** with a placeholder photo (initial in a colored circle — replace with a real photo for a real client).
- **Contact form** using Formspree (you swap in your form ID, or replace with a Vercel function endpoint).
- **Footer** with contact info.

## What to notice (and why these choices matter)

### 1. CSS custom properties at the top

\`\`\`css
:root {
  --bg: #fefcf7;
  --ink: #1a2942;
  --accent: #2a7fc5;
  /* ... */
}
\`\`\`

When the client says "make it pop more," you change three values, not 40. When they say "make it match our brand color," it's one variable. Saves an hour of revision time per project.

### 2. \`clamp()\` for responsive typography

\`\`\`css
h1 { font-size: clamp(32px, 5.4vw, 52px); }
\`\`\`

Mobile-first responsive type without media queries for every heading. Looks right at every viewport.

### 3. The CTA pattern

The button is bigger than the body text. The shadow is colored to match the button (subtle but pro). On hover, both the shadow grows and the button lifts. Reassurance microcopy underneath ("No card needed") removes friction.

### 4. The hero uses a soft gradient, not an image

Images need to be optimized, hosted, and licensed. A CSS gradient between two brand colors does the same job in 3 lines, weighs 0KB, and never breaks.

### 5. No JS

Zero JavaScript. Form submission goes to Formspree (or whatever endpoint). This means: instant load, zero build step, no dependencies to maintain, no compatibility issues, no Lighthouse JS penalty.

For 90% of small-business landing pages, this is the right architecture. JS is needed only when you actually need interactivity (sliders, dynamic content, etc.) — and those needs are usually invented by the freelancer, not the client.

### 6. The form uses semantic HTML

\`<label for="...">\` paired with \`<input id="...">\` — accessible by default. Required fields use the \`required\` attribute, not JS validation. Browser validation is good enough for a contact form; over-engineering it is a beginner trap.

### 7. Mobile is real

The \`@media (max-width: 600px)\` block doesn't just shrink fonts — it restructures the coach section to stack and center. Mobile-first thinking on layout, not just font size.

## How to use this in a client project

1. Copy this folder into the client project: \`cp -r ~/upwork-claude-course/examples/landing-page-template ~/claude-projects/clients/2026-05-acme/\`
2. Tell Claude: "Read CLAUDE.md and \`examples/landing-page-template/index.html\`. Use the structure of the template but replace all content, copy, and colors with what's in CLAUDE.md."
3. Claude generates a project-specific page based on the template.
4. Iterate per Module 4.1.

Using a verified template as the starting point is dramatically faster than "build me a landing page from scratch" — and avoids the "Claude generates 14 different CSS approaches in one file" problem.

## Validation

\`\`\`
python3 -c "
import re
html = open('index.html').read()
assert '<!doctype html>' in html.lower(), 'missing doctype'
assert 'viewport' in html, 'missing viewport meta'
assert '<meta name=\\"description\\"' in html, 'missing meta description'
assert '<meta property=\\"og:' in html, 'missing OG tags'
assert 'lang=' in html, 'missing lang attribute'
print('basic HTML hygiene checks pass')
"
\`\`\`

The template passes basic accessibility/SEO hygiene by default — meta description, OG tags, viewport, semantic structure, form labels. Each of these matters more than aesthetics for a working landing page.

## What this template is NOT

- It's not a CMS. For "the client wants to edit copy themselves," use Framer, Webflow, or hand-roll a tiny CMS.
- It's not e-commerce. For products and checkout, default to Shopify or Stripe Payment Links rather than custom.
- It's not a portfolio site builder. For a multi-page personal site, see Module 2.8's approach.

Single-page landing site = this template. Anything else = different tool.
`,M=`# Pricing calculator

Embeddable calculator widget. Pick a plan, adjust seats, toggle add-ons,
toggle billing cycle — total updates live. One self-contained HTML
file, ready to iframe into a landing page or ship as a standalone tool.

## Why this exists

"Add a pricing calculator to our site" is a recurring agency / SaaS
client gig. The buyer wants two things:

1. A grid of plan cards with a clear price each.
2. Live total that responds to seats, add-ons, and annual-vs-monthly.

This template does both. Customize the \`PLANS\` and \`ADDONS\` arrays at
the top of the \`<script>\` — that's the whole offer.

## How it works

\`index.html\` is the whole app. Vanilla JS, no build:

- \`PLANS\` and \`ADDONS\` arrays at the top of the script define the offer.
  Change them and reload — the UI rebuilds from data.
- Single \`state\` object tracks \`planId\`, \`seats\`, \`addons\`, \`cycle\`.
- \`renderAll()\` rebuilds plans + seats + addons + summary. Cheap enough
  that we just rerender on every change.
- Annual discount is a single constant — \`ANNUAL_DISCOUNT = 0.20\`.

## Run it

Open \`index.html\` in any browser. Pick a plan; everything updates.

## Customize for a client

Three knobs that cover every variation you'll see:

1. **Offer.** Edit the \`PLANS\` and \`ADDONS\` arrays. Adding a plan is
   one entry; nothing else needs to change.
2. **Branding.** Swap the CSS custom properties at the top of \`<style>\`.
   \`--accent\` is the buyer's primary color (\`#ea580c\` here);
   \`--serif\` is the heading font.
3. **CTA behavior.** The \`$("cta")\` click handler currently \`alert()\`s.
   Replace with a Stripe Checkout redirect, a Calendly link, or a
   \`fetch\` to a contact form endpoint.

## Embed it on a landing page

Drop the file at e.g. \`pricing.yoursite.com/calculator.html\`, then on
the marketing page:

    <iframe
      src="https://pricing.yoursite.com/calculator.html"
      style="width:100%; height:880px; border:0;"
      title="Pricing calculator"
    ></iframe>

For tighter integration, copy the markup into the page and keep the
script — there's no global state pollution.

## Ship it

- **Free hosting**: Vercel, Netlify, Cloudflare Pages.
- **Just a file**: open from \`file://\` works too, useful for client
  previews emailed as ZIPs.

## What's intentionally missing

- No real checkout — \`alert()\` placeholder on the CTA. Replace with
  the client's payment flow.
- No usage-based pricing math. If the buyer needs "per 1k API calls"
  or sliders, add the input + math in \`renderSummary()\`.
- No multi-currency. One currency at a time. For currency switching,
  add a \`currency\` field to state and route through \`Intl.NumberFormat\`.
- No tax/VAT. Most B2B SaaS shows pre-tax pricing on the landing page
  and bills tax at checkout — keep it that way unless the client says
  otherwise.
`,A=`# Scraper Template — Daily Digest Pattern

A working Python scraper + email digest template, demonstrating the architecture from Module 4.2 of the course. Generalized so you can swap the source URL and parsing logic, and the rest of the pipeline stays.

## What it does

- Fetches a URL with a polite User-Agent and retries on transient failures.
- Parses items off the page (Hacker News front-page by default — replace \`parse_items()\` for your site).
- De-duplicates against \`seen.json\` so each item is only emailed once.
- Sends a daily email digest of new items.

## Why this architecture for client work

Every "scrape + report" client gig has the same shape: fetch → parse → dedupe → notify. Building it as a template means each new client job is a 30-minute customization (point at their URL, write their site's CSS selectors) rather than a 4-hour build from scratch.

## Setup

\`\`\`bash
# 1. From this folder:
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 2. Copy and fill in credentials:
cp .env.example .env
# Edit .env with your SMTP credentials.

# 3. Test run:
python scrape.py
\`\`\`

You should receive an email digest at \`RECIPIENT\`. First run will report all current items as "new" (seen.json doesn't exist yet); subsequent runs only email new items.

## Scheduling

For local cron (Mac/Linux/WSL):

\`\`\`cron
0 7 * * * cd /path/to/scraper-template && /path/to/.venv/bin/python scrape.py >> scrape.log 2>&1
\`\`\`

For Vercel cron (free, cloud-hosted): wrap \`main()\` in a Vercel function handler and define the cron in \`vercel.json\`. The pattern is identical to the scout-agent's Vercel cron setup (Lesson 6.5).

## Customizing for a client

Edit two things:

1. **\`SOURCE_URL\`** in \`.env\` (or hardcode if it's a constant).
2. **\`parse_items()\`** in \`scrape.py\` — return a list of dicts where each has an \`id\` (stable unique key) plus any fields you want in the digest.

Example: scraping a real-estate site for new listings under a budget:

\`\`\`python
def parse_items(html):
    soup = BeautifulSoup(html, "html.parser")
    items = []
    for card in soup.select("article.listing-card"):
        price = parse_price(card.select_one(".price").get_text())
        if price > 2_000_000:  # client's max budget
            continue
        items.append({
            "id": card.get("data-listing-id"),
            "title": card.select_one(".title").get_text(strip=True),
            "url": "https://example.com" + card.select_one("a").get("href"),
            "price": price,
        })
    return items
\`\`\`

That's it. Everything else (retry, de-dup, email rendering, scheduling) works the same.

## Common production tweaks

When a client is paying for this, the additions you'll usually make:

- **Rate limiting:** \`time.sleep(1)\` between requests if you're scraping multiple pages.
- **Pagination:** loop until no "next" link.
- **Better dedup:** drop items from \`seen.json\` after 90 days so it doesn't grow forever.
- **Sheets export:** in addition to email, append rows to a Google Sheet (client's CRM).
- **Failure alerts:** if the scraper raises an exception, send a separate "scraper broke" email so the client isn't surprised by silence.

Each is 30-60 minutes. None are in the template — start lean, add per client.

## Sites that fight scrapers (worth knowing)

Some sites detect bot traffic and return 403 or block your IP. If \`fetch_html()\` hits that:

- Slow down (sleep 2-5 seconds between requests).
- Set a realistic User-Agent and \`Accept-Language\` header.
- For aggressive sites, switch from \`requests\` to Playwright (via the MCP from Lesson 3.5) — Playwright drives a real browser so most bot detection passes.
- Last resort: paid services like ScraperAPI or Bright Data. Charge the client accordingly.

If the site has an RSS feed, public API, or sitemap, use that *instead* of scraping HTML. Always check first.

## Validation

Quick syntax check before scheduling:

\`\`\`bash
python3 -m py_compile scrape.py && echo "syntax OK"
\`\`\`

Run with dummy \`SOURCE_URL\` set to a known-stable site (HN works) and see if \`seen.json\` gets created.
`,P=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>CSV Cleaner</title>
<style>
  :root {
    --bg: #fafaf7;
    --surface: #ffffff;
    --border: #e5e3dc;
    --ink: #1a1a1a;
    --muted: #6b6b6b;
    --accent: #16a34a;
    --accent-soft: #dcfce7;
    --danger: #dc2626;
    --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
    --serif: "Iowan Old Style", "Charter", Georgia, serif;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font: 15px/1.5 -apple-system, "Inter", system-ui, sans-serif;
    color: var(--ink);
    background: var(--bg);
    padding: 24px;
  }
  .wrap { max-width: 920px; margin: 0 auto; }
  h1 { font-family: var(--serif); font-weight: 500; font-size: 28px; margin: 0 0 4px; }
  .sub { color: var(--muted); margin: 0 0 24px; }
  .grid { display: grid; gap: 16px; grid-template-columns: 1fr 280px; }
  @media (max-width: 720px) { .grid { grid-template-columns: 1fr; } }
  textarea {
    width: 100%;
    height: 280px;
    padding: 12px;
    font-family: var(--mono);
    font-size: 13px;
    line-height: 1.5;
    border: 1px solid var(--border);
    border-radius: 8px;
    background: var(--surface);
    resize: vertical;
  }
  .panel {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 16px;
  }
  .panel h2 { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); margin: 0 0 12px; }
  .opt { display: flex; align-items: center; gap: 8px; padding: 6px 0; cursor: pointer; }
  .opt input[type="checkbox"] { width: 16px; height: 16px; accent-color: var(--accent); }
  .opt span { font-size: 14px; }
  select {
    width: 100%;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--surface);
    font-size: 14px;
    margin-top: 4px;
  }
  label.field { display: block; margin-top: 12px; font-size: 13px; color: var(--muted); }
  .actions { display: flex; gap: 8px; flex-wrap: wrap; margin: 16px 0 8px; }
  button {
    appearance: none;
    border: 1px solid var(--border);
    background: var(--surface);
    color: var(--ink);
    padding: 8px 14px;
    border-radius: 8px;
    font: inherit;
    cursor: pointer;
    transition: background 0.15s;
  }
  button:hover { background: #f3f3ee; }
  button.primary {
    background: var(--accent);
    color: white;
    border-color: var(--accent);
  }
  button.primary:hover { background: #15803d; }
  button:disabled { opacity: 0.5; cursor: not-allowed; }
  .stats {
    display: flex;
    gap: 16px;
    margin: 12px 0;
    padding: 12px 16px;
    background: var(--accent-soft);
    border: 1px solid #bbf7d0;
    border-radius: 8px;
    font-size: 14px;
    color: #14532d;
    flex-wrap: wrap;
  }
  .stats b { font-weight: 600; font-family: var(--mono); }
  .err {
    background: #fee2e2;
    border: 1px solid #fca5a5;
    color: var(--danger);
    padding: 10px 14px;
    border-radius: 8px;
    font-size: 14px;
    margin: 12px 0;
  }
  .hint { color: var(--muted); font-size: 12px; margin-top: 4px; }
  details { margin-top: 12px; font-size: 13px; }
  details summary { cursor: pointer; color: var(--muted); padding: 4px 0; }
  details pre { font-family: var(--mono); font-size: 12px; background: #f3f3ee; padding: 10px; border-radius: 6px; overflow: auto; }
</style>
</head>
<body>
<div class="wrap">
  <h1>CSV Cleaner</h1>
  <p class="sub">Paste a CSV → choose what to clean → download the result.</p>

  <div class="grid">
    <div>
      <label class="field" for="input">Input CSV</label>
      <textarea id="input" placeholder="name,email,phone&#10;  Jane Doe ,JANE@example.com,(555) 123-4567&#10;john Smith,john@example.com,555.123.4567&#10;Jane Doe,jane@example.com ,5551234567"></textarea>
      <div class="actions">
        <button id="paste-sample">Load sample data</button>
        <button id="clear">Clear</button>
      </div>

      <div id="stats" class="stats" hidden></div>
      <div id="err" class="err" hidden></div>

      <label class="field" for="output">Cleaned CSV</label>
      <textarea id="output" readonly placeholder="Click Clean to populate."></textarea>
      <div class="actions">
        <button id="clean" class="primary">Clean CSV</button>
        <button id="download" disabled>Download cleaned.csv</button>
        <button id="copy" disabled>Copy to clipboard</button>
      </div>
    </div>

    <aside class="panel">
      <h2>Cleaning options</h2>
      <label class="opt"><input type="checkbox" id="trim" checked /><span>Trim whitespace from every cell</span></label>
      <label class="opt"><input type="checkbox" id="lower-emails" checked /><span>Lowercase email columns</span></label>
      <label class="opt"><input type="checkbox" id="normalize-phones" checked /><span>Normalize phone numbers (digits only)</span></label>
      <label class="opt"><input type="checkbox" id="drop-empty" checked /><span>Drop rows where every cell is empty</span></label>
      <label class="opt"><input type="checkbox" id="dedupe" /><span>Remove duplicate rows</span></label>

      <label class="field" for="dedupe-col">Dedupe by column (optional)</label>
      <select id="dedupe-col" disabled>
        <option value="">— all columns —</option>
      </select>
      <div class="hint">Pick a column to dedupe on (e.g. email). Default: full-row match.</div>

      <details>
        <summary>What this catches</summary>
        <pre>· "  Jane Doe  " → "Jane Doe"
· "JANE@example.com" → "jane@example.com"
· "(555) 123-4567" → "5551234567"
· duplicate jane@example.com rows → one
· blank trailing rows → dropped</pre>
      </details>
    </aside>
  </div>
</div>

<script>
  const $ = (id) => document.getElementById(id);

  const SAMPLE = \`name,email,phone,company
  Jane Doe ,JANE@example.com,(555) 123-4567,Acme Co
john Smith,john@example.com,555.123.4567,Beta Inc
Jane Doe,jane@example.com ,5551234567,Acme Co
,,,
Mary Lee, mary@EXAMPLE.com , 555-987-6543 ,Gamma LLC\`;

  $("paste-sample").addEventListener("click", () => {
    $("input").value = SAMPLE;
    populateDedupeCol();
  });

  $("clear").addEventListener("click", () => {
    $("input").value = "";
    $("output").value = "";
    $("stats").hidden = true;
    $("err").hidden = true;
    $("download").disabled = true;
    $("copy").disabled = true;
  });

  $("input").addEventListener("input", populateDedupeCol);

  $("dedupe").addEventListener("change", (e) => {
    $("dedupe-col").disabled = !e.target.checked;
  });

  function parseCSV(text) {
    // Minimal RFC-4180-ish parser. Handles quoted fields, doubled-quote escapes.
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (inQuotes) {
        if (c === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; }
          else { inQuotes = false; }
        } else { cell += c; }
      } else {
        if (c === '"') { inQuotes = true; }
        else if (c === ",") { row.push(cell); cell = ""; }
        else if (c === "\\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
        else if (c === "\\r") { /* skip */ }
        else { cell += c; }
      }
    }
    if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }
    return rows;
  }

  function toCSV(rows) {
    return rows.map(r => r.map(cell => {
      if (/[",\\n\\r]/.test(cell)) {
        return '"' + cell.replace(/"/g, '""') + '"';
      }
      return cell;
    }).join(",")).join("\\n");
  }

  function populateDedupeCol() {
    const text = $("input").value.trim();
    const sel = $("dedupe-col");
    sel.innerHTML = '<option value="">— all columns —</option>';
    if (!text) return;
    try {
      const rows = parseCSV(text);
      if (!rows.length) return;
      const header = rows[0];
      header.forEach((col, i) => {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = col.trim() || \`Column \${i + 1}\`;
        sel.appendChild(opt);
      });
    } catch (e) {
      // ignore until clean
    }
  }

  function clean() {
    $("err").hidden = true;
    const raw = $("input").value;
    if (!raw.trim()) {
      showError("Paste some CSV data first.");
      return;
    }

    let rows;
    try {
      rows = parseCSV(raw);
    } catch (e) {
      showError("Could not parse CSV: " + e.message);
      return;
    }
    if (rows.length < 2) {
      showError("Need at least a header row and one data row.");
      return;
    }

    const header = rows[0];
    let data = rows.slice(1);
    const beforeCount = data.length;

    const trim = $("trim").checked;
    const lowerEmails = $("lower-emails").checked;
    const normalizePhones = $("normalize-phones").checked;
    const dropEmpty = $("drop-empty").checked;
    const dedupe = $("dedupe").checked;
    const dedupeCol = $("dedupe-col").value;

    // Find columns by header name pattern.
    const emailCols = lowerEmails
      ? header.map((h, i) => /email|e-mail/i.test(h.trim()) ? i : -1).filter(i => i >= 0)
      : [];
    const phoneCols = normalizePhones
      ? header.map((h, i) => /phone|tel|mobile|cell/i.test(h.trim()) ? i : -1).filter(i => i >= 0)
      : [];

    // Transform.
    data = data.map(row => row.map((cell, i) => {
      let v = cell;
      if (trim) v = v.trim();
      if (emailCols.includes(i)) v = v.toLowerCase();
      if (phoneCols.includes(i)) v = v.replace(/\\D/g, "");
      return v;
    }));

    if (dropEmpty) {
      data = data.filter(row => row.some(cell => cell.trim().length > 0));
    }

    let duplicatesRemoved = 0;
    if (dedupe) {
      const seen = new Set();
      const out = [];
      for (const row of data) {
        const key = dedupeCol !== "" ? (row[Number(dedupeCol)] ?? "") : row.join("");
        if (seen.has(key)) { duplicatesRemoved++; continue; }
        seen.add(key);
        out.push(row);
      }
      data = out;
    }

    const finalRows = [header, ...data];
    const csv = toCSV(finalRows);
    $("output").value = csv;
    $("download").disabled = false;
    $("copy").disabled = false;

    showStats({
      rowsIn: beforeCount,
      rowsOut: data.length,
      duplicatesRemoved,
      emailColsCleaned: emailCols.length,
      phoneColsCleaned: phoneCols.length,
    });
  }

  function showStats(s) {
    const el = $("stats");
    el.hidden = false;
    el.innerHTML = \`
      <span>Rows: <b>\${s.rowsIn}</b> → <b>\${s.rowsOut}</b></span>
      \${s.duplicatesRemoved ? \`<span>Duplicates removed: <b>\${s.duplicatesRemoved}</b></span>\` : ""}
      \${s.emailColsCleaned ? \`<span>Email cols cleaned: <b>\${s.emailColsCleaned}</b></span>\` : ""}
      \${s.phoneColsCleaned ? \`<span>Phone cols cleaned: <b>\${s.phoneColsCleaned}</b></span>\` : ""}
    \`;
  }

  function showError(msg) {
    const el = $("err");
    el.hidden = false;
    el.textContent = msg;
  }

  $("clean").addEventListener("click", clean);

  $("download").addEventListener("click", () => {
    const text = $("output").value;
    if (!text) return;
    const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "cleaned.csv";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("copy").addEventListener("click", async () => {
    const text = $("output").value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const btn = $("copy");
      const original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => { btn.textContent = original; }, 1500);
    } catch (e) {
      showError("Clipboard not available. Use Download instead.");
    }
  });
<\/script>
</body>
</html>
`,R=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Invoice Generator</title>
<style>
  :root {
    --bg: #f7f7f4;
    --surface: #ffffff;
    --border: #e5e3dc;
    --ink: #1a1a1a;
    --muted: #6b6b6b;
    --accent: #0f766e;
    --accent-soft: #ccfbf1;
    --serif: "Iowan Old Style", "Charter", Georgia, serif;
    --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font: 15px/1.5 -apple-system, "Inter", system-ui, sans-serif;
    color: var(--ink);
    background: var(--bg);
  }
  .app { display: grid; grid-template-columns: 360px 1fr; min-height: 100vh; }
  @media (max-width: 880px) { .app { grid-template-columns: 1fr; } }

  .controls {
    background: var(--surface);
    border-right: 1px solid var(--border);
    padding: 24px;
    overflow-y: auto;
    max-height: 100vh;
  }
  .controls h1 { font-family: var(--serif); font-weight: 500; font-size: 22px; margin: 0 0 4px; }
  .controls .sub { color: var(--muted); margin: 0 0 20px; font-size: 13px; }
  .group { margin-bottom: 20px; }
  .group h2 { font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); margin: 0 0 10px; }
  label { display: block; font-size: 12px; color: var(--muted); margin: 8px 0 4px; }
  input, textarea {
    width: 100%;
    padding: 8px 10px;
    border: 1px solid var(--border);
    border-radius: 6px;
    background: var(--surface);
    font: inherit;
    font-size: 14px;
  }
  textarea { resize: vertical; min-height: 50px; }
  input:focus, textarea:focus { outline: 2px solid var(--accent); outline-offset: -1px; border-color: var(--accent); }

  .row-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
  .item-row { display: grid; grid-template-columns: 1fr 60px 80px 32px; gap: 6px; margin-bottom: 6px; align-items: center; }
  .item-row input { padding: 6px 8px; font-size: 13px; }
  .item-row button {
    background: transparent; border: 1px solid var(--border);
    color: var(--muted); border-radius: 6px; cursor: pointer;
    height: 32px; width: 32px; padding: 0; line-height: 1;
  }
  .item-row button:hover { color: #dc2626; border-color: #fca5a5; }

  .actions { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
  button.add {
    appearance: none; background: transparent; border: 1px dashed var(--border);
    border-radius: 6px; padding: 8px; cursor: pointer; color: var(--muted);
    width: 100%; font: inherit; font-size: 13px;
  }
  button.add:hover { color: var(--accent); border-color: var(--accent); }
  button.primary {
    appearance: none; background: var(--accent); color: white; border: none;
    padding: 10px 16px; border-radius: 8px; cursor: pointer; font: inherit;
    font-weight: 500; width: 100%;
  }
  button.primary:hover { background: #0d5f5a; }

  /* Invoice preview */
  .preview-wrap { padding: 24px; overflow-y: auto; max-height: 100vh; }
  .invoice {
    background: white;
    max-width: 720px;
    margin: 0 auto;
    padding: 56px 64px;
    border: 1px solid var(--border);
    border-radius: 4px;
    box-shadow: 0 4px 20px rgba(0,0,0,0.06);
    min-height: 900px;
    color: #1a1a1a;
  }
  .invoice-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 40px;
  }
  .invoice-header .brand { font-family: var(--serif); font-size: 28px; font-weight: 500; }
  .invoice-header .tagline { color: var(--muted); font-size: 13px; margin-top: 4px; }
  .invoice-meta { text-align: right; font-size: 13px; line-height: 1.7; }
  .invoice-meta .label { color: var(--muted); text-transform: uppercase; font-size: 10px; letter-spacing: 0.08em; }
  .invoice-meta .big { font-family: var(--serif); font-size: 32px; font-weight: 500; line-height: 1; margin-bottom: 10px; }

  .parties { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 40px; }
  .party h3 { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); margin: 0 0 8px; font-weight: 600; }
  .party .name { font-weight: 600; font-size: 15px; margin-bottom: 4px; }
  .party .lines { font-size: 13px; line-height: 1.6; color: #444; white-space: pre-line; }

  table.items {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 24px;
  }
  table.items th {
    text-align: left;
    font-size: 10px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--muted);
    font-weight: 600;
    padding: 8px 0;
    border-bottom: 1px solid var(--ink);
  }
  table.items th.num { text-align: right; }
  table.items td {
    padding: 14px 0;
    font-size: 14px;
    border-bottom: 1px solid var(--border);
  }
  table.items td.num { text-align: right; font-variant-numeric: tabular-nums; }
  table.items td.desc { width: 60%; }

  .totals { width: 250px; margin-left: auto; font-size: 14px; }
  .totals .line { display: flex; justify-content: space-between; padding: 6px 0; }
  .totals .line.total {
    border-top: 2px solid var(--ink);
    margin-top: 6px;
    padding-top: 12px;
    font-family: var(--serif);
    font-size: 22px;
    font-weight: 500;
  }
  .totals .num { font-variant-numeric: tabular-nums; }
  .totals .muted { color: var(--muted); }

  .notes {
    margin-top: 56px;
    padding-top: 20px;
    border-top: 1px solid var(--border);
    font-size: 13px;
    color: #444;
    line-height: 1.7;
    white-space: pre-line;
  }
  .notes h3 { font-size: 10px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--muted); margin: 0 0 8px; font-weight: 600; }

  @media print {
    body { background: white; }
    .controls, .no-print { display: none !important; }
    .app { display: block; }
    .preview-wrap { padding: 0; max-height: none; overflow: visible; }
    .invoice { border: none; box-shadow: none; max-width: 100%; padding: 24px; }
  }
</style>
</head>
<body>
<div class="app">
  <aside class="controls">
    <h1>Invoice Generator</h1>
    <p class="sub">Fill it in. Hit print. Save as PDF. Send.</p>

    <div class="group">
      <h2>Invoice</h2>
      <div class="row-grid">
        <div>
          <label>Number</label>
          <input id="number" type="text" value="INV-0001" />
        </div>
        <div>
          <label>Currency</label>
          <input id="currency" type="text" value="USD" />
        </div>
      </div>
      <div class="row-grid">
        <div>
          <label>Issue date</label>
          <input id="issue" type="date" />
        </div>
        <div>
          <label>Due date</label>
          <input id="due" type="date" />
        </div>
      </div>
    </div>

    <div class="group">
      <h2>From</h2>
      <label>Your name / business</label>
      <input id="from-name" type="text" value="Jane Doe Studio" />
      <label>Address &amp; contact</label>
      <textarea id="from-lines" rows="3">123 Maker Lane
San Francisco, CA 94110
jane@example.com</textarea>
    </div>

    <div class="group">
      <h2>Bill to</h2>
      <label>Client name</label>
      <input id="to-name" type="text" value="Acme Co" />
      <label>Address &amp; contact</label>
      <textarea id="to-lines" rows="3">Attn: Accounting
456 Big Building
New York, NY 10001</textarea>
    </div>

    <div class="group">
      <h2>Line items</h2>
      <div id="items"></div>
      <button class="add" id="add-item">+ Add line item</button>
    </div>

    <div class="group">
      <h2>Adjustments</h2>
      <div class="row-grid">
        <div>
          <label>Tax %</label>
          <input id="tax" type="number" min="0" step="0.01" value="0" />
        </div>
        <div>
          <label>Discount</label>
          <input id="discount" type="number" min="0" step="0.01" value="0" />
        </div>
      </div>
    </div>

    <div class="group">
      <h2>Notes</h2>
      <textarea id="notes" rows="3" placeholder="Payment terms, thank-you message, account details...">Payment due within 14 days.
Thank you for your business.</textarea>
    </div>

    <div class="actions">
      <button class="primary" id="print-btn">Print / Save as PDF</button>
    </div>
  </aside>

  <main class="preview-wrap">
    <article class="invoice" id="preview">
      <header class="invoice-header">
        <div>
          <div class="brand" id="p-from-name">Jane Doe Studio</div>
          <div class="tagline">Independent professional services</div>
        </div>
        <div class="invoice-meta">
          <div class="big">INVOICE</div>
          <div><span class="label">Number</span><br /><span id="p-number">INV-0001</span></div>
          <div><span class="label">Issued</span><br /><span id="p-issue">—</span></div>
          <div><span class="label">Due</span><br /><span id="p-due">—</span></div>
        </div>
      </header>

      <section class="parties">
        <div class="party">
          <h3>From</h3>
          <div class="name" id="p-from-name-2">Jane Doe Studio</div>
          <div class="lines" id="p-from-lines"></div>
        </div>
        <div class="party">
          <h3>Bill to</h3>
          <div class="name" id="p-to-name">Acme Co</div>
          <div class="lines" id="p-to-lines"></div>
        </div>
      </section>

      <table class="items">
        <thead>
          <tr>
            <th class="desc">Description</th>
            <th class="num">Qty</th>
            <th class="num">Rate</th>
            <th class="num">Amount</th>
          </tr>
        </thead>
        <tbody id="p-items"></tbody>
      </table>

      <div class="totals">
        <div class="line"><span class="muted">Subtotal</span><span class="num" id="p-subtotal">$0.00</span></div>
        <div class="line" id="p-discount-line" hidden><span class="muted">Discount</span><span class="num" id="p-discount">-$0.00</span></div>
        <div class="line" id="p-tax-line" hidden><span class="muted">Tax</span><span class="num" id="p-tax">$0.00</span></div>
        <div class="line total"><span>Total</span><span class="num" id="p-total">$0.00</span></div>
      </div>

      <div class="notes" id="p-notes-wrap">
        <h3>Notes</h3>
        <div id="p-notes"></div>
      </div>
    </article>
  </main>
</div>

<script>
  const $ = (id) => document.getElementById(id);

  const today = new Date().toISOString().slice(0, 10);
  const dueDefault = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);
  $("issue").value = today;
  $("due").value = dueDefault;

  const itemsContainer = $("items");
  let nextItemId = 0;

  function makeItemRow(desc = "", qty = 1, rate = 0) {
    const id = \`i\${nextItemId++}\`;
    const row = document.createElement("div");
    row.className = "item-row";
    row.dataset.id = id;
    row.innerHTML = \`
      <input type="text" class="i-desc" placeholder="Description" value="\${escapeAttr(desc)}" />
      <input type="number" class="i-qty" min="0" step="0.01" value="\${qty}" />
      <input type="number" class="i-rate" min="0" step="0.01" value="\${rate}" />
      <button type="button" class="i-del" aria-label="Remove">×</button>
    \`;
    row.querySelectorAll("input").forEach(i => i.addEventListener("input", render));
    row.querySelector(".i-del").addEventListener("click", () => {
      row.remove();
      render();
    });
    itemsContainer.appendChild(row);
  }

  function escapeAttr(s) { return String(s).replace(/"/g, "&quot;"); }
  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function formatMoney(n, currency) {
    try {
      return new Intl.NumberFormat(undefined, {
        style: "currency", currency: currency || "USD", currencyDisplay: "symbol"
      }).format(n);
    } catch {
      return \`\${currency} \${n.toFixed(2)}\`;
    }
  }

  function formatDate(s) {
    if (!s) return "—";
    try {
      return new Date(s + "T00:00:00").toLocaleDateString(undefined, {
        year: "numeric", month: "short", day: "numeric"
      });
    } catch { return s; }
  }

  function render() {
    const currency = $("currency").value.trim() || "USD";
    $("p-number").textContent = $("number").value || "—";
    $("p-issue").textContent = formatDate($("issue").value);
    $("p-due").textContent = formatDate($("due").value);

    $("p-from-name").textContent = $("from-name").value || "—";
    $("p-from-name-2").textContent = $("from-name").value || "—";
    $("p-from-lines").textContent = $("from-lines").value;

    $("p-to-name").textContent = $("to-name").value || "—";
    $("p-to-lines").textContent = $("to-lines").value;

    const tbody = $("p-items");
    tbody.innerHTML = "";
    let subtotal = 0;
    itemsContainer.querySelectorAll(".item-row").forEach(row => {
      const desc = row.querySelector(".i-desc").value;
      const qty = parseFloat(row.querySelector(".i-qty").value) || 0;
      const rate = parseFloat(row.querySelector(".i-rate").value) || 0;
      const amount = qty * rate;
      subtotal += amount;
      const tr = document.createElement("tr");
      tr.innerHTML = \`
        <td class="desc">\${escapeHtml(desc) || "&nbsp;"}</td>
        <td class="num">\${qty}</td>
        <td class="num">\${formatMoney(rate, currency)}</td>
        <td class="num">\${formatMoney(amount, currency)}</td>
      \`;
      tbody.appendChild(tr);
    });

    if (tbody.children.length === 0) {
      const tr = document.createElement("tr");
      tr.innerHTML = \`<td colspan="4" style="color:#aaa; padding: 24px 0;">No line items.</td>\`;
      tbody.appendChild(tr);
    }

    const discount = parseFloat($("discount").value) || 0;
    const taxRate = parseFloat($("tax").value) || 0;
    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * (taxRate / 100);
    const total = taxable + tax;

    $("p-subtotal").textContent = formatMoney(subtotal, currency);
    if (discount > 0) {
      $("p-discount-line").hidden = false;
      $("p-discount").textContent = "-" + formatMoney(discount, currency);
    } else {
      $("p-discount-line").hidden = true;
    }
    if (taxRate > 0) {
      $("p-tax-line").hidden = false;
      $("p-tax").textContent = formatMoney(tax, currency);
    } else {
      $("p-tax-line").hidden = true;
    }
    $("p-total").textContent = formatMoney(total, currency);

    const notes = $("notes").value.trim();
    if (notes) {
      $("p-notes-wrap").style.display = "";
      $("p-notes").textContent = notes;
    } else {
      $("p-notes-wrap").style.display = "none";
    }
  }

  document.querySelectorAll(".controls input, .controls textarea").forEach(el => {
    el.addEventListener("input", render);
  });
  $("add-item").addEventListener("click", () => { makeItemRow("New item", 1, 0); render(); });
  $("print-btn").addEventListener("click", () => window.print());

  // Seed sample items
  makeItemRow("Discovery & strategy session", 2, 150);
  makeItemRow("Landing page design + build", 1, 1200);
  makeItemRow("Revisions (2 rounds)", 1, 200);
  render();
<\/script>
</body>
</html>
`,I=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Aqua Swim School — Free trial for kids 4-12</title>
<meta name="description" content="Small-group swim lessons for kids 4-12 in Dubai. Book a free trial in 60 seconds.">
<meta property="og:title" content="Aqua Swim School — Dubai">
<meta property="og:description" content="Small-group lessons. Patient coaches. First lesson on us.">
<style>
:root {
  --bg: #fefcf7;
  --ink: #1a2942;
  --accent: #2a7fc5;
  --accent-strong: #1f5d92;
  --muted: #5c6b80;
  --sand: #e8dec7;
  --card: #ffffff;
  --radius: 14px;
  font-size: 17px;
}
*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, system-ui, sans-serif;
  color: var(--ink);
  background: var(--bg);
  line-height: 1.55;
  -webkit-font-smoothing: antialiased;
}
a { color: var(--accent-strong); text-decoration: none; }
a:hover { text-decoration: underline; }
.container { max-width: 940px; margin: 0 auto; padding: 0 22px; }

/* HEADER */
header { padding: 18px 0; }
.brand { font-weight: 700; letter-spacing: 0.5px; font-size: 18px; }
.brand .dot { color: var(--accent); }

/* HERO */
.hero {
  padding: 56px 0 72px;
  background: linear-gradient(180deg, var(--bg) 0%, var(--sand) 100%);
}
.hero h1 {
  font-size: clamp(32px, 5.4vw, 52px);
  line-height: 1.1;
  margin: 0 0 18px 0;
  letter-spacing: -0.01em;
}
.hero p.lede {
  font-size: clamp(18px, 2.4vw, 22px);
  color: var(--muted);
  max-width: 640px;
  margin: 0 0 28px 0;
}
.cta {
  display: inline-block;
  background: var(--accent);
  color: white;
  font-weight: 600;
  padding: 14px 26px;
  border-radius: 999px;
  font-size: 17px;
  box-shadow: 0 6px 16px rgba(42, 127, 197, 0.25);
  transition: transform 120ms ease, box-shadow 120ms ease, background 120ms ease;
}
.cta:hover {
  background: var(--accent-strong);
  text-decoration: none;
  transform: translateY(-1px);
  box-shadow: 0 8px 20px rgba(42, 127, 197, 0.35);
}
.cta-note { display: block; color: var(--muted); margin-top: 10px; font-size: 14px; }

/* SECTIONS */
section { padding: 64px 0; }
section h2 {
  font-size: clamp(26px, 3.6vw, 34px);
  margin: 0 0 32px 0;
  letter-spacing: -0.01em;
}

/* BENEFITS */
.benefits { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 22px; }
.benefit {
  background: var(--card);
  padding: 26px 24px;
  border-radius: var(--radius);
  border: 1px solid rgba(0,0,0,0.06);
}
.benefit h3 { margin: 0 0 8px 0; font-size: 19px; }
.benefit p { margin: 0; color: var(--muted); font-size: 15px; }

/* COACH */
.coach { display: grid; grid-template-columns: 120px 1fr; gap: 24px; align-items: start; }
.coach-photo {
  width: 120px; height: 120px; border-radius: 50%;
  background: var(--sand);
  display: flex; align-items: center; justify-content: center;
  font-size: 36px; color: var(--accent-strong);
}
.coach h3 { margin: 0 0 4px 0; }
.coach .role { color: var(--muted); margin-bottom: 12px; }

/* CONTACT */
.contact-form {
  background: var(--card);
  padding: 32px;
  border-radius: var(--radius);
  border: 1px solid rgba(0,0,0,0.06);
  max-width: 540px;
}
label { display: block; font-weight: 600; margin-bottom: 6px; font-size: 14px; }
input, textarea {
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #d4dae3;
  border-radius: 10px;
  font: inherit;
  margin-bottom: 16px;
  background: white;
}
input:focus, textarea:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(42, 127, 197, 0.18);
}
button[type="submit"] {
  background: var(--accent);
  color: white;
  border: none;
  padding: 12px 24px;
  font: inherit;
  font-weight: 600;
  border-radius: 999px;
  cursor: pointer;
}

/* FOOTER */
footer {
  text-align: center;
  padding: 36px 0;
  color: var(--muted);
  font-size: 14px;
  border-top: 1px solid rgba(0,0,0,0.06);
}

/* MOBILE */
@media (max-width: 600px) {
  .hero { padding: 40px 0 48px; }
  section { padding: 48px 0; }
  .coach { grid-template-columns: 1fr; text-align: center; }
  .coach-photo { margin: 0 auto; }
}
</style>
</head>
<body>

<header>
  <div class="container">
    <div class="brand">Aqua<span class="dot">.</span></div>
  </div>
</header>

<div class="hero">
  <div class="container">
    <h1>Small-group swim lessons<br>for kids 4-12 in Dubai.</h1>
    <p class="lede">Patient coaches. Pool right by Marina. First lesson is on us — see if your kid loves it before committing.</p>
    <a class="cta" href="#contact">Book a free trial</a>
    <small class="cta-note">Takes 60 seconds · No card needed</small>
  </div>
</div>

<section>
  <div class="container">
    <h2>Why parents pick Aqua</h2>
    <div class="benefits">
      <div class="benefit">
        <h3>Max 4 kids per coach</h3>
        <p>Real attention, real progress. No "blow bubbles in a row of 12" classes.</p>
      </div>
      <div class="benefit">
        <h3>Patient with nervous kids</h3>
        <p>Our coaches are trained to work with kids who've had a bad swim experience.</p>
      </div>
      <div class="benefit">
        <h3>Heated indoor pool</h3>
        <p>Year-round lessons. Lessons don't get cancelled by Dubai's "two cold weeks."</p>
      </div>
    </div>
  </div>
</section>

<section style="background: var(--sand);">
  <div class="container">
    <h2>Meet Coach Mira</h2>
    <div class="coach">
      <div class="coach-photo">M</div>
      <div>
        <h3>Mira Khoury</h3>
        <div class="role">Head coach · 9 years teaching · Former competitive swimmer</div>
        <p>Mira has taught kids who were terrified of water and kids who wanted to race. Her favorite moment is the first time a nervous kid lets go of the wall.</p>
      </div>
    </div>
  </div>
</section>

<section id="contact">
  <div class="container">
    <h2>Book your free trial</h2>
    <form class="contact-form" action="https://formspree.io/f/yourFormId" method="POST">
      <label for="parent-name">Your name</label>
      <input id="parent-name" name="parent_name" type="text" required>
      <label for="child-name">Child's name and age</label>
      <input id="child-name" name="child_name" type="text" required placeholder="e.g., Layla, 6">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" required>
      <label for="message">Anything we should know? (optional)</label>
      <textarea id="message" name="message" rows="3" placeholder="Has she/he swum before? Any concerns?"></textarea>
      <button type="submit">Send — we reply within 24h</button>
    </form>
  </div>
</section>

<footer>
  <div class="container">
    Aqua Swim School · Marina, Dubai · hello@example.com
  </div>
</footer>

</body>
</html>
`,D=`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Pricing Calculator</title>
<style>
  :root {
    --bg: #fafaf7;
    --surface: #ffffff;
    --border: #e5e3dc;
    --border-strong: #d1cfc4;
    --ink: #1a1a1a;
    --muted: #6b6b6b;
    --accent: #ea580c;
    --accent-soft: #fed7aa;
    --accent-ink: #7c2d12;
    --serif: "Iowan Old Style", "Charter", Georgia, serif;
    --mono: ui-monospace, "SF Mono", Menlo, Consolas, monospace;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    font: 15px/1.5 -apple-system, "Inter", system-ui, sans-serif;
    color: var(--ink);
    background: var(--bg);
    padding: 32px 20px;
  }
  .wrap { max-width: 880px; margin: 0 auto; }
  h1 { font-family: var(--serif); font-weight: 500; font-size: 32px; margin: 0 0 6px; }
  .sub { color: var(--muted); margin: 0 0 32px; }
  .layout { display: grid; grid-template-columns: 1fr 320px; gap: 24px; align-items: start; }
  @media (max-width: 760px) { .layout { grid-template-columns: 1fr; } }

  section.card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    padding: 22px;
  }
  section.card h2 {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    margin: 0 0 16px;
  }

  /* Plans */
  .plans { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 10px; }
  .plan {
    border: 1px solid var(--border);
    background: var(--surface);
    border-radius: 12px;
    padding: 14px;
    cursor: pointer;
    transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s;
    position: relative;
  }
  .plan:hover { border-color: var(--border-strong); }
  .plan.active {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-soft);
  }
  .plan input { position: absolute; opacity: 0; pointer-events: none; }
  .plan .name { font-weight: 600; font-size: 15px; }
  .plan .desc { color: var(--muted); font-size: 12px; margin: 4px 0 8px; min-height: 32px; }
  .plan .price { font-family: var(--serif); font-size: 24px; font-weight: 500; }
  .plan .price small { font-size: 13px; color: var(--muted); font-weight: 400; }

  .badge {
    position: absolute;
    top: -8px; right: 10px;
    background: var(--accent);
    color: white;
    font-size: 10px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  /* Addons */
  .addon {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
    cursor: pointer;
  }
  .addon:last-child { border-bottom: none; }
  .addon .label { display: flex; align-items: center; gap: 10px; }
  .addon input { width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer; }
  .addon .meta { line-height: 1.3; }
  .addon .meta .name { font-weight: 500; font-size: 14px; }
  .addon .meta .desc { color: var(--muted); font-size: 12px; }
  .addon .price { font-family: var(--mono); font-size: 14px; color: var(--ink); }

  /* Seats */
  .seats { display: flex; align-items: center; gap: 12px; }
  .seats button {
    appearance: none;
    border: 1px solid var(--border);
    background: var(--surface);
    width: 36px; height: 36px;
    border-radius: 8px;
    font: inherit;
    font-size: 18px;
    cursor: pointer;
  }
  .seats button:hover { background: #f3f3ee; }
  .seats .count {
    font-family: var(--serif);
    font-size: 24px;
    min-width: 40px;
    text-align: center;
  }
  .seats .price-per { color: var(--muted); font-size: 13px; }

  /* Billing toggle */
  .billing { display: inline-flex; background: #f3f3ee; padding: 4px; border-radius: 10px; margin-bottom: 16px; }
  .billing label { cursor: pointer; padding: 6px 14px; border-radius: 7px; font-size: 13px; transition: background 0.15s; }
  .billing input { display: none; }
  .billing input:checked + label { background: var(--surface); box-shadow: 0 1px 3px rgba(0,0,0,0.08); font-weight: 500; }
  .save-pill {
    background: var(--accent-soft);
    color: var(--accent-ink);
    font-size: 10px;
    padding: 2px 6px;
    border-radius: 999px;
    margin-left: 6px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  /* Summary */
  .summary { position: sticky; top: 24px; }
  .summary .selected-plan {
    font-family: var(--serif);
    font-size: 20px;
    margin-bottom: 12px;
  }
  .summary .line {
    display: flex;
    justify-content: space-between;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
    font-size: 14px;
  }
  .summary .line .name { color: var(--ink); }
  .summary .line .price { font-family: var(--mono); color: var(--muted); }
  .summary .total {
    margin-top: 16px;
    padding-top: 16px;
    border-top: 2px solid var(--ink);
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .summary .total .label { font-size: 13px; color: var(--muted); }
  .summary .total .amount {
    font-family: var(--serif);
    font-size: 36px;
    font-weight: 500;
    line-height: 1;
  }
  .summary .total small { font-size: 14px; color: var(--muted); font-weight: 400; }
  .summary .annual-hint { color: var(--muted); font-size: 12px; margin-top: 4px; text-align: right; }

  button.cta {
    appearance: none;
    background: var(--accent);
    color: white;
    border: none;
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    font: inherit;
    font-weight: 500;
    font-size: 15px;
    cursor: pointer;
    margin-top: 16px;
    transition: background 0.15s;
  }
  button.cta:hover { background: #c2410c; }
</style>
</head>
<body>
<div class="wrap">
  <h1>Pricing Calculator</h1>
  <p class="sub">Pick a plan, add what you need, see the total update live.</p>

  <div class="layout">
    <div>
      <div class="billing">
        <input type="radio" name="cycle" id="cycle-monthly" value="monthly" checked />
        <label for="cycle-monthly">Monthly</label>
        <input type="radio" name="cycle" id="cycle-annual" value="annual" />
        <label for="cycle-annual">Annual <span class="save-pill">Save 20%</span></label>
      </div>

      <section class="card">
        <h2>Plan</h2>
        <div class="plans" id="plans"></div>
      </section>

      <section class="card" style="margin-top:20px;">
        <h2>Team seats</h2>
        <div class="seats">
          <button id="seats-minus" type="button" aria-label="Remove seat">−</button>
          <span class="count" id="seats-count">1</span>
          <button id="seats-plus" type="button" aria-label="Add seat">+</button>
          <span class="price-per" id="seats-meta">First seat included · $0 extra</span>
        </div>
      </section>

      <section class="card" style="margin-top:20px;">
        <h2>Add-ons</h2>
        <div id="addons"></div>
      </section>
    </div>

    <aside class="card summary">
      <h2>Summary</h2>
      <div class="selected-plan" id="s-plan">—</div>

      <div id="s-lines"></div>

      <div class="total">
        <span class="label">Total</span>
        <span><span class="amount" id="s-amount">$0</span><small id="s-cycle">/mo</small></span>
      </div>
      <div class="annual-hint" id="s-annual-hint" hidden></div>

      <button class="cta" id="cta">Get started →</button>
    </aside>
  </div>
</div>

<script>
  // ─── Configure your offer here ─────────────────────────────────────
  const PLANS = [
    {
      id: "starter",
      name: "Starter",
      desc: "Try the basics. Solo or hobby use.",
      monthly: 19,
      seatPriceMonthly: 0,        // first seat included
      seatsIncluded: 1,
      extraSeatMonthly: 0,        // no team feature
    },
    {
      id: "pro",
      name: "Pro",
      desc: "Most teams pick this. More seats, more features.",
      monthly: 49,
      seatsIncluded: 3,
      extraSeatMonthly: 12,
      badge: "Most popular",
    },
    {
      id: "scale",
      name: "Scale",
      desc: "Higher limits, priority support, audit logs.",
      monthly: 149,
      seatsIncluded: 10,
      extraSeatMonthly: 8,
    },
  ];

  const ADDONS = [
    { id: "custom-domain",   name: "Custom domain",   desc: "Use yourdomain.com instead of *.app", monthly: 5 },
    { id: "priority-support",name: "Priority support",desc: "Same-day responses, dedicated channel", monthly: 25 },
    { id: "white-label",     name: "White-label",     desc: "Remove our branding from client deliverables", monthly: 40 },
    { id: "extra-storage",   name: "+100 GB storage", desc: "On top of the plan's default storage",  monthly: 8 },
  ];

  const ANNUAL_DISCOUNT = 0.20; // 20% off annual

  // ─── State ─────────────────────────────────────────────────────────
  const state = {
    planId: "pro",
    seats: 3,
    addons: new Set(),
    cycle: "monthly",
  };

  // ─── DOM helpers ───────────────────────────────────────────────────
  const $ = (id) => document.getElementById(id);
  const fmt = (n) => "$" + Math.round(n * 100) / 100;
  const fmtInt = (n) => "$" + Math.round(n);

  function activePlan() {
    return PLANS.find(p => p.id === state.planId) || PLANS[0];
  }

  function renderPlans() {
    const container = $("plans");
    container.innerHTML = "";
    for (const p of PLANS) {
      const div = document.createElement("label");
      div.className = "plan" + (p.id === state.planId ? " active" : "");
      div.innerHTML = \`
        \${p.badge ? \`<span class="badge">\${p.badge}</span>\` : ""}
        <input type="radio" name="plan" value="\${p.id}" \${p.id === state.planId ? "checked" : ""} />
        <div class="name">\${p.name}</div>
        <div class="desc">\${p.desc}</div>
        <div class="price">\${fmtInt(monthlyDisplayPrice(p))}<small>/mo</small></div>
      \`;
      div.addEventListener("click", () => {
        state.planId = p.id;
        // clamp seats to plan's included count if dropping down
        if (state.seats < activePlan().seatsIncluded) state.seats = activePlan().seatsIncluded;
        renderAll();
      });
      container.appendChild(div);
    }
  }

  function monthlyDisplayPrice(plan) {
    // Shown on plan card — base monthly price (no addons, no extra seats), with annual discount baked in.
    const m = state.cycle === "annual" ? plan.monthly * (1 - ANNUAL_DISCOUNT) : plan.monthly;
    return m;
  }

  function renderAddons() {
    const container = $("addons");
    container.innerHTML = "";
    for (const a of ADDONS) {
      const row = document.createElement("label");
      row.className = "addon";
      row.innerHTML = \`
        <div class="label">
          <input type="checkbox" data-addon="\${a.id}" \${state.addons.has(a.id) ? "checked" : ""} />
          <div class="meta">
            <div class="name">\${a.name}</div>
            <div class="desc">\${a.desc}</div>
          </div>
        </div>
        <div class="price">+\${fmtInt(state.cycle === "annual" ? a.monthly * (1 - ANNUAL_DISCOUNT) : a.monthly)}/mo</div>
      \`;
      row.querySelector("input").addEventListener("change", (e) => {
        if (e.target.checked) state.addons.add(a.id);
        else state.addons.delete(a.id);
        renderSummary();
      });
      container.appendChild(row);
    }
  }

  function renderSeats() {
    const plan = activePlan();
    $("seats-count").textContent = state.seats;
    if (plan.extraSeatMonthly === 0) {
      $("seats-meta").textContent = \`Single-seat plan (\${plan.name}). Upgrade to add teammates.\`;
    } else if (state.seats <= plan.seatsIncluded) {
      $("seats-meta").textContent = \`\${plan.seatsIncluded} seats included · adding teammates beyond \${plan.seatsIncluded} costs \${fmtInt(seatRate(plan))}/seat/mo\`;
    } else {
      const extra = state.seats - plan.seatsIncluded;
      $("seats-meta").textContent = \`\${extra} extra seat\${extra === 1 ? "" : "s"} × \${fmtInt(seatRate(plan))}/mo each\`;
    }
  }

  function seatRate(plan) {
    return state.cycle === "annual"
      ? plan.extraSeatMonthly * (1 - ANNUAL_DISCOUNT)
      : plan.extraSeatMonthly;
  }

  function renderSummary() {
    const plan = activePlan();
    const cycleMultiplier = state.cycle === "annual" ? (1 - ANNUAL_DISCOUNT) : 1;
    $("s-plan").textContent = plan.name;

    let lines = [];
    const planMonthly = plan.monthly * cycleMultiplier;
    lines.push({ name: \`\${plan.name} plan\`, price: planMonthly });

    if (plan.extraSeatMonthly > 0 && state.seats > plan.seatsIncluded) {
      const extra = state.seats - plan.seatsIncluded;
      const seatTotal = extra * plan.extraSeatMonthly * cycleMultiplier;
      lines.push({ name: \`\${extra} extra seat\${extra === 1 ? "" : "s"}\`, price: seatTotal });
    }

    for (const a of ADDONS) {
      if (state.addons.has(a.id)) {
        lines.push({ name: a.name, price: a.monthly * cycleMultiplier });
      }
    }

    const total = lines.reduce((s, l) => s + l.price, 0);

    $("s-lines").innerHTML = lines.map(l => \`
      <div class="line">
        <span class="name">\${l.name}</span>
        <span class="price">\${fmt(l.price)}/mo</span>
      </div>
    \`).join("");

    $("s-amount").textContent = fmtInt(total);
    $("s-cycle").textContent = "/mo";
    if (state.cycle === "annual") {
      const annual = total * 12;
      $("s-annual-hint").hidden = false;
      $("s-annual-hint").textContent = \`Billed annually: \${fmtInt(annual)}/yr\`;
    } else {
      $("s-annual-hint").hidden = true;
    }
  }

  function renderAll() {
    renderPlans();
    renderSeats();
    renderAddons();
    renderSummary();
  }

  // ─── Wire up controls ──────────────────────────────────────────────
  $("seats-plus").addEventListener("click", () => {
    state.seats += 1;
    renderAll();
  });
  $("seats-minus").addEventListener("click", () => {
    const min = activePlan().seatsIncluded;
    if (state.seats > min) {
      state.seats -= 1;
      renderAll();
    }
  });
  document.querySelectorAll('input[name="cycle"]').forEach(r => {
    r.addEventListener("change", (e) => {
      state.cycle = e.target.value;
      renderAll();
    });
  });
  $("cta").addEventListener("click", () => {
    // Replace with your real CTA — checkout, demo booking, contact form.
    alert(\`Selected: \${activePlan().name}, \${state.seats} seat(s), \${state.cycle}\\nAdd-ons: \${Array.from(state.addons).join(", ") || "none"}\`);
  });

  renderAll();
<\/script>
</body>
</html>
`,B=`// background.js — Manifest V3 service worker.
//
// IMPORTANT: this file runs as a service worker. It is NOT a persistent
// background page. Two consequences that bite beginners:
//   1. Do NOT store state in module-level variables — the worker can be
//      shut down at any time and any state in memory will be lost.
//      Use chrome.storage.local or chrome.storage.session instead.
//   2. Register event listeners at the top level (synchronously), not
//      inside async callbacks. Listeners registered later may not survive
//      worker restarts.

// Seed defaults the first time the extension is installed.
chrome.runtime.onInstalled.addListener(async (details) => {
  if (details.reason === "install") {
    const existing = await chrome.storage.local.get("phrases");
    if (!existing.phrases) {
      await chrome.storage.local.set({
        phrases: [
          { id: crypto.randomUUID(), label: "Quick greeting", text: "Hey — saw your post." },
          { id: crypto.randomUUID(), label: "Scope nudge", text: "Quick clarifier before I send a quote: " },
          { id: crypto.randomUUID(), label: "Loom intro", text: "Loom walkthrough: " },
        ],
      });
    }
  }
});
`,H=`{
  "manifest_version": 3,
  "name": "Canned Responses (Starter)",
  "version": "0.1.0",
  "description": "Pick a saved phrase from a popup and inject it into any focused text field. Course example for Module 4.4.",
  "permissions": [
    "storage",
    "activeTab",
    "scripting"
  ],
  "action": {
    "default_popup": "popup.html",
    "default_title": "Canned Responses",
    "default_icon": {
      "16": "icons/icon-16.png",
      "48": "icons/icon-48.png",
      "128": "icons/icon-128.png"
    }
  },
  "background": {
    "service_worker": "background.js"
  },
  "options_page": "options.html",
  "icons": {
    "16": "icons/icon-16.png",
    "48": "icons/icon-48.png",
    "128": "icons/icon-128.png"
  },
  "commands": {
    "_execute_action": {
      "suggested_key": {
        "default": "Ctrl+Shift+R",
        "mac": "Command+Shift+R"
      }
    }
  }
}
`,V=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Canned Responses — Options</title>
  <style>
    :root { color-scheme: light dark; font: 15px/1.5 -apple-system, system-ui, sans-serif; }
    body { max-width: 640px; margin: 24px auto; padding: 0 16px; }
    h1 { font-size: 20px; }
    .phrase-row {
      display: grid; grid-template-columns: 1fr 2fr auto;
      gap: 8px; margin-bottom: 8px; align-items: start;
    }
    input, textarea {
      padding: 6px 8px; border: 1px solid #ccc; border-radius: 6px; font: inherit;
    }
    textarea { min-height: 60px; resize: vertical; }
    button {
      padding: 6px 12px; border: 1px solid #ccc; border-radius: 6px;
      background: transparent; cursor: pointer; font: inherit;
    }
    button.primary { background: #1a73e8; color: white; border-color: #1a73e8; }
    .row-actions { display: flex; flex-direction: column; gap: 4px; }
    .toolbar { margin-top: 16px; display: flex; gap: 8px; }
  </style>
</head>
<body>
  <h1>Canned Responses — Phrases</h1>
  <p>Click "Save" after editing. Phrases sync across all Chrome windows where you're signed in.</p>
  <div id="phrases"></div>
  <div class="toolbar">
    <button id="add">+ Add phrase</button>
    <button id="save" class="primary">Save all</button>
    <span id="status" style="color: #666; align-self: center;"></span>
  </div>
  <script src="options.js"><\/script>
</body>
</html>
`,q=`// options.js — edit the user's saved phrases.
//
// State is held in chrome.storage.local (not localStorage — service workers
// can't see localStorage). Each phrase is { id, label, text }.

const phrasesEl = document.getElementById("phrases");
const addBtn = document.getElementById("add");
const saveBtn = document.getElementById("save");
const statusEl = document.getElementById("status");

let phrases = [];

async function load() {
  const stored = await chrome.storage.local.get("phrases");
  phrases = stored.phrases ?? [];
  render();
}

function render() {
  phrasesEl.innerHTML = "";
  for (const p of phrases) {
    const row = document.createElement("div");
    row.className = "phrase-row";
    row.innerHTML = \`
      <input type="text" placeholder="Label" data-id="\${p.id}" data-field="label">
      <textarea placeholder="Phrase text" data-id="\${p.id}" data-field="text"></textarea>
      <div class="row-actions">
        <button data-id="\${p.id}" data-action="delete">Delete</button>
      </div>
    \`;
    row.querySelector('[data-field="label"]').value = p.label ?? "";
    row.querySelector('[data-field="text"]').value = p.text ?? "";
    phrasesEl.appendChild(row);
  }
}

phrasesEl.addEventListener("input", (e) => {
  const id = e.target.dataset.id;
  const field = e.target.dataset.field;
  if (!id || !field) return;
  const phrase = phrases.find((p) => p.id === id);
  if (phrase) phrase[field] = e.target.value;
});

phrasesEl.addEventListener("click", (e) => {
  if (e.target.dataset.action === "delete") {
    phrases = phrases.filter((p) => p.id !== e.target.dataset.id);
    render();
  }
});

addBtn.addEventListener("click", () => {
  phrases.push({ id: crypto.randomUUID(), label: "New phrase", text: "" });
  render();
});

saveBtn.addEventListener("click", async () => {
  // Drop empty rows so saved state stays clean.
  phrases = phrases.filter((p) => (p.label ?? "").trim() || (p.text ?? "").trim());
  await chrome.storage.local.set({ phrases });
  statusEl.textContent = "Saved.";
  setTimeout(() => (statusEl.textContent = ""), 2000);
});

load();
`,W=`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Canned Responses</title>
  <style>
    :root {
      color-scheme: light dark;
      font: 14px/1.4 -apple-system, system-ui, sans-serif;
    }
    body { margin: 0; padding: 12px; width: 320px; }
    h1 { font-size: 14px; margin: 0 0 10px 0; }
    ul { list-style: none; margin: 0; padding: 0; }
    li { margin: 0; }
    button.phrase {
      display: block; width: 100%; text-align: left;
      background: transparent; border: 1px solid #ccc; border-radius: 6px;
      padding: 8px 10px; margin-bottom: 6px; cursor: pointer; font: inherit;
    }
    button.phrase:hover { background: rgba(0,0,0,0.04); }
    .label { font-weight: 600; }
    .preview { color: #666; font-size: 12px; margin-top: 2px;
      overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .options-link { display: block; margin-top: 10px; font-size: 12px; }
    .empty { color: #666; font-style: italic; }
  </style>
</head>
<body>
  <h1>Pick a phrase</h1>
  <ul id="phrase-list"></ul>
  <a class="options-link" href="#" id="open-options">Manage phrases →</a>
  <script src="popup.js"><\/script>
</body>
</html>
`,J=`// popup.js — runs when the user clicks the toolbar icon.
//
// On click of a phrase, we use chrome.scripting.executeScript to inject the
// phrase into whatever element is currently focused on the active tab.
// This is the MV3 way — \`chrome.tabs.executeScript\` from V2 no longer exists.

const list = document.getElementById("phrase-list");
const optionsLink = document.getElementById("open-options");

async function render() {
  const { phrases = [] } = await chrome.storage.local.get("phrases");

  if (phrases.length === 0) {
    list.innerHTML = \`<li class="empty">No phrases yet. <a href="#" id="add-first">Add one →</a></li>\`;
    document.getElementById("add-first").addEventListener("click", openOptions);
    return;
  }

  list.innerHTML = "";
  for (const p of phrases) {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.className = "phrase";
    btn.innerHTML = \`<div class="label"></div><div class="preview"></div>\`;
    btn.querySelector(".label").textContent = p.label;
    btn.querySelector(".preview").textContent = p.text;
    btn.addEventListener("click", () => insertPhrase(p.text));
    li.appendChild(btn);
    list.appendChild(li);
  }
}

async function insertPhrase(text) {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;

  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (toInsert) => {
      const el = document.activeElement;
      if (!el) return false;
      if (el.tagName === "TEXTAREA" || (el.tagName === "INPUT" && el.type === "text")) {
        const start = el.selectionStart ?? el.value.length;
        const end = el.selectionEnd ?? el.value.length;
        el.value = el.value.slice(0, start) + toInsert + el.value.slice(end);
        el.selectionStart = el.selectionEnd = start + toInsert.length;
        el.dispatchEvent(new Event("input", { bubbles: true }));
        return true;
      }
      if (el.isContentEditable) {
        document.execCommand("insertText", false, toInsert);
        return true;
      }
      return false;
    },
    args: [text],
  });

  window.close();
}

function openOptions(e) {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
}

optionsLink.addEventListener("click", openOptions);
render();
`,G=`# Copy this file to .env and fill in real values.
# .env is gitignored.

# What you're scraping. Replace with the actual URL.
SCRAPE_URL=https://news.ycombinator.com

# SMTP credentials. For personal Gmail, use an App Password (16 digits, no spaces).
# NOTE: App Passwords are NOT available for Workspace/work Gmail accounts.
# For Workspace clients, use Resend or another transactional email provider instead.
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=you@example.com
SMTP_PASS=replace-with-16-digit-app-password

# Where the digest goes.
RECIPIENT=you@example.com

# Optional: subject line prefix in the digest emails.
SUBJECT_PREFIX=[Daily Scraper]
`,Y=`requests>=2.31
beautifulsoup4>=4.12
python-dotenv>=1.0
`,$=`"""
scrape.py — generic daily scraper + email digest template.

This is the working pattern from Module 4.2 of the course. Replace SOURCE_URL
and the parse_items() function for the specific site, and the rest of the
pipeline (de-dup, digest, email) stays the same.

Architecture:
    fetch HTML → parse_items() → diff against seen.json → send digest if new

Idempotent: safe to run multiple times in a day. Only emails when there are
new items. seen.json grows over time; for production, periodically prune it.
"""

import json
import os
import smtplib
import ssl
import sys
import time
from datetime import date
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv

load_dotenv()

# ─── Configuration ────────────────────────────────────────────────────────────
SOURCE_URL = os.environ.get("SCRAPE_URL", "https://news.ycombinator.com")
USER_AGENT = "DailyScraper/0.1 (your-email@example.com)"
TIMEOUT_SECONDS = 30
RETRY_ATTEMPTS = 3
RETRY_BACKOFF_SECONDS = 5

SMTP_SERVER = os.environ["SMTP_SERVER"]
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ["SMTP_USER"]
SMTP_PASS = os.environ["SMTP_PASS"]
RECIPIENT = os.environ["RECIPIENT"]
SUBJECT_PREFIX = os.environ.get("SUBJECT_PREFIX", "[Daily Scraper]")

STATE_PATH = Path(__file__).parent / "seen.json"


# ─── Fetching ─────────────────────────────────────────────────────────────────
def fetch_html(url: str) -> str:
    """Fetch a URL with retries and a polite User-Agent."""
    last_err = None
    for attempt in range(1, RETRY_ATTEMPTS + 1):
        try:
            r = requests.get(
                url,
                headers={"User-Agent": USER_AGENT},
                timeout=TIMEOUT_SECONDS,
            )
            r.raise_for_status()
            return r.text
        except requests.RequestException as e:
            last_err = e
            print(f"[fetch] attempt {attempt} failed: {e}", file=sys.stderr)
            if attempt < RETRY_ATTEMPTS:
                time.sleep(RETRY_BACKOFF_SECONDS * attempt)
    raise RuntimeError(f"all fetch attempts failed: {last_err}")


# ─── Parsing (THIS IS THE PART YOU EDIT FOR EACH SITE) ───────────────────────
def parse_items(html: str) -> list[dict]:
    """
    Return a list of dicts representing items found on the page.
    Each dict MUST include 'id' (a stable unique identifier) and may include
    any other fields you want in the digest (title, url, price, etc.).
    """
    soup = BeautifulSoup(html, "html.parser")
    items = []
    # Example for Hacker News front page; replace with your site's selector.
    for row in soup.select("tr.athing"):
        title_link = row.select_one(".titleline a")
        if not title_link:
            continue
        items.append({
            "id": row.get("id") or title_link.get("href"),
            "title": title_link.get_text(strip=True),
            "url": title_link.get("href"),
        })
    return items


# ─── De-duplication ───────────────────────────────────────────────────────────
def load_seen() -> set[str]:
    if STATE_PATH.exists():
        return set(json.loads(STATE_PATH.read_text()))
    return set()


def save_seen(seen: set[str]) -> None:
    STATE_PATH.write_text(json.dumps(sorted(seen)))


# ─── Email digest ─────────────────────────────────────────────────────────────
def render_text(new_items: list[dict]) -> str:
    if not new_items:
        return "No new items today."
    lines = [f"New items found today ({date.today().isoformat()}):", ""]
    for item in new_items:
        lines.append(f"- {item.get('title', '(no title)')}")
        if item.get("url"):
            lines.append(f"  {item['url']}")
    return "\\n".join(lines)


def render_html(new_items: list[dict]) -> str:
    if not new_items:
        return "<p>No new items today.</p>"
    items_html = []
    for item in new_items:
        title = (item.get("title") or "").replace("<", "&lt;")
        url = item.get("url", "#")
        items_html.append(f'<li><a href="{url}">{title}</a></li>')
    return f"""<html><body style="font-family: system-ui, sans-serif;">
<h2>{date.today().isoformat()}</h2>
<ul>{"".join(items_html)}</ul>
</body></html>"""


def send_email(new_items: list[dict]) -> None:
    msg = MIMEMultipart("alternative")
    msg["From"] = SMTP_USER
    msg["To"] = RECIPIENT
    count = len(new_items)
    msg["Subject"] = f"{SUBJECT_PREFIX} {date.today().isoformat()} — {count} new"

    msg.attach(MIMEText(render_text(new_items), "plain"))
    msg.attach(MIMEText(render_html(new_items), "html"))

    context = ssl.create_default_context()
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
        server.starttls(context=context)
        server.login(SMTP_USER, SMTP_PASS)
        server.send_message(msg)


# ─── Main ─────────────────────────────────────────────────────────────────────
def main():
    html = fetch_html(SOURCE_URL)
    items = parse_items(html)
    print(f"[parse] found {len(items)} items on page")

    seen = load_seen()
    new_items = [item for item in items if item["id"] not in seen]
    print(f"[dedupe] {len(new_items)} are new since last run")

    # Always send: even "no new items" tells the client the scraper ran.
    send_email(new_items)
    print(f"[email] sent digest to {RECIPIENT}")

    # Mark all current items as seen for next run.
    seen.update(item["id"] for item in items)
    save_seen(seen)


if __name__ == "__main__":
    main()
`,X=Object.assign({"../../../examples/scraper-template/scrape.py":$}),K=Object.values(X)[0]||"",g=[{id:"fetch",title:"1. Fetch HTML",description:"Hit the source URL with retries and a polite User-Agent. If it fails, back off and retry up to 3 times.",codeRange:[50,67],mockInput:{label:"Input: URL",content:"https://news.ycombinator.com"},mockOutput:{label:"Output: Raw HTML",content:`<html>
  <head><title>Hacker News</title></head>
  <body>
    <tr class="athing" id="42847291">
      <td class="titleline">
        <a href="https://example.com/article">
          Claude Code hits 1M users
        </a>
      </td>
    </tr>
    <!-- ... 29 more rows ... -->
  </body>
</html>`}},{id:"parse",title:"2. Parse Items",description:"BeautifulSoup extracts the data you care about. Edit parse_items() for each site — this is the only function you customize per client.",codeRange:[71,89],mockInput:{label:"Input: HTML document",content:`soup = BeautifulSoup(html, "html.parser")
# Select rows matching tr.athing`},mockOutput:{label:"Output: List of items",content:`[
  {"id": "42847291", "title": "Claude Code hits 1M users", "url": "https://..."},
  {"id": "42847112", "title": "Show HN: Open-source scraper template", "url": "https://..."},
  {"id": "42846998", "title": "Upwork reveals top freelancer categories", "url": "https://..."},
  // ... 27 more items
]`}},{id:"dedupe",title:"3. De-duplicate",description:"Compare against seen.json to find truly new items. Each item's 'id' field is the stable key — items already in seen.json are filtered out.",codeRange:[93,100],mockInput:{label:"Input: 30 items + seen.json",content:`items = [...] # 30 items from parse
seen.json = ["42847112", "42846998", "42845001", ...]
# 28 of these IDs are already in seen.json`},mockOutput:{label:"Output: 2 new items",content:`new_items = [
  {"id": "42847291", "title": "Claude Code hits 1M users", ...},
  {"id": "42847288", "title": "Remote work statistics 2026", ...}
]
# Only items whose id is NOT in seen.json`}},{id:"email",title:"4. Send Digest",description:"Format the new items as a text + HTML email and send via SMTP. Even 0 new items sends an email — tells the client the scraper ran.",codeRange:[104,143],mockInput:{label:"Input: New items",content:`new_items = [
  {"id": "42847291", "title": "Claude Code hits 1M users", "url": "https://..."},
  {"id": "42847288", "title": "Remote work statistics 2026", "url": "https://..."}
]`},mockOutput:{label:"Output: Email sent",content:`Subject: [Daily Scraper] 2026-05-16 — 2 new

New items found today (2026-05-16):

- Claude Code hits 1M users
  https://example.com/article
- Remote work statistics 2026
  https://example.com/remote-work

✓ Sent to client@example.com`}}];function Q(o,t,r){return o.split(`
`).slice(t-1,r).join(`
`)}function S({text:o,label:t,accent:r}){const[n,a]=c.useState(!1),i=c.useCallback(()=>{navigator.clipboard.writeText(o),a(!0),setTimeout(()=>a(!1),2e3)},[o]);return e.jsxs("button",{onClick:i,className:"inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors",style:{background:n?r:"var(--surface)",color:n?"white":"var(--foreground)",border:"1px solid var(--border)"},children:[e.jsx("span",{className:"font-mono text-xs",children:t}),e.jsx("span",{children:n?"Copied!":"Copy"})]})}function Z({accent:o}){const[t,r]=c.useState(0),n=g[t],a=Q(K,n.codeRange[0],n.codeRange[1]);return e.jsxs("div",{className:"p-5 md:p-7",children:[e.jsx("div",{className:"mb-6 pb-6",style:{borderBottom:"1px solid var(--border)"},children:e.jsxs("p",{className:"text-sm leading-relaxed",style:{color:"var(--muted-foreground)"},children:["This walkthrough shows the scraper pipeline step-by-step using real code from"," ",e.jsx("code",{className:"rounded px-1.5 py-0.5",style:{background:"var(--surface-2)",border:"1px solid var(--border)"},children:"scrape.py"}),". Python doesn't run in the browser — the input/output panels show what each stage produces when you run it locally."]})}),e.jsx("div",{className:"flex flex-wrap gap-2 mb-6",role:"tablist","aria-label":"Pipeline stages",children:g.map((i,p)=>e.jsx("button",{role:"tab","aria-selected":t===p,onClick:()=>r(p),className:"px-4 py-2 text-sm rounded-lg transition-all",style:{background:t===p?o:"var(--surface)",color:t===p?"white":"var(--muted-foreground)",fontWeight:t===p?500:400,transform:t===p?"scale(1.02)":"scale(1)"},children:i.title},i.id))}),e.jsxs("div",{className:"rounded-xl overflow-hidden",style:{border:"1px solid var(--border)",background:"var(--surface)"},children:[e.jsx("div",{className:"p-4 md:p-5",style:{borderBottom:"1px solid var(--border)"},children:e.jsx("p",{className:"leading-relaxed",style:{color:"var(--foreground)"},children:n.description})}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-2",children:[e.jsxs("div",{className:"p-4 md:p-5",style:{borderBottom:"1px solid var(--border)",borderRight:"1px solid var(--border)"},children:[e.jsxs("div",{className:"label-mono mb-3",style:{color:o},children:["scrape.py (lines ",n.codeRange[0],"–",n.codeRange[1],")"]}),e.jsx("div",{className:"overflow-x-auto prose-lesson text-sm",children:e.jsx(v,{remarkPlugins:[w],rehypePlugins:[y],children:"```python\n"+a+"\n```"})})]}),e.jsx("div",{className:"p-4 md:p-5",style:{borderBottom:"1px solid var(--border)"},children:e.jsxs("div",{className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("div",{className:"label-mono mb-2",style:{color:"var(--muted-foreground)"},children:n.mockInput.label}),e.jsx("pre",{className:"text-xs font-mono p-3 rounded-lg overflow-x-auto whitespace-pre-wrap",style:{background:"var(--card)",border:"1px solid var(--border)"},children:n.mockInput.content})]}),e.jsx("div",{className:"flex justify-center",children:e.jsx("span",{className:"text-2xl",style:{color:o},children:"↓"})}),e.jsxs("div",{children:[e.jsx("div",{className:"label-mono mb-2",style:{color:o},children:n.mockOutput.label}),e.jsx("pre",{className:"text-xs font-mono p-3 rounded-lg overflow-x-auto whitespace-pre-wrap",style:{background:"var(--card)",border:"1px solid var(--border)"},children:n.mockOutput.content})]})]})})]}),e.jsxs("div",{className:"p-4 md:p-5 flex items-center justify-between",children:[e.jsx("button",{onClick:()=>r(i=>Math.max(0,i-1)),disabled:t===0,className:"px-4 py-2 text-sm rounded-lg transition-colors disabled:opacity-40",style:{border:"1px solid var(--border)"},children:"← Previous"}),e.jsxs("span",{className:"text-sm tabular-nums",style:{color:"var(--muted-foreground)"},children:[t+1," / ",g.length]}),e.jsx("button",{onClick:()=>r(i=>Math.min(g.length-1,i+1)),disabled:t===g.length-1,className:"px-4 py-2 text-sm rounded-lg transition-colors disabled:opacity-40",style:{border:"1px solid var(--border)"},children:"Next →"})]})]}),e.jsxs("div",{className:"mt-6 p-4 md:p-5 rounded-xl",style:{border:"1px solid var(--border)",background:"var(--surface)"},children:[e.jsx("div",{className:"label-mono mb-3",children:"Run it yourself"}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx(S,{text:"python scrape.py",label:"python scrape.py",accent:o}),e.jsx(S,{text:"0 7 * * * cd /path/to/scraper-template && /path/to/.venv/bin/python scrape.py >> scrape.log 2>&1",label:"Cron (daily 7am)",accent:o})]}),e.jsx("p",{className:"mt-3 text-xs",style:{color:"var(--muted-foreground)"},children:"Copy the command or cron line. See the README for full setup instructions."})]})]})}function C({text:o,label:t,accent:r}){const[n,a]=c.useState(!1),i=c.useCallback(()=>{navigator.clipboard.writeText(o),a(!0),setTimeout(()=>a(!1),2e3)},[o]);return e.jsxs("button",{onClick:i,className:"inline-flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors",style:{background:n?r:"var(--surface)",color:n?"white":"var(--foreground)",border:"1px solid var(--border)"},children:[e.jsx("span",{className:"font-mono text-xs",children:t}),e.jsx("span",{children:n?"Copied!":"Copy"})]})}function ee({accent:o}){const[t,r]=c.useState("popup");return c.useEffect(()=>{const n=a=>{var i;((i=a.data)==null?void 0:i.action)==="openOptions"&&r("options")};return window.addEventListener("message",n),()=>window.removeEventListener("message",n)},[]),e.jsxs("div",{className:"p-5 md:p-7",children:[e.jsx("div",{className:"mb-6 pb-6",style:{borderBottom:"1px solid var(--border)"},children:e.jsx("p",{className:"text-sm leading-relaxed",style:{color:"var(--muted-foreground)"},children:"This preview shows what the extension looks like with sample phrases. The popup appears when you click the extension icon; the options page opens from Chrome's extension settings or via the “Manage phrases” link."})}),e.jsxs("div",{className:"flex gap-2 mb-6",role:"tablist","aria-label":"Extension preview tabs",children:[e.jsx("button",{role:"tab","aria-selected":t==="popup",onClick:()=>r("popup"),className:"px-4 py-2 text-sm rounded-lg transition-all",style:{background:t==="popup"?o:"var(--surface)",color:t==="popup"?"white":"var(--muted-foreground)",fontWeight:t==="popup"?500:400},children:"Popup"}),e.jsx("button",{role:"tab","aria-selected":t==="options",onClick:()=>r("options"),className:"px-4 py-2 text-sm rounded-lg transition-all",style:{background:t==="options"?o:"var(--surface)",color:t==="options"?"white":"var(--muted-foreground)",fontWeight:t==="options"?500:400},children:"Options page"})]}),t==="popup"&&e.jsx("div",{className:"flex justify-center",children:e.jsxs("div",{className:"relative",style:{width:"360px",maxWidth:"100%"},children:[e.jsxs("div",{className:"flex items-center gap-2 px-3 py-2 rounded-t-xl",style:{background:"#f1f3f4",borderBottom:"1px solid #dadce0"},children:[e.jsx("div",{className:"w-5 h-5 rounded flex items-center justify-center text-xs",style:{background:o},children:e.jsx("span",{style:{filter:"grayscale(1) brightness(10)"},children:"📝"})}),e.jsx("span",{className:"text-xs font-medium",style:{color:"#202124"},children:"Canned Responses"}),e.jsx("div",{className:"flex-1"}),e.jsxs("div",{className:"flex flex-col gap-0.5",children:[e.jsx("span",{className:"w-1 h-1 rounded-full",style:{background:"#5f6368"}}),e.jsx("span",{className:"w-1 h-1 rounded-full",style:{background:"#5f6368"}}),e.jsx("span",{className:"w-1 h-1 rounded-full",style:{background:"#5f6368"}})]})]}),e.jsx("div",{className:"overflow-hidden rounded-b-xl",style:{boxShadow:"0 4px 24px rgba(0,0,0,0.15), 0 2px 8px rgba(0,0,0,0.1)",border:"1px solid #dadce0",borderTop:"none"},children:e.jsx("iframe",{src:"/examples/chrome-extension-starter/popup-preview.html",title:"Extension popup preview",className:"w-full border-0",style:{height:"260px",background:"white"},sandbox:"allow-scripts allow-same-origin"})}),e.jsx("p",{className:"text-center text-xs mt-3",style:{color:"var(--muted-foreground)"},children:"Click a phrase to see the simulated “copied” feedback"})]})}),t==="options"&&e.jsx("div",{className:"flex justify-center",children:e.jsxs("div",{className:"w-full max-w-2xl rounded-xl overflow-hidden",style:{boxShadow:"0 4px 24px rgba(0,0,0,0.12)",border:"1px solid var(--border)"},children:[e.jsxs("div",{className:"flex items-center gap-2 px-4 py-3",style:{background:"var(--surface)",borderBottom:"1px solid var(--border)"},children:[e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-red-400 opacity-80"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-yellow-400 opacity-80"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-green-400 opacity-80"})]}),e.jsx("div",{className:"flex-1 text-xs font-mono px-3 py-1 rounded-md truncate",style:{background:"var(--card)",color:"var(--muted-foreground)"},children:"chrome-extension://<id>/options.html"})]}),e.jsx("iframe",{src:"/examples/chrome-extension-starter/options-preview.html",title:"Extension options page preview",className:"w-full border-0",style:{height:"400px",background:"white"},sandbox:"allow-scripts allow-same-origin"})]})}),e.jsxs("div",{className:"mt-8 p-4 md:p-5 rounded-xl",style:{border:"1px solid var(--border)",background:"var(--surface)"},children:[e.jsx("div",{className:"label-mono mb-3",style:{color:o},children:"Install it for real"}),e.jsxs("ol",{className:"text-sm leading-relaxed space-y-2 list-decimal pl-5 mb-4",style:{color:"var(--muted-foreground)"},children:[e.jsxs("li",{children:["Clone the course repo:"," ",e.jsx("code",{className:"rounded px-1.5 py-0.5",style:{background:"var(--card)",border:"1px solid var(--border)"},children:"git clone <repo-url>"})]}),e.jsxs("li",{children:["Open Chrome and go to"," ",e.jsx("code",{className:"rounded px-1.5 py-0.5",style:{background:"var(--card)",border:"1px solid var(--border)"},children:"chrome://extensions"})]}),e.jsx("li",{children:"Enable “Developer mode” (top right toggle)"}),e.jsx("li",{children:"Click “Load unpacked”"}),e.jsxs("li",{children:["Select the"," ",e.jsx("code",{className:"rounded px-1.5 py-0.5",style:{background:"var(--card)",border:"1px solid var(--border)"},children:"examples/chrome-extension-starter/"})," ","folder"]})]}),e.jsxs("div",{className:"flex flex-wrap gap-3",children:[e.jsx(C,{text:"chrome://extensions",label:"chrome://extensions",accent:o}),e.jsx(C,{text:"examples/chrome-extension-starter/",label:"Folder path",accent:o})]}),e.jsx("p",{className:"mt-3 text-xs",style:{color:"var(--muted-foreground)"},children:"The extension will appear in your toolbar. Pin it, then click to use."})]})]})}const ne=Object.assign({"../../../examples/chrome-extension-starter/README.md":E,"../../../examples/csv-cleaner/README.md":N,"../../../examples/invoice-generator/README.md":T,"../../../examples/landing-page-template/README.md":_,"../../../examples/pricing-calculator/README.md":M,"../../../examples/scraper-template/README.md":A}),te=Object.assign({"../../../examples/csv-cleaner/index.html":P,"../../../examples/invoice-generator/index.html":R,"../../../examples/landing-page-template/index.html":I,"../../../examples/pricing-calculator/index.html":D}),ae=Object.assign({"../../../examples/chrome-extension-starter/README.md":E,"../../../examples/chrome-extension-starter/background.js":B,"../../../examples/chrome-extension-starter/manifest.json":H,"../../../examples/chrome-extension-starter/options.html":V,"../../../examples/chrome-extension-starter/options.js":q,"../../../examples/chrome-extension-starter/popup.html":W,"../../../examples/chrome-extension-starter/popup.js":J,"../../../examples/csv-cleaner/README.md":N,"../../../examples/csv-cleaner/index.html":P,"../../../examples/invoice-generator/README.md":T,"../../../examples/invoice-generator/index.html":R,"../../../examples/landing-page-template/README.md":_,"../../../examples/landing-page-template/index.html":I,"../../../examples/pricing-calculator/README.md":M,"../../../examples/pricing-calculator/index.html":D,"../../../examples/scraper-template/.env.example":G,"../../../examples/scraper-template/README.md":A,"../../../examples/scraper-template/requirements.txt":Y,"../../../examples/scraper-template/scrape.py":$}),j={mobile:375,tablet:768,desktop:1280},se={"landing-page-template":{folder:"landing-page-template",title:"Landing page template",icon:"🌊",accent:"#2dd4bf",tagline:"A single-file landing page with CSS custom properties, fluid type, and a Formspree-ready contact form. Built for a Dubai swim school, but the structure works for any service business.",stack:["HTML","CSS","Formspree","Vercel-ready"],files:["README.md","index.html"],referencedBy:["04-01-project-landing-page.md"],customizationTime:"30-60 min per client",demoPath:"/examples/landing-page-template/index.html",hasDemo:!0},"scraper-template":{folder:"scraper-template",title:"Scraper + daily digest",icon:"🕸",accent:"#fb923c",tagline:"Python scrape → dedupe → email digest. The architecture every 'scrape + report' client gig wants. Swap the URL and selectors, the pipeline stays.",stack:["Python 3.11+","requests","BeautifulSoup","SMTP"],files:["README.md","requirements.txt","scrape.py"],referencedBy:["04-02-project-scraper-report.md"],customizationTime:"30 min per client",hasDemo:!0,demoType:"walkthrough"},"chrome-extension-starter":{folder:"chrome-extension-starter",title:"Chrome extension (MV3)",icon:"🧩",accent:"#c084fc",tagline:"A minimal, working Manifest V3 Chrome extension — canned-response inserter with popup, options page, and keyboard shortcut. Drop-in pattern for any text-snippet productivity client.",stack:["Manifest V3","Service Worker","chrome.storage","Vanilla JS"],files:["README.md","manifest.json","background.js","popup.html","popup.js","options.html","options.js","icons/"],referencedBy:["04-04-project-chrome-extension.md"],customizationTime:"1-3 hours per client",hasDemo:!0,demoType:"chrome-extension"},"csv-cleaner":{folder:"csv-cleaner",title:"CSV cleaner",icon:"🧹",accent:"#16a34a",tagline:"Paste a CSV, pick the cleaning rules, download the result. Trim whitespace, normalize emails, strip phone numbers, dedupe by column. The 'clean my customer list' Upwork gig in one file.",stack:["HTML","Vanilla JS","Browser only","No backend"],files:["README.md","index.html"],referencedBy:[],customizationTime:"20-40 min per client",demoPath:"/examples/csv-cleaner/index.html",hasDemo:!0},"invoice-generator":{folder:"invoice-generator",title:"Invoice generator",icon:"🧾",accent:"#0f766e",tagline:"Form on the left, live invoice preview on the right. Print to 'Save as PDF' — no server, no PDF library. Customize for any small business in 30–60 minutes.",stack:["HTML","Vanilla JS","Print CSS","Intl.NumberFormat"],files:["README.md","index.html"],referencedBy:[],customizationTime:"30-60 min per client",demoPath:"/examples/invoice-generator/index.html",hasDemo:!0},"pricing-calculator":{folder:"pricing-calculator",title:"Pricing calculator",icon:"💸",accent:"#ea580c",tagline:"Embeddable plan + seats + add-ons widget. Live total, annual-vs-monthly toggle. Drop into any SaaS landing page — just edit the PLANS and ADDONS arrays at the top.",stack:["HTML","Vanilla JS","Embeddable","Data-driven"],files:["README.md","index.html"],referencedBy:[],customizationTime:"30-60 min per client",demoPath:"/examples/pricing-calculator/index.html",hasDemo:!0}};function oe(){const o={};for(const[n,a]of Object.entries(ne)){const i=n.match(/examples\/([^/]+)\//);i&&(o[i[1]]=a)}const t={};for(const[n,a]of Object.entries(te)){const i=n.match(/examples\/([^/]+)\//);i&&(t[i[1]]=a)}const r={};for(const[n,a]of Object.entries(ae)){const i=n.match(/examples\/([^/]+)\/(.+)$/);if(i){const p=i[1],d=i[2];r[p]||(r[p]=[]),r[p].push({name:d,content:a})}}for(const n of Object.keys(r))r[n].sort((a,i)=>a.name.localeCompare(i.name));return Object.values(se).filter(n=>o[n.folder]).map(n=>({meta:n,readme:o[n.folder],htmlSource:t[n.folder],files:r[n.folder]||[]}))}function re({demoPath:o,viewport:t,setViewport:r}){const n=j[t];return e.jsxs("div",{className:"flex flex-col items-center gap-4 py-4",children:[e.jsx("div",{className:"inline-flex rounded-lg p-1",style:{background:"var(--surface)",border:"1px solid var(--border)"},role:"tablist","aria-label":"Viewport presets",children:["mobile","tablet","desktop"].map(a=>e.jsxs("button",{onClick:()=>r(a),role:"tab","aria-selected":t===a,className:"px-3 py-1.5 text-sm rounded-md transition-colors",style:{background:t===a?"var(--card)":"transparent",color:t===a?"var(--foreground)":"var(--muted-foreground)",boxShadow:t===a?"0 1px 3px rgba(0,0,0,0.1)":"none"},children:[a.charAt(0).toUpperCase()+a.slice(1)," ",e.jsx("span",{className:"tabular-nums opacity-60",children:j[a]})]},a))}),e.jsxs("div",{className:"relative rounded-xl overflow-hidden transition-all duration-300",style:{width:`min(${n}px, 100%)`,maxWidth:"100%",background:"var(--card)",border:"1px solid var(--border)",boxShadow:"0 8px 32px rgba(0,0,0,0.12)"},children:[e.jsxs("div",{className:"flex items-center gap-2 px-4 py-3",style:{background:"var(--surface)",borderBottom:"1px solid var(--border)"},children:[e.jsxs("div",{className:"flex gap-1.5",children:[e.jsx("span",{className:"w-3 h-3 rounded-full bg-red-400 opacity-80"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-yellow-400 opacity-80"}),e.jsx("span",{className:"w-3 h-3 rounded-full bg-green-400 opacity-80"})]}),e.jsx("div",{className:"flex-1 text-xs font-mono px-3 py-1 rounded-md truncate",style:{background:"var(--card)",color:"var(--muted-foreground)"},children:o})]}),e.jsx("iframe",{src:o,title:"Live demo",className:"w-full border-0",style:{height:"600px",background:"white"},sandbox:"allow-forms allow-scripts allow-same-origin"})]})]})}function ie({htmlSource:o,accent:t}){const[r,n]=c.useState(!1),a=c.useCallback(()=>{navigator.clipboard.writeText(o),n(!0),setTimeout(()=>n(!1),2e3)},[o]);return e.jsxs("div",{className:"relative",children:[e.jsx("button",{onClick:a,className:"absolute top-4 right-4 z-10 px-3 py-1.5 text-sm rounded-lg transition-colors",style:{background:r?t:"var(--surface)",color:r?"white":"var(--foreground)",border:"1px solid var(--border)"},children:r?"Copied!":"Copy HTML"}),e.jsx("div",{className:"p-5 overflow-x-auto prose-lesson",children:e.jsx(v,{remarkPlugins:[w],rehypePlugins:[y],children:"```html\n"+o+"\n```"})})]})}function le(o){var n;const t=((n=o.split(".").pop())==null?void 0:n.toLowerCase())||"";return{html:"html",js:"javascript",json:"json",py:"python",md:"markdown",txt:"text",example:"text"}[t]||"text"}function de({files:o,accent:t}){const[r,n]=c.useState(null),[a,i]=c.useState(null),p=c.useCallback((d,m)=>{navigator.clipboard.writeText(m),i(d),setTimeout(()=>i(null),2e3)},[]);return e.jsx("div",{className:"p-5",children:e.jsx("div",{className:"space-y-2",children:o.map(d=>{const m=r===d.name,s=le(d.name);return e.jsxs("div",{className:"rounded-lg overflow-hidden",style:{border:"1px solid var(--border)"},children:[e.jsxs("button",{onClick:()=>n(m?null:d.name),className:"w-full flex items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-[var(--surface)]",style:{background:m?"var(--surface)":"transparent"},"aria-expanded":m,children:[e.jsx("span",{className:"w-5 h-5 flex items-center justify-center text-xs transition-transform",style:{color:t,transform:m?"rotate(90deg)":"rotate(0deg)"},children:"▶"}),e.jsx("span",{className:"font-mono text-sm",style:{color:"var(--foreground)"},children:d.name}),e.jsxs("span",{className:"ml-auto label-mono",style:{color:"var(--muted-foreground)"},children:[d.content.split(`
`).length," lines"]})]}),m&&e.jsxs("div",{className:"relative",style:{borderTop:"1px solid var(--border)"},children:[e.jsx("button",{onClick:()=>p(d.name,d.content),className:"absolute top-2 right-2 z-10 px-2 py-1 text-xs rounded transition-colors",style:{background:a===d.name?t:"var(--surface)",color:a===d.name?"white":"var(--muted-foreground)",border:"1px solid var(--border)"},children:a===d.name?"Copied!":"Copy"}),e.jsx("div",{className:"p-4 overflow-x-auto prose-lesson text-sm",children:e.jsx(v,{remarkPlugins:[w],rehypePlugins:[y],children:"```"+s+`
`+d.content+"\n```"})})]})]},d.name)})})})}function he(){const o=c.useMemo(oe,[]),[t,r]=z();U({title:"Example code & live demos",description:"Live, interactive demos of the templates referenced in the course — landing page, scraper, and Chrome extension starters."});const n=t.get("ex"),a=t.get("tab")||"overview",[i,p]=c.useState("desktop"),d=c.useCallback((s,h="overview")=>{r(s?{ex:s,tab:h}:{})},[r]),m=c.useCallback(s=>{n&&r({ex:n,tab:s})},[n,r]);return e.jsxs("div",{className:"mx-auto max-w-5xl px-5 py-12 md:py-16",children:[e.jsxs("header",{className:"mb-10",children:[e.jsx("div",{className:"label-mono mb-2",children:"Working code"}),e.jsx("h1",{className:"font-serif text-5xl tracking-tight text-balance mb-3",style:{fontWeight:500},children:"Examples you can ship."}),e.jsx("p",{className:"max-w-2xl text-lg leading-relaxed",style:{color:"var(--muted-foreground)"},children:"Three reference projects from Module 4. Each is a real, working starter — not a snippet. Read the README, load it locally, customize for a client, ship the same week."})]}),e.jsx("div",{className:"space-y-5",children:o.map(s=>{const h=n===s.meta.folder,k=s.meta.hasDemo&&(s.meta.demoPath||s.meta.demoType==="walkthrough"||s.meta.demoType==="chrome-extension"),L=!!s.htmlSource;return e.jsxs("article",{className:"relative overflow-hidden rounded-2xl",style:{border:"1px solid var(--border)",background:"var(--card)"},children:[e.jsxs("header",{className:"p-6 md:p-7 flex items-start gap-5",children:[e.jsx("div",{className:"w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-2xl font-serif",style:{background:`color-mix(in oklab, ${s.meta.accent} 18%, transparent)`,color:s.meta.accent,fontWeight:500},children:s.meta.icon}),e.jsxs("div",{className:"min-w-0 flex-1",children:[e.jsx("h2",{className:"font-serif text-2xl leading-tight",style:{fontWeight:500},children:s.meta.title}),e.jsx("p",{className:"mt-2 leading-relaxed text-pretty",style:{color:"var(--muted-foreground)"},children:s.meta.tagline}),e.jsx("div",{className:"mt-4 flex flex-wrap gap-2",children:s.meta.stack.map(u=>e.jsx("span",{className:"label-mono px-2 py-1 rounded-full",style:{border:"1px solid var(--border)",background:"var(--surface)"},children:u},u))}),e.jsxs("div",{className:"mt-5 flex flex-wrap items-center gap-4 label-mono",children:[e.jsxs("span",{children:["Files:"," ",e.jsx("span",{className:"tabular-nums",style:{color:"var(--foreground)"},children:s.meta.files.length})]}),e.jsxs("span",{children:["Customize:"," ",e.jsx("span",{style:{color:"var(--foreground)"},children:s.meta.customizationTime})]}),s.meta.referencedBy.map(u=>{const f=u.replace(/\.md$/,"");return e.jsx(F,{to:`/lesson/${f}`,className:"inline-flex items-center gap-1 underline underline-offset-4",style:{color:s.meta.accent},children:"→ Lesson"},u)})]})]}),e.jsx("button",{onClick:()=>d(h?null:s.meta.folder),className:"hidden md:inline-flex shrink-0 rounded-lg px-3 py-2 text-sm hover:bg-[var(--secondary)] transition-colors",style:{border:"1px solid var(--border)"},"aria-expanded":h,children:h?"Collapse":"Expand"})]}),e.jsx("div",{className:"px-6 md:px-7 pb-5 md:hidden",children:e.jsx("button",{onClick:()=>d(h?null:s.meta.folder),className:"w-full rounded-lg px-3 py-2 text-sm hover:bg-[var(--secondary)] transition-colors",style:{border:"1px solid var(--border)"},"aria-expanded":h,children:h?"Collapse":"Expand"})}),h&&e.jsxs("div",{style:{borderTop:"1px solid var(--border)"},children:[(()=>{const f=[{id:"overview",label:"Overview",available:!0},{id:"demo",label:"Live demo",available:!!k},{id:"source",label:"Source",available:!!L},{id:"files",label:"Files",available:s.files.length>0}].filter(l=>l.available),b=f.findIndex(l=>l.id===a),O=l=>{let x=b;l.key==="ArrowRight"||l.key==="ArrowDown"?(l.preventDefault(),x=(b+1)%f.length):l.key==="ArrowLeft"||l.key==="ArrowUp"?(l.preventDefault(),x=(b-1+f.length)%f.length):l.key==="Home"?(l.preventDefault(),x=0):l.key==="End"&&(l.preventDefault(),x=f.length-1),x!==b&&m(f[x].id)};return e.jsx("div",{className:"flex gap-1 p-2",style:{background:"var(--surface)"},role:"tablist","aria-label":"Example content tabs",onKeyDown:O,children:f.map(l=>e.jsx("button",{role:"tab","aria-selected":a===l.id,tabIndex:a===l.id?0:-1,onClick:()=>m(l.id),className:"px-4 py-2 text-sm rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1",style:{background:a===l.id?"var(--card)":"transparent",color:a===l.id?l.id==="demo"?s.meta.accent:"var(--foreground)":"var(--muted-foreground)",fontWeight:a===l.id?500:400,"--tw-ring-color":s.meta.accent},children:l.label},l.id))})})(),a==="overview"&&e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-[200px_1fr]",children:[e.jsxs("aside",{className:"p-4 md:p-5 text-sm",style:{background:"var(--surface)",borderBottom:"1px solid var(--border)"},children:[e.jsx("div",{className:"label-mono mb-2",children:"Files"}),e.jsx("ul",{className:"space-y-1 font-mono leading-relaxed max-h-72 md:max-h-none overflow-y-auto",style:{color:"var(--muted-foreground)"},children:s.meta.files.map(u=>e.jsx("li",{className:"truncate",title:u,children:u},u))})]}),e.jsx("div",{className:"p-5 md:p-7 prose-lesson",children:e.jsx(v,{remarkPlugins:[w],rehypePlugins:[y],children:s.readme})})]}),a==="demo"&&k&&(s.meta.demoType==="walkthrough"?e.jsx(Z,{accent:s.meta.accent}):s.meta.demoType==="chrome-extension"?e.jsx(ee,{accent:s.meta.accent}):s.meta.demoPath?e.jsx(re,{demoPath:s.meta.demoPath,viewport:i,setViewport:p}):null),a==="source"&&s.htmlSource&&e.jsx(ie,{htmlSource:s.htmlSource,accent:s.meta.accent}),a==="files"&&s.files.length>0&&e.jsx(de,{files:s.files,accent:s.meta.accent})]})]},s.meta.folder)})}),e.jsxs("section",{className:"mt-12 rounded-2xl p-6",style:{border:"1px solid var(--border)",background:"var(--surface)"},children:[e.jsx("h2",{className:"font-serif text-2xl mb-3",style:{fontWeight:500},children:"How to use these examples"}),e.jsxs("ol",{className:"text-sm leading-relaxed space-y-2 list-decimal pl-5",style:{color:"var(--muted-foreground)"},children:[e.jsx("li",{children:"Open the linked lesson first — that's where the architectural choices are explained."}),e.jsxs("li",{children:["Clone the course repo locally, then"," ",e.jsx("code",{className:"rounded px-1.5 py-0.5",style:{background:"var(--surface-2)",border:"1px solid var(--border)",fontFamily:"var(--font-mono, monospace)"},children:"cd examples/<folder>"})," ","and follow that folder's README to run it."]}),e.jsx("li",{children:"For a real client, copy the folder out, gut the dummy content, swap in the client's domain/data, and ship. The architecture is the part you're reusing."}),e.jsx("li",{children:"All three projects are deliberate — Module 4 explains why each one converts on Upwork."})]})]})]})}export{he as Examples};
