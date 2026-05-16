# 6.6 — The proposal-generator skill: from job post to tailored draft

## Why this matters

The scout's drafts are only as good as the `/proposal` skill they invoke. You wrote v1 of that skill in [3.7 — Writing your own skill](03-07-writing-your-own-skill.md) — this lesson sharpens it for scout-context (which is slightly different from interactive use) and adds two helper skills that turn scout drafts into polished applications.

## What you'll learn

- Why the scout-context version of `/proposal` needs minor tweaks.
- A `/refine-proposal` skill for editing scout drafts in 30 seconds.
- A `/loom-script` skill for delivery walkthroughs.
- The full chain: scout → draft → refine → apply.

## The lesson

### Why scout-drafts differ from interactive drafts

When you write a proposal interactively, you have context Claude doesn't:

- You've checked the client's profile (hires, reviews, timezone).
- You've thought about your current capacity.
- You may have noticed something specific about the post that you want to call out.

The scout's `/proposal` invocation lacks all of that. So its draft is **structurally correct, voice-matched, and 80% of the way there** — but it can't include the bits only you know.

That's fine. The refinement step is yours.

### Sharpening `/proposal` for scout use

Open `~/.claude/skills/proposal.md` (from [3.7 — Writing your own skill](03-07-writing-your-own-skill.md)). Add this block at the top of the body, just below the heading:

```markdown
## Context note (for scout use)
You may be invoked by an automated scout agent with only the job title, description, and stated budget. You do NOT have access to the client's profile history. Therefore:
- Don't make assumptions about the client's experience.
- Don't reference "your past projects" specifically — keep claims to general patterns.
- End with a question that helps clarify scope, since you can't yet know what they've already discussed.
- Keep word count to 130-170 (slightly shorter than interactive, since the user will edit).
```

This shifts the drafts from "ready to send" to "ready to edit and send in 60 seconds."

### Build `/refine-proposal`

Create `~/.claude/skills/refine-proposal.md`:

```markdown
---
name: refine-proposal
description: Polish a scout-generated proposal draft. Adds personalization based on details the scout couldn't see (client history, my current capacity, specific value props). Use after the scout produces a draft.
---

# Refine Proposal

You are polishing a draft proposal. Inputs:

1. The original job description.
2. The scout's draft proposal.
3. Optional: details I add (client history, what I've shipped recently, capacity).

Your job:

- Tighten the draft. Cut filler. Make it sharper.
- Add one personal touch I supply (if any) — never invent personal details.
- Make sure the opening line is observation, not introduction.
- Make sure the closing question is genuinely useful (not "let me know if you have any questions").
- Match my voice: direct, conversational, no clichés.

Output the refined proposal. No commentary. Plain text. 130-180 words.
```

Now when the digest arrives, your workflow per top job is:

```
/refine-proposal

[paste original job description]

[paste scout's draft]

Personal touches: I just wrapped a similar scraper for a Dubai client. Available to start Monday.
```

You get a polished draft in 10 seconds. Apply.

### Build `/loom-script`

When you actually deliver work later (Module 7), you'll want a Loom walkthrough. Create `~/.claude/skills/loom-script.md`:

```markdown
---
name: loom-script
description: Generate a 60-90 second Loom walkthrough script from the contents of a project folder. Use before recording the delivery video.
---

# Loom Script

You are writing a 60-90 second Loom walkthrough script for a freelance project delivery. Read the project folder's files (README.md if present, any other context). Produce a script that:

1. **Opens** with one line of context: who I am, what this project is for the client.
2. **Shows** the working result first (not the code).
3. **Walks** through what the client cares about (the outcome), not what I built (the implementation).
4. **Mentions** what would happen if something breaks and how to reach me.
5. **Closes** with a concrete next step: "If you want changes, reply on Upwork. If it's good, I'd love a quick review."

Voice: my normal voice, conversational, no script-y phrasing. Write at speaking pace, not reading pace. Use line breaks for natural pauses.

Output just the script. No stage directions. No timing markers unless asked.
```

You'll use this in [7.5 — Loom walkthroughs](07-05-loom-walkthroughs.md).

### The full chain

Tying it together:

1. **6am** — scout runs (cron/launchd).
2. **7am** — you open inbox. Read digest.
3. **For each top job (5 min each):**
   - Click the Upwork link, read the post in context.
   - Check client profile (verified payment, hire history, reviews).
   - If you're going to apply: `/refine-proposal` with the draft + your personal touches.
   - Paste into Upwork. Set fixed-price quote per [5.5 — Pricing](05-05-pricing.md). Send.
4. **30-45 min total** to apply to 5-8 well-fit jobs.

Compare to the unmaxxed alternative: 90-120 min, fewer applications, lower quality.

### When to throw out the draft entirely

Sometimes the scout's draft is just wrong. Maybe the job is more nuanced than the description suggested, or the client requires a different angle. Don't fight a bad draft — start over:

```
[paste job]

Write me a proposal from scratch using the /proposal skill, focused on [the angle the scout missed].
```

The scout buys you a starting point. You're not chained to it.

## The build step

1. Update `~/.claude/skills/proposal.md` with the scout-context note.
2. Create `~/.claude/skills/refine-proposal.md` from the template above.
3. Create `~/.claude/skills/loom-script.md` from the template above.
4. Run the scout, get a digest, and walk through the full chain on one top job — even if you don't actually apply. Feel the rhythm.

## Common traps

- **"The scout drafts feel too generic now."** They should feel "80% there." If they're worse than that, your `/proposal` skill examples need work — go back to [1.3 — Examples over instructions](01-03-examples-over-instructions.md) and [3.7 — Writing your own skill](03-07-writing-your-own-skill.md).
- **"I'm spending too much time on each refinement."** You're overworking. The point of the refinement is a 30-second polish, not a full rewrite. If you're rewriting, the draft is bad — improve the skill, don't fight it daily.
- **"My loom scripts sound rehearsed."** Add this line to the skill: "Write fragments. Allow incomplete sentences. Match how I actually speak."

## Check yourself

1. Why does the scout-context version of `/proposal` differ from the interactive one?
2. What's the purpose of `/refine-proposal`?
3. What's the goal time for processing one top job from digest to applied?

## Next lesson

→ [6.7 — Your daily 30-minute Upwork routine](06-07-daily-routine.md)
