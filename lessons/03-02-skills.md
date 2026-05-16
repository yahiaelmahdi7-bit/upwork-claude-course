# 3.2 — Skills explained: reusable slash commands that load on demand

## Why this matters

Skills are the single biggest productivity unlock in Claude Code. A skill is a saved prompt that Claude can run whenever you type a slash command. Once you have skills for your common tasks — proposal writing, landing page generation, scraper boilerplate, error triage — you stop writing the same instructions over and over. Your speed goes up; your output quality goes up; your boredom goes down.

## What you'll learn

- What a skill is, structurally and conceptually.
- The anatomy of a skill file.
- Where skills live on your filesystem.
- The difference between built-in skills, user skills, and project skills.
- How to discover what skills are available.

## The lesson

### What a skill is

A skill is a markdown file with a specific structure that Claude Code recognizes. When you type a slash command like `/proposal`, Claude finds the matching skill file and loads its instructions into the conversation. The skill tells Claude what to do, in what order, with what conventions.

Think of a skill as a saved expert persona. "Whenever you're being `/proposal`, you already know how I write proposals. You know my voice. You know the rules I follow. Now execute on the specifics." You stop retyping the same setup every time.

### Anatomy of a skill

A typical skill file looks like this:

```markdown
---
name: proposal
description: Write a tailored Upwork proposal for a specific job posting. Triggers when the user has a job description and wants a draft proposal.
---

# Proposal Writer

You are writing an Upwork proposal for the user. The user will paste a job description. Your job is to write a 150-180 word proposal that:

1. Opens with an observation about the specific job, not a generic intro.
2. Names the pain point in the user's words.
3. Proposes a 3-step approach with realistic times.
4. Ends with a question that proves you read the post.

## Voice rules
- Direct, conversational, no clichés.
- Never start with "I am writing to express interest..."
- Never say "passionate" or "results-driven."
- Short sentences.

## Examples of voice
[paste 2-3 example proposals here]

## Output format
- Plain text.
- 150-180 words.
- No headers, no bullets unless the job is structured (steps, deliverables).
```

The top **YAML frontmatter** (`name:` and `description:`) is the metadata that's loaded into every Claude session at startup. It's how Claude knows the skill exists. The body is loaded only when the skill is invoked. You're not paying to load the full instructions until you actually type `/proposal`.

This is **progressive disclosure**: metadata always in context, body only loaded when needed. Same pattern as CLAUDE.md (Lesson 2.4) at the project level — efficient by design.

### Where skills live

Claude Code checks three locations:

1. **`~/.claude/skills/`** — your **global / user skills**. Available in every project. This is where you keep your personal toolkit: proposal writer, landing page builder, anything you use across clients.
2. **`./.claude/skills/`** — **project skills**. Only available in this project. Best for project-specific automations that don't make sense elsewhere.
3. **Built-in skills** — ship with Claude Code. Things like `/help`, `/init`, `/clear`, `/config`.

Each skill is its own file (e.g., `~/.claude/skills/proposal.md`). Simple.

### Discovering what you have

Inside Claude Code, type `/` and you'll see a list of available slash commands. Built-in commands and your skills both appear there. No separate inventory to maintain.

To list installed plugin-provided skills, run `/plugin` or check the Claude Code docs. But for now, you probably don't have any custom skills yet — that's fine. We're building the foundation.

### What skills to write first

For a freelancer, these are the heavy hitters — we'll build the first 2 in Lesson 3.7 and Module 6:

1. **`/proposal`** — generate an Upwork proposal from a job description.
2. **`/scout`** — score a job listing against your skills and tag it apply/skip.
3. **`/landing-page`** — bootstrap a landing page from a brief.
4. **`/scraper`** — bootstrap a Python scraper script.
5. **`/qa`** — run a 10-step quality check on a project before delivery.
6. **`/loom-script`** — draft a 90-second Loom walkthrough from a project's files.
7. **`/sow`** — generate a statement of work from a client conversation.

This isn't a checklist for week one. It's what your toolkit looks like by month two or three, after you've done each task a few times and know what good looks like. Build skills as you notice patterns in your work.

### Built-in skills you should know about

Claude Code ships with several useful ones. The most-used:

- **`/init`** — bootstrap a CLAUDE.md.
- **`/clear`** — reset the conversation.
- **`/config`** — settings.
- **`/help`** — list all commands.
- **`/cost`** — see how much your current session is costing in tokens. Good for keeping an eye on things.
- **`/agents`** — manage subagents (advanced, ignore for now).

### Plugin skills from claudemaxxing.org

The claudemaxxing community has published skill stacks you can install. The ones that matter:

- **`/rnv`** — CoVe-wrapped verification (we'll cover CoVe in Lesson 3.6).
- **`/spidey`** — autonomous dev loop with UI verification.
- **`/wavybaby`** — meta-orchestrator that picks which skills to run.
- **`/steve`** — full pipeline combining planning + autonomous execution.
- **`/herobrine`** — scheduled background agents.

We install these in Lesson 3.3. For now, just know they exist.

### When to write a skill vs. just prompt

Write a skill when:

- You've done the same task 3+ times in a month.
- The task has structure (clear inputs, clear outputs).
- You've refined the prompt enough that you trust it.

Don't write a skill for:

- One-off questions.
- Tasks where every instance is uniquely different.
- Things you haven't done yet — skills come from repetition, not speculation.

A skill that doesn't get used is just clutter. Pick your battles.

## The build step

Two things.

**1. List your existing skills.** Open Claude Code, type `/`. Look at what's available. Note any you don't recognize.

**2. Take inventory of patterns.** Open a notes file. List the tasks you've done at least once with Claude that you could imagine doing again. (Things like: proposal writing, landing page, project scaffolding, error triage, scope estimate.) These are your skill candidates. We'll start writing them in Lesson 3.7.

## Common traps

- **"I want to write 20 skills before I do any client work."** Don't. Write 0 skills. Do client work. Notice patterns. Then write a skill. Repeat. You can't write a good proposal skill before you've written five proposals manually.
- **"My skill is 3,000 words long."** Probably too much. Trim. Or split into a few smaller skills. Long skills = sluggish responses + harder to maintain.
- **"My skill should cover every edge case."** No. Cover the 80% case. Edge cases stay in the prompt at invocation time. You'll never finish a skill that tries to do everything.
- **"I copied a skill from someone but it does weird stuff."** Read it first. Skills can have surprising instructions. Don't run untrusted skills (security note — you're giving them access to your filesystem).

## Check yourself

1. What's the difference between a skill's frontmatter (metadata) and its body?
2. Where do user-level skills live on your filesystem?
3. What's the rule for when to write a skill vs. just prompt?

## Next lesson

→ [3.3 — Installing the core skill stack: `/steve`, `/rnv`, `/spidey`, `/wavybaby`, `/herobrine`](03-03-installing-skills.md)
