# Landing Page Template — Annotated Reference

A complete, single-file landing page demonstrating the patterns from Module 4.1. Built for a fictional swim school in Dubai but the structure works for any small-business service offering.

## What's in `index.html`

A single self-contained HTML file (~230 lines including CSS) with:

- **Hero** with one-line pitch + CTA button + reassurance microcopy ("Takes 60 seconds · No card needed").
- **Three benefits** with one-sentence descriptions.
- **Coach bio section** with a placeholder photo (initial in a colored circle — replace with a real photo for a real client).
- **Contact form** using Formspree (you swap in your form ID, or replace with a Vercel function endpoint).
- **Footer** with contact info.

## What to notice (and why these choices matter)

### 1. CSS custom properties at the top

```css
:root {
  --bg: #fefcf7;
  --ink: #1a2942;
  --accent: #2a7fc5;
  /* ... */
}
```

When the client says "make it pop more," you change three values, not 40. When they say "make it match our brand color," it's one variable. Saves an hour of revision time per project.

### 2. `clamp()` for responsive typography

```css
h1 { font-size: clamp(32px, 5.4vw, 52px); }
```

Mobile-first responsive type without media queries for every heading. Looks right at every viewport.

### 3. The CTA pattern

The button is bigger than the body text. The shadow is colored to match the button (subtle but pro). On hover, both the shadow grows and the button lifts. Reassurance microcopy underneath ("No card needed") removes friction.

### 4. The hero uses a soft gradient, not an image

Images need to be optimized, hosted, and licensed. A CSS gradient between two brand colors does the same job in 3 lines, weighs 0KB, and never breaks.

### 5. No JS

Zero JavaScript. Form submission goes to Formspree (or whatever endpoint). This means: instant load, zero build step, no dependencies to maintain, no compatibility issues, no Lighthouse JS penalty.

For 90% of small-business landing pages, this is the right architecture. JS is needed only when you actually need interactivity (sliders, dynamic content, etc.) — and those needs are usually invented by the freelancer, not the client.

### 6. The form uses semantic HTML

`<label for="...">` paired with `<input id="...">` — accessible by default. Required fields use the `required` attribute, not JS validation. Browser validation is good enough for a contact form; over-engineering it is a beginner trap.

### 7. Mobile is real

The `@media (max-width: 600px)` block doesn't just shrink fonts — it restructures the coach section to stack and center. Mobile-first thinking on layout, not just font size.

## How to use this in a client project

1. Copy this folder into the client project: `cp -r ~/upwork-claude-course/examples/landing-page-template ~/claude-projects/clients/2026-05-acme/`
2. Tell Claude: "Read CLAUDE.md and `examples/landing-page-template/index.html`. Use the structure of the template but replace all content, copy, and colors with what's in CLAUDE.md."
3. Claude generates a project-specific page based on the template.
4. Iterate per Module 4.1.

Using a verified template as the starting point is dramatically faster than "build me a landing page from scratch" — and avoids the "Claude generates 14 different CSS approaches in one file" problem.

## Validation

```
python3 -c "
import re
html = open('index.html').read()
assert '<!doctype html>' in html.lower(), 'missing doctype'
assert 'viewport' in html, 'missing viewport meta'
assert '<meta name=\"description\"' in html, 'missing meta description'
assert '<meta property=\"og:' in html, 'missing OG tags'
assert 'lang=' in html, 'missing lang attribute'
print('basic HTML hygiene checks pass')
"
```

The template passes basic accessibility/SEO hygiene by default — meta description, OG tags, viewport, semantic structure, form labels. Each of these matters more than aesthetics for a working landing page.

## What this template is NOT

- It's not a CMS. For "the client wants to edit copy themselves," use Framer, Webflow, or hand-roll a tiny CMS.
- It's not e-commerce. For products and checkout, default to Shopify or Stripe Payment Links rather than custom.
- It's not a portfolio site builder. For a multi-page personal site, see Module 2.8's approach.

Single-page landing site = this template. Anything else = different tool.
