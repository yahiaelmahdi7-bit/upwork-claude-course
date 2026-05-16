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
