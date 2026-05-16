# 2.4 — CLAUDE.md — teaching Claude about your project once, forever

## Why this matters

Claude has amnesia (Lesson 1.1). Every new session starts blank. The fix is CLAUDE.md — a single markdown file in your project that Claude reads automatically when you start a session. It's your project's persistent brief. Without it, you re-explain everything every morning. With it, Claude wakes up already briefed.

## What you'll learn

- What CLAUDE.md is and how Claude uses it.
- What to put in it (and what not to).
- A reusable template you can copy.
- How to use `/init` to bootstrap one automatically.
- Project CLAUDE.md vs. global CLAUDE.md.

## The lesson

### What it is

`CLAUDE.md` is a plain markdown file you put at the root of your project. When you start Claude Code in that folder, the file is automatically loaded into Claude's context — meaning Claude reads it before doing anything else. It's essentially Claude's job description for this project.

### What to put in it

Good CLAUDE.md content (per project):

1. **What this project is.** One paragraph. The goal, the audience, the deliverable.
2. **The tech stack.** What languages, frameworks, libraries are used or should be used.
3. **Conventions and style.** "All filenames are kebab-case." "Use Tailwind, not custom CSS." "No external dependencies unless approved."
4. **Important context.** "The client is non-technical, so commit messages should be plain English." "The deadline is Friday." "Avoid the `requests` library — use `httpx`."
5. **What's done, what's left.** A quick status snapshot. Update at end of each session.
6. **Gotchas.** "Don't restart the Postgres container — it loses data." "The login flow breaks on Safari, don't touch it yet."

### What NOT to put in it

- **Secrets.** Never. API keys, passwords, tokens. Use `.env` for those.
- **Long copy-pasted documentation.** Link to it instead, or point Claude at a docs folder.
- **Every micro-decision you've ever made.** Keep it focused on what's load-bearing.

A great CLAUDE.md is 50-200 lines. If it's 800 lines, it's bloated.

### A reusable template (battle-tested)

Copy this. Adapt per project. This template is the one used in the worked-example client engagement in `research/worked-example-client-engagement.md` — it survives a real contract.

```markdown
# Project: [Name]

## What this is
[One paragraph — what we're building, for whom, and what success looks like.]

## Status (as of YYYY-MM-DD)
**Done:**
- [bullets — concrete completed work]

**In progress:**
- [what's actively being worked on this session]

**Next:**
- [the very next 1-3 things, in order]

**Blocked:**
- [anything waiting on the client or external action]

## Acceptance criteria
The project is "done" when ALL of these are true:
- [Verifiable criterion 1]
- [Verifiable criterion 2]
- [Verifiable criterion 3]

(If these aren't clear, you can't tell when you're finished. Get them in the SOW before building.)

## Tech stack
- **Language(s):** [e.g., Python 3.12 ONLY — client runs 3.11, do not use 3.12-specific syntax.]
- **Frameworks:** [e.g., none — vanilla HTML/CSS/JS. No Tailwind. No React.]
- **Hosting:** [e.g., Vercel Hobby tier. Free.]
- **Dependencies:** [list, with versions]
- **What we explicitly do NOT use:** [e.g., jQuery, Selenium, anything requiring a paid SaaS.]

## Conventions
- **File naming:** kebab-case for files, snake_case for Python identifiers.
- **Code style:** [e.g., 2-space indent, double quotes for strings.]
- **Commit style:** [e.g., "feat: ...", "fix: ...". Short imperative.]
- **Comments:** only where the WHY isn't obvious. Don't narrate the code.
- **Always prefer:** editing existing files over creating new ones; small surgical changes over rewrites.
- **Never:** add a dependency without checking with me; commit `.env`; push directly to main.

## Client / context
- **Client:** [name + role + technical level — "Lina, non-technical founder"]
- **Tone of voice** (for any client-facing copy): [e.g., warm, direct, no jargon.]
- **Deadlines:** [hard date if any]
- **Communication:**
  - All client comms via Upwork until contract is closed.
  - Daily one-line update from me regardless of progress.
  - Response time: under 2 hours during 9am-6pm UTC+4.
- **What this client cares about most:** [the one thing — "reliability over features"]

## Out of scope (so we don't quietly drift into it)
- [Explicit list of things the client has asked about but we're NOT including]
- [Anything that came up in scoping that got deferred to "phase 2"]

## Gotchas (things that will trip you up if you don't know)
- [e.g., the client's last freelancer used a Zapier code step with custom JS — we're replacing it, but the logic needs to be preserved exactly.]
- [e.g., the Klaviyo API rate-limits at 250 events/sec — implement retry-with-backoff.]
- [Anything that already broke once during this project]

## Verification policy
- Use `/verify` (CoVe) for any code involving:
  - External API integrations (signatures, auth, payload shapes)
  - Cryptographic operations
  - Anything involving money or PII
- Always read the actual provider docs before writing the integration code.

## How I work
- I'm a Claude Code operator, not a developer. I read every output before sending to clients.
- Show me the plan before doing anything destructive.
- Push back if you think I'm asking for something dumb. "Are you sure you want to X because Y?" is welcome.
- When I say "commit," that's a git commit with a meaningful message.

## End-of-session ritual
Before I close the session:
1. Update the Status section above with what changed.
2. Update the Gotchas section with anything new we learned.
3. Make sure there's a fresh git commit.
```

That's the working template. Copy that into a new `CLAUDE.md` in any project folder and Claude is briefed enough to be productive from message one.

### `/init` — auto-bootstrap

Claude Code has a slash command that creates a CLAUDE.md for you based on whatever's already in the project folder. Run it inside Claude Code:

```
/init
```

It scans your files, asks you a few questions, and produces a starter CLAUDE.md. Useful when you inherit a project or want a quick scaffold.

You'll always want to edit what it generates — `/init` is a starting point, not a finished file.

### Project-level vs. global CLAUDE.md

There are two CLAUDE.md files Claude can read:

- **Global** — at `~/.claude/CLAUDE.md`. Loaded into *every* Claude Code session, no matter what folder. Use this for instructions that apply to you personally, not a specific project.
- **Project** — at `./CLAUDE.md` (root of your project folder). Loaded for sessions in that folder.

Both load. Project-level wins on conflicts.

**What to put in the global one** (eventually — not on day one):

- Your name, role, and how you prefer to work.
- Common shortcuts and habits.
- Tools you always use.

Example global snippet:

```markdown
# About me

I'm a freelancer building things on Upwork using Claude Code. I'm not a developer; I'm an operator. I read every output. Push back when you think I'm wrong.

# Defaults

- Default language for new scripts: Python.
- Default web stack: vanilla HTML/CSS/JS, no build tools.
- Default style: keep it minimal, no over-engineering.
- Always show me the plan before doing anything destructive.

# Voice

When writing copy for me, default to direct, conversational, no clichés.
```

Don't make the global file too long. Save the project-specific stuff for project files.

### When Claude starts getting weird, hit `/clear`

A practical note that pairs with CLAUDE.md. After an hour or two in the same Claude Code session, you may notice Claude forgetting earlier instructions, mixing up which file is which, or producing more generic answers than it did at the start. That's the working memory filling up. The fix is one command:

```
/clear
```

It wipes the conversation. CLAUDE.md still loads, so the project context is intact — but the noise from the previous hour is gone. Use `/clear` between distinct tasks ("I just finished the landing page, now let me write the SOW") and any time the quality drops. It's not a punishment; it's hygiene.

One related habit: don't paste huge files into chat. Save them in the project and tell Claude "read X.txt." Pasted content sits in the conversation forever and eats the same memory. Files on disk can be re-read on demand.

### When CLAUDE.md doesn't help

CLAUDE.md is for *persistent* context. It's not for:

- Today's task-specific instructions (those go in the prompt).
- Long reference material (use a docs/ folder and tell Claude to read it).
- Anything that changes more than once a week (you'll fall behind on updates).

## The build step

Two things.

**1. Create a global CLAUDE.md.** In your terminal:

```
mkdir -p ~/.claude
touch ~/.claude/CLAUDE.md
```

Open the file (`code ~/.claude/CLAUDE.md` if you have VS Code, or your text editor of choice) and paste a starter — using the "About me" template above. Edit it to be true for you.

**2. Create a project CLAUDE.md.** Go to a project folder (e.g., your portfolio folder). Create `CLAUDE.md` using the longer template above. Adapt it to that specific project.

Then start Claude Code in that folder:

```
cd ~/claude-projects/01-portfolio
claude
```

Type:

```
What do you know about this project? Summarize what's in CLAUDE.md.
```

Claude should reply with a clean summary. **That's CLAUDE.md doing its job.** You didn't have to explain anything.

## Common traps

- **"I made CLAUDE.md once and forgot about it."** Keep it living. End-of-session updates take 2 minutes and prevent drift.
- **"I put secrets in CLAUDE.md."** Don't. Move them to `.env` immediately. CLAUDE.md often ends up in git history, which can leak.
- **"My CLAUDE.md got huge."** Split it. Move detailed sub-areas into `docs/` files and reference them from CLAUDE.md: "For database conventions, read docs/db.md when needed."
- **"Claude isn't following my CLAUDE.md."** Either the session got long enough that the file scrolled out of working memory (Claude's "amnesia," covered in Lesson 1.1), or the instructions in it are too vague. Tighten the rules; restart the session.

## Check yourself

1. Where does CLAUDE.md live, and when does Claude read it?
2. What should never go in CLAUDE.md?
3. What's the difference between the global CLAUDE.md and a project's CLAUDE.md?

## Next lesson

→ [2.5 — Permission modes — auto-accept, ask, and when to actually trust Claude](02-05-permission-modes.md)
