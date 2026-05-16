# 4.6 — Packaging each project: README, demo video, before/after, price tag

## Why this matters

A built project isn't a portfolio project until it's *packaged* for someone else to evaluate. The five projects you built in this module are raw materials. This lesson turns each one into a presentable portfolio piece that closes Upwork clients. Same projects, 10x more leverage.

## What you'll learn

- The 5 elements of a great portfolio project page.
- A reusable README template.
- How to make a 60-90 second demo video without spending money.
- How to "package" a project even when it was built for fun.
- The portfolio site layout for someone with 5 projects.

## The lesson

### The 5 elements

Every portfolio project should have these, on a single page (or in a single PDF):

1. **The hook.** One sentence that names the value, not the tech. "Save a real estate agency 5 hours/week of competitor scanning" beats "Python scraper using BeautifulSoup."
2. **The before/after.** What was the problem? What does the solution do?
3. **A demo.** Video > GIF > screenshots > text. 60-90 seconds. Show the thing working.
4. **What I built.** A few sentences of *how* it works, in plain English. Tech stack at the bottom, not the top.
5. **A clear ask.** "Want one like this? Hire me on Upwork → [link]." Don't make people guess what to do next.

These five elements turn a GitHub repo into a sales page. The projects you built in Module 4 are already done — this lesson is about framing them so clients understand what they're looking at.

### Real example of all 5 elements together

Before the template, here's what a single project page looks like when all 5 elements are present. This is the chrome-extension-starter example (from `examples/chrome-extension-starter/`) reframed as a portfolio piece:

---

> # Canned Responses — Chrome Extension
>
> > Save 30+ minutes a day for support reps who type the same phrases all day.
>
> ## The problem
> Support reps, recruiters, and salespeople type the same opening phrases dozens of times per day. Existing solutions are either over-engineered SaaS (Magical, Briskine — $10/mo and a learning curve) or per-app shortcuts (Mac Text Replacement, doesn't work in browser-based tools). I wanted something free, browser-native, and 90-second to learn.
>
> ## What this does
> - Toolbar button in Chrome opens a popup with your saved phrases.
> - Click a phrase → it's inserted at your cursor in any text field.
> - Keyboard shortcut `Cmd+Shift+R` opens the picker without taking your hands off the keyboard.
> - Options page to add/edit/delete phrases.
> - Phrases persist locally — survive Chrome restarts.
>
> ## Demo
> [60-second Loom showing me using it in Gmail, Upwork, and Notion]
>
> ## How it works
> Manifest V3 extension. Service worker seeds default phrases on install. Popup queries `chrome.storage.local`, builds the list, and on click uses `chrome.scripting.executeScript` to inject text into the active tab's focused element. Options page is a separate HTML page that edits the same storage. About 250 lines total across 6 files.
>
> ## Tech stack
> - Manifest V3, vanilla JS (no frameworks, no build).
> - `chrome.storage.local` for persistence.
> - `chrome.scripting` API for cross-page text injection.
>
> ## What it took
> - Time: 2.5 hours from blank folder to working extension.
> - Lines of code: ~250 (across 6 files).
>
> ## See it live
> [GitHub: source](https://github.com/yourname/canned-responses) — load unpacked in Chrome.
>
> ## Want one?
> [Hire me on Upwork](your-upwork-url) — similar single-feature extensions are $300-$500 and ship in 2-3 days.

---

Every section earns its place: the hook is concrete, the problem is named in the client's vocabulary, the demo shows it working, the "how it works" gives a technical-curious client confidence without burying anyone, and the "want one" makes the next step obvious.

### The reusable README

Each project folder should have a `README.md` like this:

```markdown
# [Project name]

> [One-sentence hook — what value this delivers, who for]

## The problem
[2-3 sentences. What was broken or annoying before this existed.]

## What this does
[3-5 bullets. Plain English. What the user experiences.]

## Demo
[Embedded Loom video or GIF]

## How it works (briefly)
[3-5 sentences. What the architecture is. Mention key pieces of the stack: "Vercel function listens for Typeform webhooks, parses the payload, writes to Google Sheets via service account, pings Slack via incoming webhook."]

## Tech stack
- [List, with versions if relevant]

## What it took
- Time: [X hours]
- Lines of code: [Y]

## See it live
[Link to live URL if applicable]

## Want one?
[Hire me on Upwork](your-upwork-url) — typical similar projects are $X-$Y and ship in Z days.
```

This format works for landing pages, scrapers, integrations, extensions, chatbots — every project in Module 4.

### Making the 60-90 second demo video

Tool: **Loom** (free tier is fine). Or **CleanShot X** if you're on Mac. Or just QuickTime screen recording + your phone's voice memos app for voiceover if you want to avoid talking live.

Structure:

- **0:00-0:10** — "Hi, I'm [name]. This is [project], built for [audience]."
- **0:10-0:20** — Show the problem. "Before this, you'd have to manually [X]."
- **0:20-1:00** — Demo the solution. Click through the live thing. Talk through what's happening.
- **1:00-1:20** — Mention the tech stack briefly. "Vercel function, Sheets API, Slack webhook. About 60 lines of code."
- **1:20-1:30** — Call to action. "If this would help your business, I'm on Upwork — link in description."

Keep it tight. No long intros. No dead air. Re-record if it sucks — the third take is always better than the first. Five takes is normal for people who do this professionally.

### Packaging "personal" projects

If you built it for yourself (no real client), don't pretend otherwise — but reframe it as a case study:

> *Built this for myself to monitor when my favorite Hacker News stories climb the front page. Same pattern works for any RSS-style monitoring — competitor blogs, marketplace listings, search results. The architecture below is what I'd reuse for a paid version.*

Honest, useful, sells the *capability* even though the original use case was personal. Clients don't care if you had a paying customer yet — they care if you can solve their version of the problem.

### Where to host the portfolio

You're not choosing one platform — you're using all three, because clients look in different places depending on how they found you.

Three layers:

1. **Your own site** (the one from Lesson 2.8). One section per project, each linking to a project page. Best for clients who want to "see your work" off-Upwork.

2. **GitHub repos.** Each project has its own repo with the README. Great signal to technical clients. Pin your top 5 on your GitHub profile.

3. **Upwork portfolio section.** Upwork has a section for portfolio items. Upload screenshots + links + descriptions. Lower visibility than the above but it's where clients first browse.

Do all three. They reinforce each other.

### A sample portfolio site layout

For someone with 5 projects:

```
[name].com
├── /                 → Landing page (Lesson 2.8). Lists 5 projects in a grid.
├── /work/landing     → Landing page case study
├── /work/scraper     → Scraper case study
├── /work/relay       → Integration case study
├── /work/extension   → Chrome extension case study
├── /work/chatbot     → Chatbot case study
└── /hire             → Hire me page → routes to Upwork + email
```

Each /work/* page follows the README template.

You don't need separate routes initially. A single long page with all 5 projects in sections works too. Improve the layout once you've shipped a few real client projects.

### The "price tag" exercise

For each of your 5 projects, write down what you'd charge to rebuild it for a client, what range similar projects are getting on Upwork, and what you'd ship for less if a client pushed back on price.

This calibrates you. By Module 5, you should be able to quote any of these projects within 30 seconds of a client mentioning them.

## The build step

Take all 5 projects from Module 4. For each one:

1. Write the README using the template above.
2. Record a 60-90s demo video (Loom is fine; CleanShot if you have it).
3. Pick a price range.
4. Add a project card to your portfolio site.

Total time: 60-90 minutes per project = ~6-8 hours total. This is the day where you turn 5 builds into a real portfolio.

When done, your portfolio site has 5 cards, each linking to a real demo, with a clear "hire me" path. You're now ready for Module 5 (Upwork mechanics) — you have actual work to point to.

## Common traps

- **"My demo video has umms and stumbles."** Re-record. 5 takes is normal. Or write a 1-page script before pressing record. You'll get faster at this — most people who do Loom demos regularly can nail it in 2 takes after the first month.
- **"I don't want to share my Loom face."** You don't have to. Screen-only with voiceover is fine. Many freelancers prefer it.
- **"My projects are tiny — they don't deserve a case study."** Tiny is fine. The point is to show you can build cleanly and explain clearly. A 60-line scraper presented well outclasses a 6,000-line app presented badly.
- **"I don't have a project worth showing."** Then your build steps in Module 4 weren't real builds. Go back. The portfolio depends on them being real.

## Check yourself

1. What are the 5 elements of a portfolio project?
2. What's the structure of a 60-90 second demo video?
3. Where (across 3 platforms) should your portfolio live?

## Next lesson

→ Module 5 begins: [5.1 — Upwork mental model: it's a search engine, not a job board](05-01-upwork-mental-model.md)
