# Pricing calculator

Embeddable calculator widget. Pick a plan, adjust seats, toggle add-ons,
toggle billing cycle — total updates live. One self-contained HTML
file, ready to iframe into a landing page or ship as a standalone tool.

## Why this exists

"Add a pricing calculator to our site" is a recurring agency / SaaS
client gig. The buyer wants two things:

1. A grid of plan cards with a clear price each.
2. Live total that responds to seats, add-ons, and annual-vs-monthly.

This template does both. Customize the `PLANS` and `ADDONS` arrays at
the top of the `<script>` — that's the whole offer.

## How it works

`index.html` is the whole app. Vanilla JS, no build:

- `PLANS` and `ADDONS` arrays at the top of the script define the offer.
  Change them and reload — the UI rebuilds from data.
- Single `state` object tracks `planId`, `seats`, `addons`, `cycle`.
- `renderAll()` rebuilds plans + seats + addons + summary. Cheap enough
  that we just rerender on every change.
- Annual discount is a single constant — `ANNUAL_DISCOUNT = 0.20`.

## Run it

Open `index.html` in any browser. Pick a plan; everything updates.

## Customize for a client

Three knobs that cover every variation you'll see:

1. **Offer.** Edit the `PLANS` and `ADDONS` arrays. Adding a plan is
   one entry; nothing else needs to change.
2. **Branding.** Swap the CSS custom properties at the top of `<style>`.
   `--accent` is the buyer's primary color (`#ea580c` here);
   `--serif` is the heading font.
3. **CTA behavior.** The `$("cta")` click handler currently `alert()`s.
   Replace with a Stripe Checkout redirect, a Calendly link, or a
   `fetch` to a contact form endpoint.

## Embed it on a landing page

Drop the file at e.g. `pricing.yoursite.com/calculator.html`, then on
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
- **Just a file**: open from `file://` works too, useful for client
  previews emailed as ZIPs.

## What's intentionally missing

- No real checkout — `alert()` placeholder on the CTA. Replace with
  the client's payment flow.
- No usage-based pricing math. If the buyer needs "per 1k API calls"
  or sliders, add the input + math in `renderSummary()`.
- No multi-currency. One currency at a time. For currency switching,
  add a `currency` field to state and route through `Intl.NumberFormat`.
- No tax/VAT. Most B2B SaaS shows pre-tax pricing on the landing page
  and bills tax at checkout — keep it that way unless the client says
  otherwise.
