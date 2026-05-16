# 4.1 — Project 1: A landing page from a screenshot or competitor URL

## Why this matters

Landing pages are Upwork's #1 small-budget category. Deliver one in 2-4 hours at $300-$600 and you have a business. This project teaches the most efficient workflow: input is a reference (a screenshot or a competitor URL), output is a clean, deployable landing page in your client's voice. You'll build the *repeatable process*, not just one page — so you can do this 5 times a month, not once.

## What you'll learn

- The "reference-driven" workflow that compresses landing page builds.
- How to extract structure from a competitor URL.
- How to make the page yours, not a clone.
- The deliverable package clients actually want.

## The lesson

### Why "from a screenshot or URL" is the right approach

When a client asks for a landing page, 95% of them already have one in mind. They've seen a competitor's site or a SaaS they admire. The fastest path to a happy client is to lift the *structure* of that reference (sections, hierarchy, flow) and replace the content with theirs. Not a clone — a structurally informed original.

This sounds shady. It's not. Every designer in the world does this. You're not stealing CSS or copy — you're learning the proven *information architecture* of the reference and giving your client the same bones with different skin.

### Reference implementation

A complete, validated landing page is at [`examples/landing-page-template/`](../examples/landing-page-template/). Single HTML file, ~230 lines, all accessibility/SEO hygiene passing, mobile-responsive, no JS, no build step. Open it in your browser to see what "delivery-quality" looks like before you brief Claude.

The README in that folder explains the choices (why CSS variables, why `clamp()` for type, why no JS, why a CSS gradient instead of an image). Worth a 10-minute read before you start building.

When you build for a client, the move is: **copy this template into the client project, then ask Claude to keep the structure but swap content, copy, and colors** based on the project's CLAUDE.md. Much faster than starting from a blank page, and the result is consistent.

### The workflow

**Step 1 — Get the reference.**

Either:
- A URL the client provided ("I like how stripe.com/pricing looks").
- A screenshot the client sent.
- A page you picked because it fits the client's niche.

**Step 2 — Use Playwright MCP to capture it.**

In Claude Code (with Playwright MCP from Lesson 3.4):

```
Open https://example.com using Playwright. Take a full-page screenshot and save it as reference.png. Then read the page DOM and produce a structural outline of it — list every major section in order, with what it contains (hero, social proof, features, pricing, CTA, footer, etc.).
```

You now have:
- `reference.png` — visual reference.
- A bullet outline of the structure.

**Step 3 — Brief the build.**

Create `CLAUDE.md` in the project folder with:

```markdown
# Landing page for [client name]

## What this is
A landing page for [client name], a [what they do]. Reference structure: see structure.md. Reference screenshot: reference.png.

## Style
- [colors / fonts / tone client wants]
- Mobile-first.
- Single index.html with inline CSS. No JS. No build tools.

## Content
- Hero headline: [...]
- Subhead: [...]
- 3 benefits: [...]
- Testimonial: [...]
- CTA: [...]
- Contact: [...]

## What to avoid
- AI-generic copy.
- Stock-photo vibes.
- Excessive whitespace below the fold.
```

You fill in the client's specifics. The reference's structure becomes the skeleton.

**Step 4 — Generate the page.**

```
Read CLAUDE.md and structure.md. Look at reference.png for visual cues — colors, type weight, density. Build index.html in our style and with our content, mapping our sections to the reference's information architecture. Use inline CSS. Keep it under 500 lines. Output the file only — no commentary.
```

You'll get a first draft in 30 seconds.

**Step 5 — Iterate.**

Open `index.html` in a browser. Use the Iterator pattern (Lesson 1.4):

- "Tighten the hero. Subhead is too long."
- "Add a bit more contrast to the CTA button — currently it blends in."
- "The benefits section feels flat. Give it more visual rhythm."

5-10 iterations and the page is at delivery quality.

**Step 6 — QA with Playwright.**

```
Open index.html in Playwright at viewport 375x800 (mobile) and 1440x900 (desktop). Take screenshots of both. Tell me 3 issues you see at each viewport. Then propose fixes.
```

Fix the issues Claude finds. This is your pre-delivery polish.

**Step 7 — Deploy.**

```
vercel
```

(or whatever host the client wants — many want it on their existing domain, in which case you hand them the HTML file and instructions).

### The deliverable package

When you hand this off, you don't just send the file. You send:

1. **The live URL** (preview on Vercel).
2. **The source code** (zip or GitHub link).
3. **A 90-second Loom video** walking the client through the page (we cover Looms in Module 7.5).
4. **A short README** explaining how to make text edits even if they're not technical.

Total time: 2-4 hours for a small site, 4-8 hours for medium. Client pays $300-$800. That's $100-$150/hour without trying.

## The build step

Build a landing page for a fictional client. Pick:

- **Persona:** a local business near you that doesn't have a great site (a swim school, a coffee roaster, a yoga studio, a wedding photographer — anyone with bad web presence).
- **Reference:** find one excellent site in their niche (search "best swim school websites" or similar).

Then run the workflow above. Build the page. Iterate until it's better than the reference. Deploy to Vercel. You now have project #1.

If you have a real friend who runs a small business, offer to build them this site for free or trade. Real client > fictional one. Either way, you'll have a deliverable for your Upwork portfolio.

## Common traps

- **"My version looks too similar to the reference."** Push it harder. Different palette, different typeface, different photography vibe. The structure is shared; everything visible should be yours.
- **"Without JS, my landing page feels static."** It's fine. Most landing pages don't need JS. If you absolutely need a contact form, use a service like Formspree (single tag, no JS).
- **"Client wants WordPress."** Different workflow. We don't cover WordPress in this course because it's slower and more legacy. Refer the job out or use a Webflow / Framer / Vercel-deployed static site instead.
- **"The reference is huge and I built a 7000-line monstrosity."** Cut sections. Landing pages benefit from ruthless trim.

## Check yourself

1. Why is using a reference structure ethical, not lazy?
2. What's the MCP that captures the reference visually and structurally?
3. What's in the deliverable package besides the HTML file?

## Next lesson

→ [4.2 — Project 2: A scraper that emails a daily report](04-02-project-scraper-report.md)
