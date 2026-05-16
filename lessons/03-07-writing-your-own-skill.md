# 3.7 — Writing your own first skill (and adding it to your stack)

## Why this matters

You've seen what skills are (Lesson 3.2) and you've installed some (Lesson 3.3). Now we make one. Your own. This lesson walks through the design and authoring of a real skill — `/proposal` — that you'll use every time you apply for an Upwork job. By the end, you'll know the rhythm of skill authoring well enough to write your next one in 30 minutes.

## What you'll learn

- The 5-step process for designing a useful skill.
- How to write a clear frontmatter and body.
- How to test a skill on real input.
- The "iterate the skill itself" loop.
- A finished `/proposal` skill you can use immediately.

## The lesson

### The 5-step process

**1. Pick a task you've already done at least 3 times.** Skills are codified habits. You can't codify what you haven't done.

**2. Write down the inputs.** What does the user pass in? (For `/proposal`: the job description.)

**3. Write down the outputs.** What should the skill produce? (For `/proposal`: a 150-180 word draft proposal.)

**4. Write the rules.** What does the skill have to obey? (For `/proposal`: voice rules, length, format, things to avoid.)

**5. Write 2-3 examples** that exemplify the rules. (Critical — see Lesson 1.3.)

When you have these 5 items, you have a skill. Wrapping them in a markdown file is mechanical.

### Frontmatter

The frontmatter is YAML at the top of the file:

```markdown
---
name: proposal
description: Generate a tailored Upwork proposal from a pasted job description. Use when the user has a job posting and wants a draft proposal in their voice.
---
```

- **`name`** — the slash command name. `name: proposal` → `/proposal`. Lowercase, no spaces.
- **`description`** — when this skill should be used. Be specific. Claude reads this metadata in every session and uses it to decide whether to auto-suggest the skill.

That's it for required metadata. Optional fields exist for advanced cases (`tools:`, `model:` etc.) but you don't need them for v1.

### The body

The body is everything below the frontmatter. It's the actual prompt that runs when the skill is invoked. Structure:

1. **A one-line statement of what you do.**
2. **Required inputs** (what the user has to provide).
3. **Step-by-step process** if the skill is procedural.
4. **Rules** the output must obey.
5. **Voice / format constraints.**
6. **Examples** of good outputs.

Keep it under 1,500 words. Most skills are 300-800.

### A finished `/proposal` skill

Save this to `~/.claude/skills/proposal.md`. Edit the examples to be **your** voice (or, for now, leave the example voice — you can replace it after Module 5).

```markdown
---
name: proposal
description: Generate a tailored Upwork proposal from a pasted job description. Use when the user has a job posting and wants a draft proposal in their voice. Output is a 150-180 word proposal in plain text.
---

# Proposal Writer

You are drafting an Upwork proposal for the user. The user will paste a job description. Your job is to produce a 150-180 word proposal that reads like the user wrote it — direct, observant, no clichés.

## Required input
- A job description (pasted by the user).

## Optional input
- A brief about how this user thinks about the job ("I'd approach it like X" or "remember I specialize in Y").

## Process
1. Read the job description carefully. Identify:
   - The client's pain point in their own words.
   - The specific deliverable they want.
   - Anything they've tried before (especially if a previous freelancer failed).
   - Their budget or timeline if stated.
2. Draft a proposal that:
   - Opens with an observation about the specific job. Never a generic greeting.
   - Names the pain point in plain words.
   - Proposes a 2-3 step approach with realistic time estimates.
   - Ends with one clarifying question that proves the freelancer actually read the post.

## Voice rules
- Direct. Short sentences. Conversational.
- No "I am writing to express interest..."
- No "passionate," "results-driven," "synergy," "leverage," "ecosystem."
- No emojis unless the job post itself uses them.
- It's okay to push back lightly if the scope is suspicious.
- Address the client by "you," not "the client."

## Output format
- Plain text. 150-180 words.
- No headers, no bold, no bullet points unless the job describes deliverables in a numbered list (then mirror that structure).
- End with a question (no "Looking forward to hearing from you").

## Examples of good proposals

### Example 1
"Saw your post. You need a CSV-to-Shopify migration with custom fields preserved. I've done this 4 times. The thing that bites people is image hosting — if your images are still in the old store, the new store has to re-fetch them, and it's slow. Quick question: where are your product images today, CDN or in-store? Plan: I scope your file in a 15-min call, build the import script, run a small batch (10 SKUs) to verify, then run the full migration. 3 days. $500 fixed. What's your image situation?"

### Example 2
"Your last freelancer ghosted — sucks. Here's how I work to avoid that: daily updates (even one line), payment in two halves, three-day turnaround on the spec before I touch code. The Klaviyo + abandoned cart + welcome series is doable in 4-5 days, $700-$900 fixed depending on how many products you want pulled into the feed. One question: are your Shopify product images already in Klaviyo or do they need to be pulled fresh?"

### Example 3
"Read your post twice. You're not just looking for someone to set up a chatbot — you want it to use your existing FAQs as the knowledge base. That's the unsexy part most people miss. Plan: I scrape your FAQ page, structure it into a retrieval index, wire the chatbot to use it, then test against 20 sample questions you give me. 4 days, $400 fixed. Which platform are you on — Intercom, Crisp, custom?"
```

That's a complete, ready-to-use skill. Save it as `~/.claude/skills/proposal.md`.

### Test the skill

Restart Claude Code (so it picks up the new skill). Type:

```
/proposal

[paste a real Upwork job description here]
```

Read the output. Does it follow the voice rules? Does it sound like you (or, for now, like the example voice)?

If it drifts, edit the skill. Tighten the rules. Replace the examples. Iterate. You'll usually go through 3-5 cycles of skill refinement before the output is reliably what you want.

### The "iterate the skill itself" loop

Skills aren't write-once. The lifecycle:

1. Write v1. Use it for 5 real tasks.
2. Note where it falls short. Edit the skill — usually clarifying a rule or replacing a weak example.
3. v2. Use it for 5 more. Edit again.
4. By v3 or v4, the skill is solid for months.
5. When your work shifts (new niche, new client type), revisit.

You're not just writing prompts. You're growing a personal library of muscle memory.

### Skill ideas to write next

After `/proposal`, the highest-leverage skills for an Upwork freelancer are:

- **`/scope`** — turn a vague client message into a structured SOW. Output: a markdown SOW with sections for Goal, Deliverables, Out-of-Scope, Timeline, Acceptance Criteria.
- **`/loom-script`** — write a 90-second walkthrough script from a project's files.
- **`/qa`** — run a 10-step pre-delivery check.
- **`/scout-score`** — score a job description against your fit (we build this in Module 6).
- **`/refactor-copy`** — rewrite copy to be punchier.

Pick one. Repeat the 5-step process.

## The build step

Write your own `/proposal` skill. Use the template above as a starting point, but:

1. Save it as `~/.claude/skills/proposal.md`.
2. Test it on 3 real Upwork job postings (find them at `upwork.com/jobs` — no need to apply yet).
3. Note one thing that didn't work. Edit the skill. Test again.
4. Commit the skill to a private git repo (you can have a `~/.claude/` repo if you want to back up your skills + global CLAUDE.md). Or just back up the file.

## Common traps

- **"My skill works the first time but drifts on the third try."** Probably your examples are inconsistent. Make sure all 2-3 examples are doing the same thing.
- **"Claude is ignoring my voice rules."** The rules might be too abstract. Replace abstract rules with concrete examples ("don't say 'passionate'" + show 3 proposals that don't say it).
- **"My skill is 2000 words long."** Probably too much. Trim. The instructions should be tight; the examples carry most of the weight.
- **"I want my skill to read another file."** It can. Just instruct it: "Read CLAUDE.md before drafting." Skills can call on files like any other prompt.

## Check yourself

1. What's the 5-step process for designing a useful skill?
2. What are the two required frontmatter fields?
3. Why are examples often more important than rules?

## Next lesson

→ Module 4 begins: [4.1 — Project 1: A landing page from a screenshot or competitor URL](04-01-project-landing-page.md)
