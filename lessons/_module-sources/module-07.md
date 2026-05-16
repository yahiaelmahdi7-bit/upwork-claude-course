# 7.1 — The first call: scoping a job before you ever quote a number

## Why this matters

A client says yes to your proposal. Now what? The next 30-60 minutes — the scoping call — determine whether this contract goes smoothly or becomes a nightmare. Most freelancers skip scoping or do it badly. The 30 minutes you spend here are the cheapest insurance you'll ever buy against revision hell, scope creep, and an unhappy review.

## What you'll learn

- Why a scoping call (or chat) is non-negotiable.
- The 7 questions you must answer before quoting.
- How to handle the "I want a quote right now" client.
- A reusable scoping template.
- When to walk away after the call.

## The lesson

### Why scope before quoting

When the client posts a $400 job for "a landing page," they have a picture in their head. So do you. They are almost never the same picture.

Without scoping, you quote based on your picture. You deliver. They reject. They wanted X; you built Y. Now you're in dispute territory, the contract is at risk, and the review is in jeopardy.

With scoping, you align pictures. You quote based on the *actual* job. You deliver what was agreed. The contract closes cleanly.

This is the single biggest controllable factor in client satisfaction.

### The 7 questions to answer

Before you quote on any non-trivial fixed-price job:

1. **What's the goal?** Not the deliverable — the goal. "A landing page" is a deliverable. "Get 2x more book-a-call submissions" is a goal. You need the goal to design the deliverable.

2. **What's the existing state?** Do they have a site? A brand? Content? Domain? Hosting? You're building for context.

3. **What's the scope-of-content?** Word count for copy. Number of sections. Number of pages. Pictures provided or generated? Whose copy?

4. **What's the timeline?** Real deadline or aspirational? What's blocking on what?

5. **Who decides?** One person or a committee? Who signs off? What's the review process?

6. **What's the budget?** Confirm in writing. Beyond the headline number — milestones, payment terms.

7. **What does "done" look like?** A specific, verifiable acceptance criterion. "Looks good" is not done. "Live at example.com, passes Lighthouse 90+, mobile-responsive, contact form working to client's email" is done.

If you can't answer all 7, you can't quote responsibly.

### How to get the answers

Three formats, in order of preference:

**1. A 20-30 minute video call.** Best signal. You see their tone, urgency, vibe. They feel served.

**2. A structured chat exchange.** Send all 7 questions in one message. They answer one block. Faster but lower-bandwidth.

**3. A pre-call questionnaire** (Google Form / Typeform). For repeat services where you know the questions don't change. Most efficient at volume.

For your first 10-20 jobs, do calls. You'll learn how clients talk, what they say, what they hide. After that, mix-and-match.

### Sample scoping-call script

When you book the call, send beforehand:

> Hey — looking forward to the call. To make it productive, here are 7 questions I'll be asking. If you want to think about them in advance, even better:
>
> 1. What's the goal of this project? (Not what to build, but what success looks like.)
> 2. What exists today? (Site, brand, content, hosting, domain.)
> 3. What's the scope? (Page count, sections, copy responsibility, images.)
> 4. What's the deadline?
> 5. Who decides? (Sign-off process.)
> 6. Budget — confirm the range.
> 7. What does "done" mean? (One concrete acceptance criterion.)

This alone sets a professional tone. Many clients send their answers in writing before the call, saving you both time.

### "Can you just give me a quote?"

Some clients are impatient. They want a number before any conversation. Common reasons:

- They're shopping (comparing 3-4 freelancers fast).
- They've been burned before and don't trust the process.
- They genuinely have a simple, well-defined ask.

Your response:

> I can give you a quote — but to give you a useful one, I need 5 quick answers. Will take you 3-5 minutes. Without them I'd be guessing.
>
> [list the most essential 5 of the 7]

If they refuse to answer even those: walk. They'll be a difficult client.

### When to walk after the call

The scoping call is also a vetting call. Red flags during it:

- They keep adding scope as you talk. "Also could you do X, and oh — what about Y?"
- They speak about previous freelancers with contempt. Almost guarantees they'll speak about you the same way later.
- They can't articulate the goal. After 10 minutes of "I just want it to feel modern," you don't have a goal.
- They negotiate the price down hard during the call. You haven't even started — and they're already extracting concessions.
- The vibe is off. Trust it. You've been on enough calls in your life to know.

When you walk, do it cleanly: "After hearing more about it, I don't think I'm the right fit for this one. I'd suggest [alternative if you have one]. Best of luck with it."

### After the call

Within 1 hour, send a written summary:

> Thanks for the call. Capturing what we discussed:
>
> - Goal: [restate]
> - Scope: [restate]
> - Timeline: [restate]
> - Acceptance: [restate]
> - Budget: $X fixed, half via Upwork escrow, half on delivery.
>
> If everything in there matches, I'll send the contract on Upwork. If anything's off, let me know.

This is your scope document. Once they confirm, you have alignment. Anything outside this scope later is a "change request" — billable separately or politely declined.

### Where Claude helps

After the call, use Claude to:

```
Read this transcript / my notes from a client call. Produce:
1. A clean summary email I can send (4-7 bullets).
2. A list of any ambiguities or follow-up questions I should resolve before quoting.
3. An hour estimate for the full scope.

Notes:
[paste]
```

Use the Estimator pattern from [1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md).

## The build step

Imagine a client just accepted your proposal for the landing page from [4.1 — Build your first landing page](04-01-landing-page-build.md). Before quoting:

1. Draft the 7-question pre-call message.
2. Draft a sample 30-minute call script (your opening, your questions, your closing).
3. Draft the post-call summary template.

Save these as `~/.claude/skills/scope.md` if you want — though this is one of those skills you'll iterate on heavily, so a draft is fine.

The first real call you do, follow the script. Note where it broke down. Refine.

## Common traps

- **"Calls feel intimidating, I'll just do chat."** Calls convert better. Get over it. The first 3 are awkward; the 4th feels normal.
- **"I'll quote first to lock them in, then scope."** No. You'll quote wrong and lose money or fail the contract.
- **"They're a small client, no need to scope."** Small client + bad scoping = same disputes as big client + bad scoping. Always scope.
- **"They want everything I said + more for the same price."** Scope creep. Politely decline or charge separately. Refer back to the post-call summary.

## Check yourself

1. What are the 7 questions to answer before quoting?
2. What's the response to "Can you just give me a quote?"
3. What's the format of the post-call written summary?

**See it in action**: A complete client engagement — scout flag → proposal → scoping call → SOW → build → delivery → retainer pitch — is walked through end-to-end in [`research/worked-example-client-engagement.md`](../research/worked-example-client-engagement.md). Read it before your first real contract.

## Next lesson

→ [7.2 — Writing the SOW and getting it signed in DMs](07-02-sow.md)
# 7.2 — Writing the SOW and getting it signed in DMs

## Why this matters

A Statement of Work (SOW) is a short, written agreement of what you're building and for how much. On Upwork, the SOW often lives inside the contract description — not a separate signed document. But the *content* of a clear SOW is what protects you in disputes, sets client expectations, and makes the project run cleanly. This lesson teaches what goes in it.

## What you'll learn

- The 6 sections of a tight SOW.
- How to translate the scoping call (Lesson 7.1) into a SOW.
- The change-request clause that saves you from scope creep.
- Where the SOW lives on Upwork specifically.
- A reusable SOW template.

## The lesson

### The 6 sections of a SOW

1. **Project overview** — 2-3 sentences. What this is, for whom, why.
2. **Deliverables** — bullet list. What you're shipping. Specific.
3. **Timeline** — milestones with dates. Not just "2 weeks total."
4. **Acceptance criteria** — how we'll know it's done. Verifiable.
5. **Pricing & payment** — total, milestone splits, payment terms.
6. **Change requests** — what happens if scope changes mid-project.

Keep it under 400 words. Long SOWs feel like contracts and scare clients. Short SOWs feel like agreements and ship.

### A reusable template

Here's the shape. Copy-paste this for every contract:

```markdown
# Statement of Work: [Project name]

**Client:** [name]
**Freelancer:** [you]
**Date:** [date]

## Project overview
[2-3 sentences describing the goal and the deliverable.]

## Deliverables
1. [Specific deliverable 1]
2. [Specific deliverable 2]
3. [Specific deliverable 3]
4. [Specific deliverable 4]

Out of scope (for clarity):
- [Things explicitly NOT included]

## Timeline
- Day 0: contract signed, kickoff.
- Day [X]: first review (showing [Y]).
- Day [X+N]: revision round (if needed).
- Day [Z]: final delivery.

## Acceptance criteria
The project is "done" when:
- [Concrete criterion 1]
- [Concrete criterion 2]
- [Concrete criterion 3]

## Pricing
Total: $[X] fixed.
- 50% on contract acceptance.
- 50% on final delivery and acceptance.
- All payments via Upwork escrow.

## Change requests
Scope changes after this SOW is signed require a written addendum and adjusted pricing. Up to 2 small revisions (≤30 min each) within scope are included free.

## Communication
- Daily one-line update from me (even if "nothing new today, still on track").
- Async via Upwork messages. Calls scheduled as needed.
- Response time during weekdays UTC+4: under 2 hours.
```

### A complete worked SOW (with real numbers)

Here's the template filled out for the Bloom Skincare project from `research/worked-example-client-engagement.md`. Every section is real — no "[TBD]" placeholders.

---

> # Statement of Work: Shopify → Klaviyo migration
>
> **Client:** Bloom Skincare (Lina, Founder)
> **Freelancer:** Sam
> **Date:** 2026-05-19
>
> ## Project overview
> Replace Bloom Skincare's Shopify → Zapier → Klaviyo automation with a hosted Node webhook on Vercel. The Zapier setup has broken twice in the last month; this migration removes Zapier from the path entirely and preserves the existing custom cart-abandon-after-discount-code event that the previous freelancer never finished.
>
> ## Deliverables
> 1. Vercel-hosted webhook receiving Shopify order/cart events.
> 2. Direct integration with the Klaviyo Track API — no Zapier.
> 3. Re-implementation of the cart-abandon-after-discount-code custom event, verified across 5 test cases.
> 4. README.md in the source repo documenting how to update the webhook and rotate Klaviyo/Shopify credentials.
> 5. 90-second Loom walkthrough delivered on completion.
>
> **Out of scope** (for clarity):
> - Redesign of any Klaviyo email templates.
> - Creation of new email flows beyond the existing 3 (welcome, abandoned-cart, post-purchase).
> - Copy or creative changes.
> - Multi-language support.
> - Migration of historical event data — only forward events from cutover onwards.
>
> ## Timeline
> - **Day 0** (2026-05-19, today): SOW approved, contract signed, kickoff.
> - **Day 2** (2026-05-21): First preview — webhook live in staging, events firing into a Klaviyo test list. Client reviews.
> - **Day 3** (2026-05-22): Revision round if needed; client signs off on staging behavior.
> - **Day 4** (2026-05-23): Cutover to production. Old Zapier flow disabled by 12:00 UTC+4. Loom delivered. Final acceptance.
>
> ## Acceptance criteria
> The project is "done" when ALL of these are verifiable:
> 1. All 3 Klaviyo lists (welcome, abandoned-cart, post-purchase) have received events for at least 24 consecutive hours with zero missed firings.
> 2. Custom cart-abandon-after-discount-code event has been verified to fire correctly across 5 specific test scenarios (documented in the test file).
> 3. README is committed to the repo and covers: credential rotation, log access, troubleshooting steps.
> 4. Loom walkthrough has been delivered and viewed by the client.
>
> ## Pricing
> - **Total: $600 USD fixed.**
> - Milestone 1 (on contract acceptance): $300 funded to Upwork escrow today.
> - Milestone 2 (on delivery and acceptance per criteria above): $300, released on Day 4.
> - All payments via Upwork escrow. No off-platform invoicing during this contract.
>
> ## Change requests
> Scope changes after this SOW is signed require a written addendum (Upwork message thread is fine) and adjusted pricing before any new work begins. Up to 2 small revisions (≤ 30 minutes each) within the original scope are included free.
>
> ## Communication
> - Daily one-line update from me regardless of progress, via Upwork message.
> - Response time during 9am-6pm UTC+4 (Dubai): under 2 hours.
> - All sales/scope discussions stay on Upwork until contract is closed.
>
> ---
>
> Reply "looks good" on Upwork and I'll send the milestone contract. Any edits, let me know and I'll revise.

---

Notice what the SOW *deliberately* includes that beginners skip:

- **Specific dates, not "Day 1 / Day 2"** — dates make the timeline real.
- **An "Out of scope" list at the same prominence as the in-scope list** — this is the section that protects you from scope creep mid-project.
- **Acceptance criteria that are verifiable** — "24 consecutive hours with zero missed firings" is testable; "works well" is not.
- **The change-request clause as a numbered section, not a footnote.**

For your first 5 contracts, write SOWs that long and that specific. After 5, they get faster — but never less specific.

### Where the SOW lives on Upwork

Upwork's contract page has fields for:

- **Job title.**
- **Description.** This is where you paste the SOW.
- **Milestones / payment schedule.**

When you send a contract proposal, you fill these in. The client accepts. The SOW is now part of the record. If a dispute happens later, Upwork sees what was agreed.

**Important:** the description field is where the SOW lives. Don't leave it empty or use the original job post. Replace it with your SOW.

### Translating the scoping call into a SOW

After the scoping call (Lesson 7.1), you have notes. Run them through Claude:

```
Convert these scoping-call notes into a tight SOW (≤ 400 words) using the template I've saved at ~/templates/sow.md.

Notes:
[paste]
```

Claude produces a draft SOW. Edit. Send to client for sign-off.

You can also create a `/sow` skill:

```markdown
---
name: sow
description: Generate a Statement of Work from scoping-call notes. Output follows my SOW template — overview, deliverables, timeline, acceptance, pricing, change-request clause.
---

# SOW

Input: scoping-call notes from the user.

Output: a Statement of Work using my standard template. Sections:
1. Project overview (2-3 sentences).
2. Deliverables (bullet list, specific).
3. Timeline (milestones with dates).
4. Acceptance criteria (verifiable, 3-5 items).
5. Pricing (fixed + milestones + Upwork escrow).
6. Change requests (≤2 small revisions included; further scope changes billed separately).

Length: ≤ 400 words. Skip empty sections. Use real numbers from the notes — don't invent any.

[paste 1-2 sample SOWs here for reference]
```

### The change-request clause is the most important section

Scope creep kills more contracts than missed deadlines. The change-request clause sets the expectation up front:

> Scope changes after this SOW is signed require a written addendum and adjusted pricing. Up to 2 small revisions (≤30 min each) within scope are included free.

When a client asks for something out of scope mid-project, you point at this clause:

> "Happy to add that — quick note that since it's outside our original scope, it'd be a $150 add-on. Want me to send a change request via Upwork?"

In practice, most clients say "yes, send it" or "actually never mind." Either is fine.

### The "we already agreed by chat" trap

Some clients want to skip a formal SOW. "We agreed by chat, just deliver."

Don't. Paste the SOW into the contract description anyway. If you're already in an active contract without one, send a "putting our agreement in writing" message:

> Quick housekeeping — adding a written summary of what we agreed so we're aligned for the next steps:
> [SOW]

Most clients appreciate it. The 10% who push back are exactly the ones you need this for.

### Milestones on Upwork

Upwork lets you split fixed-price contracts into milestones. Each milestone is funded to escrow separately and released when you mark it complete — so you get paid as you ship, not all at the end.

Defaults that work:

- **50/50 split** — for projects under 1 week. Half up front, half on delivery.
- **30/40/30 split** — for 1-3 week projects with a clear review point in the middle.
- **4+ milestones** — diminishing returns. Three is usually enough unless the client has a specific reason to split further.

Match the milestones to the timeline in the SOW. If your SOW has three review points, use three milestones.

## The build step

Take the imaginary landing-page project from Lessons 4.1 and 7.1. Write a full SOW using the template. Be specific about deliverables and acceptance.

Then create `~/.claude/skills/sow.md` with the body from above. Test it by feeding it your scoping-call notes (real or imagined). Iterate until the output is clean enough you'd send it without edits.

## Common traps

- **"My SOW is so long the client won't read it."** Trim. Under 400 words. Cut the legal-sounding fluff.
- **"The client says 'just trust me, no SOW needed.'"** That client is exactly why the SOW exists. Send it anyway, framed as "for both our protection."
- **"I forgot to include something and the client demanded it free."** Send a change request. Hold the line politely. If they refuse to pay extra, you're not obligated to build it.
- **"Upwork's contract dispute went against me."** Most losses happen because the freelancer didn't have a clear SOW in the contract description. Don't be that freelancer.

## Check yourself

1. What are the 6 sections of a tight SOW?
2. Where does the SOW live on Upwork specifically?
3. What's the wording of a good change-request clause?

## Next lesson

→ [7.3 — Building fast with Claude Code without setting your hair on fire](07-03-building-fast-safely.md)
# 7.3 — Building fast with Claude Code without setting your hair on fire

## Why this matters

Speed is your edge on Upwork. But careless speed produces buggy deliverables and angry clients. This lesson teaches the rhythm of moving fast *and* safely — using everything from Modules 1-3 in the right combination during a real client build. The work itself isn't hard; it's the pacing and the checkpoints that separate "done in 3 hours" from "broken in 3 hours".

## What you'll learn

- The 5-phase build rhythm for a typical client job.
- When to use each mode (Ask / Accept Edits / yolo / Plan).
- Git habits that let you sprint without fear.
- The "10-minute checkpoint" rule.
- When to slow down.

## The lesson

### The 5-phase rhythm

A typical 2-8 hour client build has these phases. You'll use this structure whether you're building a landing page, a scraper, or a simple integration.

**Phase 1 — Brief (5-10 min).** Set up the project folder, write CLAUDE.md from the SOW, scaffold the basic structure. Mode: Ask. You're setting up guardrails before the sprint.

**Phase 2 — Generate (20-60 min).** Have Claude produce a first-pass implementation. Mode: Accept Edits. This is where most of the code gets written, and you're mostly watching.

**Phase 3 — Iterate (30-90 min).** Refine with the Iterator pattern ([1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md)). Mode: Accept Edits. Still fast, still letting Claude do the work, but you're steering.

**Phase 4 — Polish (15-30 min).** QA pass. Critique pattern. Mode: Ask — you want to read every change now. This phase catches the bugs that lose you 5-star reviews.

**Phase 5 — Deliver (15-30 min).** Loom walkthrough, README, hand-off message. Mode: Ask. The packaging that makes a $300 job feel like $800 of value.

Total: 1.5-4 hours for most landing pages, scrapers, and integrations. Some bigger projects span 2-3 sessions.

### Phase 1 — Brief

```
mkdir -p ~/claude-projects/clients/2026-05-acme-landing
cd ~/claude-projects/clients/2026-05-acme-landing
git init
```

Create CLAUDE.md by pasting the SOW + your conventions. Set permission mode to **Ask** while you set things up — you're defining the boundaries before the fast part starts. Then commit:

```
git add .
git commit -m "scaffold"
```

That first commit takes 30 seconds and gives you a clean rollback point if the next phase goes sideways.

### Phase 2 — Generate

Switch to **Accept Edits** mode (`Shift+Tab`). Now you're ready for speed. Give Claude the first big task:

```
Read CLAUDE.md. Build the landing page per the SOW. One index.html with inline CSS. No JS. Deliver to v0 standard — we'll iterate after.
```

Claude scaffolds files. You watch. When done, commit:

```
git add . && git commit -m "v0"
```

This commit is your safety net. If Phase 3 goes sideways, you have a clean v0 to roll back to. Most people skip this and regret it 40 minutes later.

### Phase 3 — Iterate

Still **Accept Edits** mode. Iterator pattern ([1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md)) — short, specific feedback:

- "Tighten the hero — too long, too generic."
- "Bigger contrast on the CTA button."
- "Make the testimonial section less dense."

After every 3-5 changes, commit:

```
git add . && git commit -m "v1 — tighter hero, contrast"
```

This is the **10-minute checkpoint rule**: every ~10 minutes of work, commit. If something breaks, you lose 10 minutes max. Most people who say "Claude broke my project" skipped this step.

### Phase 4 — Polish

Switch back to **Ask** mode. Now you want eyes on every change. This phase is the difference between "it works" and "it looks professional".

Critique pattern:

```
Review index.html as if you were a senior designer doing QA. Find 5 things that would bother a paying client. Rank by impact.
```

Fix the top 3-4. Commit after each.

QA pass ([7.4 — QA checklist](07-04-qa-checklist.md)):

```
Open index.html in Playwright at 375x800 and 1440x900. Take screenshots. Report 3 issues at each viewport. Then fix.
```

Final commit:

```
git add . && git commit -m "v2 — polish pass"
```

### Phase 5 — Deliver

Loom script via `/loom-script` ([6.6 — Proposal generator skill](06-06-proposal-generator-skill.md)). Record the Loom. Write the README. Hand-off message in Upwork.

Final commit + tag:

```
git tag v1.0-delivered
```

### When to use yolo mode

Almost never on client work. The exception: a throwaway feature you'd rebuild if it went wrong, or inside a Ralph loop ([3.5 — Ralph pattern](03-05-ralph-pattern.md)) for a well-defined scope where you've already mapped the blast radius.

For 95% of client work, **Accept Edits** is the right balance of speed and safety. yolo feels faster until something breaks and you spend 30 minutes figuring out what changed.

### Git habits that let you sprint

**Commit before every major task.** Cheap insurance. **Use `git diff` between phases** to see exactly what changed and catch surprises before they compound. **Branch when experimenting** — `git checkout -b experiment-X` lets you try something risky, and `git checkout main` returns you to safety if it doesn't work. **Tag deliveries** with `git tag v1.0-delivered` after each handoff so you can navigate back easily when the client comes back three months later asking for changes.

### The "10-minute checkpoint" rule

Set a 10-minute timer (or just be aware of time). At each tick, commit your in-progress work, glance at what's been built, and decide: continue, redirect, or roll back?

This prevents the "I've been working for 90 minutes and now nothing works" disaster. The maximum damage zone is 10 minutes. You'll skip it at first because it feels like overhead. It's not — it's the habit that lets you sprint without fear.

### Signs to slow down

Move fast by default. Slow down when **you're tired** — speed without judgment produces mistakes, and you'll spend more time fixing them than you saved. Slow down when **the scope changed mid-build**; don't sprint into new territory without pausing to replan first. Slow down when **you're past the original time estimate by 50%** — something's wrong, and plowing forward won't fix it. Slow down when **you catch yourself ignoring small errors**; "it probably doesn't matter" is the cry of someone about to ship a bug. Slow down when **client feedback is contradictory** — don't pile changes on changes; re-align with the client first.

### When the build hits a wall

Sometimes Claude generates code that doesn't work and you can't figure out why. The fast path: **re-state the problem clearly** (often the issue is in your prompt, not Claude's output), **roll back to the last known good commit** (`git reset --hard HEAD~1`), and **try a different approach** — different phrasing, different library, different structure. If you're stuck for 30+ minutes, ask Claude "what's the most likely thing going wrong" using the Critique pattern. Thrashing for an hour is expensive; rolling back and trying again takes 10 minutes.

### Don't deliver tired

A surprising number of bad reviews come from a client opening the delivery, finding an obvious bug, and being livid. You missed it because you delivered at 2am after a 6-hour sprint.

Default: never ship in the last hour of a long work day. Sleep on it. Ship in the morning after a fresh QA pass. The extra 8 hours costs you nothing and saves you from refund requests.

## The build step

This is mostly a mindset lesson. The build step: take one of your portfolio projects from Module 4 (or a real client job) and rebuild it following the 5-phase rhythm exactly. Time each phase. Note where you wanted to skip a step — you will want to skip the checkpoints, the commits, the polish phase. Resist.

After you've done this once deliberately, the rhythm becomes default. You'll stop thinking about it and just do it.

## Common traps

- **"I'll skip the commit because it's a small change."** Then small changes compound into unreviewable diffs. Commit anyway.
- **"I'll skip Phase 4 because I'm in a rush."** Phase 4 is the most important phase. Skip Phase 3 before you skip Phase 4.
- **"I'll deliver without a Loom because it's a small project."** A Loom is your differentiator. 60 seconds of you walking the client through what you built converts a 4-star review into a 5-star one.
- **"yolo mode would make me faster."** Until something breaks. Stay in Accept Edits.

## Check yourself

1. What are the 5 phases of a typical build?
2. What's the "10-minute checkpoint rule"?
3. When is yolo mode appropriate for client work?

## Next lesson

→ [7.4 — QA before delivery: the 10-minute checklist](07-04-qa-checklist.md)
# 7.4 — QA before delivery: the 10-minute checklist

## Why this matters

A 10-minute QA pass before delivery prevents most of the "this is broken" emails that destroy reviews. Most freelancers skip this step. Doing it consistently is what separates 4-star and 5-star averages.

## What you'll learn

- The universal 10-minute pre-delivery checklist.
- Specific add-ons for each project type (landing pages, scrapers, extensions, chatbots).
- How to automate parts of the checklist with Claude + Playwright.
- The "fresh-eyes test" — and why it matters.

## The lesson

### The universal 10-minute checklist

Regardless of what you built:

1. **Does it run from scratch?** Clean folder, follow the README, does it work?
2. **Does it match the SOW?** Open the SOW. Tick off each deliverable.
3. **Spelling and grammar.** Run through any copy.
4. **Console errors.** Open browser DevTools. Any red?
5. **Mobile viewport.** Does it work at 375px wide?
6. **Edge cases.** Empty inputs. Long names. Special characters. Slow connections.
7. **Secrets check.** No API keys in code or repo. `.env` in `.gitignore`.
8. **Personal info check.** No "test@yae.com" or your personal data left in.
9. **README is accurate.** Does it describe what you actually built?
10. **One thing you'd add if you had more time** — note it for the delivery message ("future improvement").

You don't need to be obsessive. Speed through. 10 minutes max.

### Automating with Claude

Make a `/qa` skill. Create `~/.claude/skills/qa.md`:

```markdown
---
name: qa
description: Run the pre-delivery QA checklist against the current project. Outputs a structured report.
---

# QA

Run a 10-minute pre-delivery QA pass. Open relevant files, use Playwright when available, and produce a report covering:

1. Project runs from scratch (yes/no/uncertain — describe the test).
2. Match against SOW (read CLAUDE.md or SOW.md if present; tick each deliverable).
3. Spelling/grammar — list any issues found in user-visible text.
4. Console errors when running locally — paste any errors.
5. Mobile viewport (375px wide) — describe visual issues.
6. Edge cases tested — list which ones and the results.
7. Secrets check — confirm no keys or `.env` content leaks.
8. Personal info check — confirm no leftover test data.
9. README accurate — does it match the actual project? Note discrepancies.
10. One future-improvement note — what would I do with another hour?

Output as a Markdown report with checkboxes. Be honest. Don't say "all good" if you didn't actually check.
```

Run before delivery:

```
/qa
```

Claude produces a checklist. You read it. Fix the failures.

### Specific add-ons by project type

**Landing pages:**

- Lighthouse score: open Chrome DevTools → Lighthouse → Run. Aim for 90+.
- Image weights: any image over 500KB?
- Contact form actually delivers (not just clicks).
- All CTAs go somewhere (no `href="#"`).
- Open Graph tags for social sharing.

**Scrapers / scheduled scripts:**

- Runs end-to-end on actual production input.
- Handles empty input.
- Handles malformed input.
- Logs go somewhere readable.
- Doesn't crash on first error — retries appropriately.
- Cron entry actually fires (run it manually once).

**Chrome extensions:**

- Works in a fresh browser profile.
- Permissions in manifest are minimal.
- No console errors on background or content scripts.
- Icons load (16x16, 48x48, 128x128).
- Works on the 3-5 sites the client cares about most.

**AI chatbots / RAG:**

- Asks 5 representative questions from the client's intended use case.
- Says "I don't know" when the answer isn't in the index.
- Doesn't hallucinate.
- Cites sources (if that's part of scope).
- Embed widget loads on the client's actual site (test the staging build).

**Integrations / webhooks:**

- End-to-end test with real payloads.
- Failure modes: what happens if the destination is down?
- Logging visible to client (or you).
- Test the "100 fast events in a row" scenario.

### A worked QA report (what `/qa` actually produces)

Here's what running `/qa` against a real client project (Sam's Bloom Skincare migration from the worked example) outputs. Read it once so you know what to expect — and what a "passing" report looks like vs. one that flags real issues.

```
## QA Report — Bloom Klaviyo Migration
### Generated: 2026-05-22, end of Day 3

1. **Project runs from scratch**
   ✅ Cloned fresh from GitHub, `npm install`, `vercel dev` — webhook responds 200 on /health.
   Test: sent a sample Shopify order via curl with valid HMAC signature → received in Klaviyo test list within 2 seconds.

2. **Match against SOW**
   ✅ Deliverable 1: Vercel-hosted webhook — live at https://bloom-klaviyo.vercel.app
   ✅ Deliverable 2: Direct Klaviyo Track API — no Zapier in path.
   ✅ Deliverable 3: Custom event re-implementation — verified 5/5 scenarios in tests/custom-event.test.js.
   ⚠️ Deliverable 4: README.md exists but is missing the "rotating Shopify webhook secret" steps. ACTIONABLE.
   ⚠️ Deliverable 5: Loom not yet recorded. Scheduled for tomorrow.

3. **Spelling/grammar**
   ✅ No user-facing text in this project (it's a webhook); only log strings and one error response, both clean.

4. **Console errors when running locally**
   ✅ `vercel dev` logs show 0 errors across 20 test events.
   ⚠️ One warning: "Klaviyo rate limit approaching" fired once during burst testing. Expected behavior, retry logic handles it — but log message could be clearer. NICE-TO-HAVE.

5. **Mobile viewport (375px)**
   ✅ N/A — this project has no UI.

6. **Edge cases tested**
   ✅ Empty cart payload: returns 400 with clear error message.
   ✅ Malformed JSON: returns 400, logs the bad payload for debugging.
   ✅ Klaviyo API 429 (rate limit): retries with backoff, completes within 3 attempts.
   ✅ Klaviyo API 500: retries 3x, then logs failure and returns 500 to Shopify (Shopify will retry).
   ⚠️ Klaviyo API key invalid: currently retries 3 times before failing. Should fail immediately on 401. ACTIONABLE.

7. **Secrets check**
   ✅ `grep -ri "klav-" .` → no matches outside .env (which is .gitignored).
   ✅ `grep -ri "shopify_" .` → no matches outside .env.
   ✅ No Vercel env vars leaked into source files.

8. **Personal info check**
   ✅ No test emails or names of the freelancer left in code.
   ⚠️ README example uses "test@example.com" — could be customized to client domain. COSMETIC.

9. **README accurate**
   ⚠️ See item 2 — missing credential rotation section. Also: README says "supports 3 Klaviyo lists" but technically the code supports any number; only the documented 3 are configured. Should clarify. ACTIONABLE.

10. **Future-improvement note**
    With another hour: would add a Slack notification on webhook failures, plus a basic dashboard endpoint showing event count over the last 24h.

### Summary
- ✅ 6 pass
- ⚠️ 4 items flagged: 3 actionable (~30 min total), 1 cosmetic.
- 🚫 0 hard blockers.

Recommended: fix the 3 actionable items before delivery. Total: ~30 min.
```

Notice the structure. Each item has ✅ / ⚠️ / 🚫. Each ⚠️ has a severity tag (ACTIONABLE / COSMETIC / NICE-TO-HAVE) so you know what's worth fixing before delivery vs. what can ship.

Most QA reports will look like this — a few real issues, mostly fine. The point of `/qa` is to catch the **few real issues**, not produce a clean checklist. If `/qa` ever returns "everything ✅" on a non-trivial project, distrust it — push back with "find 3 issues you missed."

### The "fresh-eyes test"

Sometimes the best QA is **closing the project and opening it tomorrow.** Things you missed at 11pm jump out at 7am.

For client work, build a buffer into your timeline so you can sleep before delivery. Even one night. Massive return on quality.

If the timeline doesn't allow, find a willing eye (a friend, a peer, your partner). 60 seconds of "what's the first thing you notice?" catches a surprising amount.

### "What if the SOW says something Claude didn't build?"

This is the most common QA failure. Don't ship anyway and hope.

Options:

1. **Build the missing piece** if the time exists.
2. **Tell the client** before the deadline: "Realized we missed [X] from the SOW. Two options: deliver tomorrow with it included, or deliver today without and add it in a small follow-up." Most clients pick the delayed-but-complete option.

What you don't do: deliver, hope they don't notice, then deal with their disappointment.

### The "secret leak" check

Run this from your project folder before any commit / delivery:

```
grep -r "sk-ant-" .
grep -r "sk-proj-" .
grep -r "AKIA" .
grep -ri "password" . | grep -v ".gitignore"
```

Any hits? Investigate. Remove. Rotate the leaked secret with the provider.

Most secret leaks happen during the move from local dev to delivery — you forgot to scrub a `.env` file you used for testing. The check above is mechanical and takes 30 seconds.

### Don't skip QA on small projects

Counter-intuitive: small projects are where you skip QA most often, *and* where small bugs hit the client immediately because there's less surface area. A 1-bug 5-file project might have a 100% bug-encounter rate. QA both ways.

## The build step

Take one of your portfolio projects. Run the 10-minute checklist on it. Fix what fails. Run again. Commit the improvements.

Then create the `/qa` skill from above. Save to `~/.claude/skills/qa.md`. Test it on a different project.

By the end of this lesson, you have a one-command QA pass for every future delivery.

## Common traps

- **"I'm sure it's fine, no need to QA."** Famous last words. 10 minutes of QA is the cheapest insurance you'll ever buy.
- **"QA found nothing, so I wasted 10 minutes."** No — you confirmed quality. That's the win, not the bugs found.
- **"I'll QA next time, just need to ship this one."** Habit forms one ship at a time. Skip once and you'll skip forever.
- **"My QA report says 'all good' even when there are issues."** Tighten the skill: tell it to be ruthless and never default to "all good."

## Check yourself

1. What are 3 items on the universal 10-minute checklist?
2. Why is the "fresh-eyes test" so effective?
3. What command checks for leaked API keys in your project?

## Next lesson

→ [7.5 — Loom walkthroughs that turn delivery into upsell](07-05-loom-walkthroughs.md)
# 7.5 — Loom walkthroughs that turn delivery into upsell

## Why this matters

A Loom video sent with delivery is the single highest-ROI thing you can do as a freelancer. It takes 5 minutes to record, costs nothing, and converts a "thanks, looks good" review into a "this person is amazing, here's another project" message. Almost no one on Upwork does it. That's the gap you exploit.

## What you'll learn

- The 5-part structure of a delivery Loom.
- The technical setup (free tools, no expensive gear).
- How to record one in under 5 minutes.
- The "upsell-by-accident" technique.
- When NOT to send a Loom.

## The lesson

### Why Looms convert

When a client opens your delivery in writing — "Here's the link, README inside, ping me with questions" — they have to do the work of evaluating it. Open the link. Read the README. Test it. Decide if it's good. That's effort. They might do it later. They might miss what's good. They might find an issue and assume it's a bug instead of by design.

When you send a Loom, you walk them through it. You point out what to look at. You show the working result. You demonstrate edge cases. You explain trade-offs in your voice. They are *along for the ride*. They feel served.

It's the difference between handing someone a package and meeting them at the door with it.

### The 5-part structure

A great delivery Loom is 60-120 seconds. Structure:

**Part 1 (0-10s) — Frame it.**

"Hey [client name], wrapping up the [project]. Quick walkthrough so you can hit the ground running."

Calm tone. Don't apologize. Don't oversell.

**Part 2 (10-30s) — Show the result first.**

Open the live URL / run the script / load the extension. Let them see it work before they hear how it works.

**Part 3 (30-70s) — Walk through the value.**

What does the client care about? Show that. Not the code. Not the architecture. The outcome.

For a landing page: "Here's the hero — straight to the CTA. Scroll down: three benefits. Contact form, sends to your email at hello@acme.com. Mobile..." [shift to phone view] "...everything stacks cleanly."

**Part 4 (70-90s) — Cover the gotchas.**

What might trip them up? Address it before they hit it.

"One thing to know — if you edit the headline, it's in `index.html` line 24. I dropped a comment so it's easy to find. If anything ever breaks, send me a message on Upwork and I'll fix within 24 hours."

**Part 5 (90-120s) — Close with a soft ask.**

"That's it. If everything checks out, just confirm the milestone in Upwork. And if you'd be up for a quick review of the work, would mean a lot. Thanks for the project."

Done. Stop recording.

### Technical setup

**Tool:** Loom (free tier). loom.com.

Or alternatives:

- **CleanShot X** (Mac, paid, $30 once) — beautiful videos, no watermark, easy trimming.
- **QuickTime** (Mac, free) — screen recording, can edit basic trims in Finder.
- **OBS Studio** (free, cross-platform) — overkill for this but rock-solid.

**Webcam:** Optional. Many freelancers do screen-only with voiceover. If you do face-cam: small bubble bottom-right, not full-screen.

**Microphone:** Whatever you have. AirPods or built-in laptop mic is fine. Don't waste money on a fancy mic for 90-second videos.

**Lighting (if face-cam):** Sit facing a window. That's the entire setup. No ring light needed.

### The 5-minute record

Don't script word-for-word. Use a `/loom-script` skill from Lesson 6.6 to generate **bullet points** of what to cover. Read them once. Press record.

If you stumble, don't stop — Loom lets you trim. Get to the end. Then trim 1-2 awkward moments at the start and end. 90% of Looms are usable in the first take if you don't aim for perfect.

If you really stumble: re-record. Total time for the second take is 2 minutes (you know what you're saying).

### A complete 90-second script (use as a starting frame)

Here's an actual Loom script for a delivered project — the Bloom Skincare Shopify→Klaviyo migration from `research/worked-example-client-engagement.md`. Read it out loud. Time yourself. You should land around 80-95 seconds.

> *[0:00, opening on the Vercel project dashboard]*
>
> "Hey Lina, Sam here. Wrapping up the Klaviyo migration — quick walkthrough so you can hit the ground running.
>
> *[clicks to the live deploy URL, then to Klaviyo events tab]*
>
> Here's what changed. Before: Shopify → Zapier → Klaviyo, breaks twice a month. Now: Shopify webhook hits this Vercel function directly, validates the signature, forwards to Klaviyo. No Zapier in the middle. I've been watching it for 48 hours — 437 events, zero misses.
>
> *[switches to Klaviyo, points at the custom event]*
>
> The thing your last freelancer never got working — the cart-abandon-after-discount-code event — is firing here. I tested it against the five scenarios we agreed on, you can see them in the README. All clean.
>
> *[back to the GitHub repo, opens README]*
>
> Two things to know. One: credentials are in Vercel's environment variables — when you rotate the Klaviyo key in six months, the README has the exact steps. Two: if anything ever stops, message me on Upwork and I'll be in there within 24 hours.
>
> If everything checks out, release the final milestone whenever you're ready. And if it was a good experience, a quick review on the contract page would mean a lot. Thanks for the project, Lina."
>
> *[stop recording]*

The structure breakdown:

- 0:00–0:10 — Frame (who, what).
- 0:10–0:30 — Show the result. *Result before code*. The Klaviyo events tab IS the result the client cares about.
- 0:30–1:05 — Walk through value. Names the specific failure mode the client wanted fixed (custom event), shows it works.
- 1:05–1:20 — Cover the gotcha. Where credentials live, how to reach you. *Pre-empts the panic message at 11pm in six months.*
- 1:20–1:35 — Soft ask. Release milestone + review.

You don't have to follow this script word-for-word. Generate yours with the `/loom-script` skill (Lesson 6.6), tweak in your voice, record. Aim for the same shape.

### Where to attach

In your delivery message on Upwork, paste the Loom share URL. Or download the MP4 and attach. Both work.

Don't make the client click 4 layers deep. The Loom should open in the message.

### The "upsell-by-accident" technique

In Part 4 (gotchas), mention an adjacent thing you noticed but didn't include:

> "While building this, noticed your old site doesn't have analytics set up. Wasn't in scope, but if you ever want to wire that up, takes me about an hour."

Or:

> "Saw your contact form on the old site has a typo in the success message. Want me to fix that as a freebie?"

Half of clients will say yes. The yes might be a freebie that costs you 10 min and earns you a stronger relationship. Or it might be a $200 follow-up.

Don't oversell. One mention. Casual. The Loom is about the delivery, not the pitch.

### When NOT to send a Loom

- **Very simple deliverables.** A 2-line copy edit doesn't need a Loom. Just deliver.
- **Repeat clients on rote work.** If you've been doing X for them weekly, they don't need a walkthrough each time.
- **The client has explicitly said "just send the files."** Respect that.

For most first-time deliverables on Upwork? Always Loom.

### A Loom checklist before sending

- [ ] Under 2 minutes? (Cut if not.)
- [ ] Showed the working result first?
- [ ] Walked through the value, not the code?
- [ ] Mentioned at least one gotcha?
- [ ] Closed with a clear next step?
- [ ] No coughing / dog barking / kid yelling in the audio?
- [ ] Loom URL works (test it in incognito tab)?

If yes to all, send.

## The build step

For your most polished portfolio project (Module 4), record a 60-90 second Loom following the structure above. Be your real self — that's the point.

Upload to Loom. Get the share URL. Add it to that project's portfolio page (Lesson 4.6).

You now have a public reference of what a great Loom looks like. Use the same structure for client deliveries.

## Common traps

- **"My voice sounds weird on recording."** Everyone's voice sounds weird to them. Clients don't care. Send anyway.
- **"I'm not articulate enough."** First three Looms feel awkward. The 10th feels natural. Push through.
- **"What if I make a mistake in the recording?"** Loom has trim. Use it. Or just narrate over: "Whoops, let me show that again." Clients love when you're human.
- **"Looms feel salesy."** They don't, when they're brief and useful. Bad Looms (long, full of plugs, scripted) feel salesy. Yours won't be.

## Check yourself

1. What's the 5-part structure of a delivery Loom?
2. What goes in Part 4 (gotchas)?
3. When would you skip the Loom?

## Next lesson

→ [7.6 — Asking for the review, the referral, and the next job](07-06-review-and-referral.md)
# 7.6 — Asking for the review, the referral, and the next job

## Why this matters

The work is delivered. Most freelancers stop here and leave money on the table. The five minutes after a successful delivery are when reviews are most likely, referrals are most natural, and the door to the next job is widest open. This lesson is the script for all three.

## What you'll learn

- The "post-delivery 5 minutes" routine.
- How to ask for a review without being awkward.
- How to ask for a referral without being needy.
- How to position the *next* project — sometimes the client doesn't even know they want one yet.
- How to handle silence after delivery.

## The lesson

### The post-delivery 5 minutes

After you've sent the delivery message + Loom ([7.5 — Loom walkthroughs](07-05-loom-walkthroughs.md)), do these three things, in this order, within the same hour:

**1. Make sure the client received it.**

A brief "Just sent over the delivery. Loom included. Take a look when you have 5 min and let me know how it lands?" If you already wrote that in the delivery message, skip this.

**2. Wait for their first reaction.**

Don't push. Don't follow up an hour later. They saw it — they'll respond when they're ready. Could be 10 min, could be 2 days.

**3. When they respond positively, ask.**

The response will be one of:
- "Looks great, thanks!" → time to ask.
- "Few small things..." → fix first, ask after.
- Silence → wait 24-48h, then nudge once.

For positive responses, your reply:

> "Glad it landed. Two quick favors if it was a good experience:
>
> 1. A short review on the Upwork contract page would really help my profile.
> 2. If you ever know someone else who could use [the kind of work you did], I'd love an intro.
>
> And if there's anything I can keep helping with — happy to scope a follow-up. Thanks again, [name]."

That's it. Three asks, embedded naturally:

- **Review.**
- **Referral.**
- **Repeat business.**

### The "review" ask, deconstructed

- **Frame it as a favor**, not an obligation. They feel agency.
- **Specify what to do** (review on contract page). Reduces friction.
- **Conditional on a good experience.** Builds trust. If it wasn't good, they'll tell you instead of leaving a bad review.

Most satisfied clients will leave a review when asked directly like this. Without the ask, many won't remember or won't bother — they're busy and your contract is one of fifty things they closed that week. Some still won't follow through after you ask. That's fine.

### The "referral" ask, deconstructed

- **"If you ever know someone..."** — non-pressuring. Lets the client think about it organically.
- **Be specific about the kind of work** ("for landing pages" / "for AI chatbots") so they remember when the situation arises.
- **No commission or kickback talk.** Keep it pure.

Most referrals come weeks or months later, not the same day. The ask plants the seed.

### The "next job" positioning

Don't ask "do you have more work?" That's needy.

Do say "happy to scope a follow-up if there's anything I can keep helping with." That's confident. It invites without demanding. Most clients won't have a next project queued up that instant — but now they know you're available, and when something does come up, you're top of mind.

Variations for specific situations:

- If you noticed something during the project: "While I was in there, noticed your contact form is missing X. Quick fix, would take 30 min. Want me to do it as part of this contract, or scope as a follow-up?" (The "noticed while I was in there" framing is gold — it's consultative, not sales-y.)
- If they have a clear next phase: "You mentioned wanting Y at some point — I have time week of [date]. Want me to send a small SOW?"
- If they're in a niche you want more of: "I've been thinking about offering [related service] as a package. If you ever want to do that, you'd be one of my favorite clients to do it with." (This one plants a seed and makes them feel special — works surprisingly well.)

### Handling silence

Sometimes the delivery message gets no response. Wait 24-48 hours, then send a one-line nudge:

> "Hey — just checking in. Did the delivery come through okay?"

Friendly. Not pushy. If still silent another 48 hours:

> "Following up on the delivery from [date]. Want to make sure you got everything. If anything's not landing right, happy to address."

If still silent 5+ days:

> "Hey — sending a final note. I'll close the milestone on my end soon since the work is delivered, but want to make sure you saw it. If something came up on your end, totally understand — let me know either way."

Upwork allows you to release escrow on your side if the client goes truly dark. Don't rush this — give them a generous window first. Most silent clients eventually respond; they're just busy or forgot to hit send.

### Handling bad reviews

Most reviews will be 4.5-5 stars. Sometimes you get a 4 you think should be a 5. Wait a day, then message:

> "Hey — saw your review, thanks for the time you took. Out of curiosity, what would have moved it from 4 to 5 stars for you? Genuine feedback is gold for me."

Three outcomes:

1. They tell you something specific. Use it.
2. They feel slightly bad and edit the review up. Less common, but happens.
3. They don't respond. No loss.

If you get a 3-star or lower review you think is unjust, don't fight in writing. Address the feedback respectfully in a single reply, then move on. Public arguments hurt you more than the bad review ever will.

### Building the "client diary"

After every contract closes, write 5 minutes of notes in a file like `~/claude-projects/02-scout-agent/client-diary.md`:

- Client name + Upwork link.
- What you built.
- What went well.
- What went badly.
- Whether you'd work with them again.
- Anything you'd quote differently if a similar job came in.

After 20 contracts you have a compounding database of your own pattern-recognition. You'll spot red flags in job posts before you waste a Connect. You'll price faster because you've seen the shape before. Worth its weight in gold.

### Re-engagement, 3 months later

For your best clients, schedule a "checking-in" message 90 days after closing the contract:

> "Hey [name] — checking in. How's [the thing I built] performing? Anything I can help tune up? I've been working on [adjacent thing] too if it ever becomes useful."

Most won't respond. Some will say "all good, thanks." A few will have a follow-up project they've been meaning to scope — your message is the nudge that makes it happen. Set a calendar reminder; don't trust yourself to remember.

## The build step

Three things:

1. **Write your own version** of the "post-delivery ask" template above. In your voice. Save as a reusable note or skill. The template in this lesson works, but you'll deliver it more naturally if it sounds like you.

2. **Set up a tracking system.** Notion table, Google Sheet, whatever. Columns: Client, Contract, Date Closed, Review (Y/N), Referral Asked (Y/N), 90-day Follow-up Date. Takes 5 minutes to set up; you'll use it for years.

3. **For each previously closed contract** (when you have any), set a 90-day follow-up reminder.

This tiny system, run for a year, turns a one-and-done freelance business into a compounding one.

## Common traps

- **"Asking for reviews feels desperate."** It's professional, not desperate. Clients are busy — without the ask, they'll close the tab and move on. With the ask, they remember.
- **"I'm afraid to ask for a referral, what if they don't have one?"** Then they say "I don't have one right now." Nothing lost. The seed is planted.
- **"I'll wait a while before asking for the next project."** Strike while warm. Within a week of closing, not a month later when they've forgotten your name.
- **"I lost a 5-star to 4 because of one weird thing — I'm going to argue."** Don't. Ask for feedback. Move on. A pattern of 4.8+ doesn't suffer from a single 4.

## Check yourself

1. What's the 3-part ask after a positive delivery response?
2. What's the cadence for nudging a silent client?
3. What's the "client diary" and why do it?

## See it played out

The retainer pitch attached to the delivery message — the move where this lesson actually lands a recurring revenue stream — is shown in context in [`research/worked-example-client-engagement.md`](../research/worked-example-client-engagement.md). The "Friday evening — Client closes contract" section is the specific moment. Worth reading to see how the ask flows naturally when wired into a real delivery message.

## Next lesson

→ Module 8 begins: [8.1 — From freelancer to operator: when to start saying no](08-01-freelancer-to-operator.md)
