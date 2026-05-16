# Invoice generator

Single-file browser tool that turns a form into a clean, printable
invoice. Live preview updates on every keystroke. Hit print to "Save
as PDF" — no server, no PDF library, no fonts to upload.

## Why this exists

Two real Upwork gigs:

1. **"Make me an invoice template"** — a tiny business wants a recurring
   format for client invoices. Hand them this with their brand swapped in.
2. **"Build a client portal where they can generate quotes/invoices"** —
   the form-driven preview is exactly the UI they want. Drop it into a
   bigger app, swap `window.print()` for a server PDF endpoint.

## How it works

`index.html` is the whole app. No build, no dependencies:

- Left rail: form for invoice + party info + line items + adjustments.
- Right side: live preview that mirrors the form on every input event.
- `window.print()` triggers the browser's "Save as PDF" dialog. CSS
  `@media print` strips the left rail and the borders so what you see
  is exactly what gets saved.

## Run it

Open `index.html` in any browser.

## Customize for a client

The three most common tweaks:

1. **Branding.** Edit the CSS custom properties at the top of `<style>`.
   `--serif` is the heading font; `--accent` is the primary button.
   Drop their logo into the `.invoice-header .brand` div.
2. **Localized currency / dates.** The preview uses
   `Intl.NumberFormat` and `toLocaleDateString` — change the currency
   field default, or hardcode `de-DE` in the format options.
3. **Tax model.** Default is single tax rate applied after discount.
   For VAT-per-line or multi-tax, expand the `render()` math and add
   a per-row tax field.

## Ship it

- **Free hosting**: drop the folder on Vercel, Netlify, or Cloudflare
  Pages. Bookmark the URL — the client uses it as a tool.
- **As a downloadable**: zip and email. It runs from `file://`, no
  install required.
- **Save state**: add `localStorage` calls to persist their business
  info — twenty lines, big UX win.

## What's intentionally missing

- No saved invoices list. Add a simple `localStorage` array of past
  invoices with a "Load" dropdown if the client wants it.
- No email-the-invoice. Add a Formspree or Resend integration with a
  one-line `fetch`.
- No multi-currency conversion. Per-invoice currency only.
- No real PDF library — `window.print()` is good enough for 95% of
  invoice gigs and avoids 200kb of jsPDF.
