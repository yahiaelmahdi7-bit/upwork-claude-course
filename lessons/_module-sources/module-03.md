# 3.1 — What "Claude Maxxing" means and why most freelancers don't do it

## Why this matters

There's a community of operators who treat Claude not as a chatbot but as **infrastructure** — extending it with skills, MCPs, autonomous loops, and verification layers. They post about it at claudemaxxing.org. This module is the abridged version, oriented around freelance Upwork work. If you adopt even half of it, you'll lap every other AI freelancer in the marketplace — not because you're smarter, but because you've turned your AI into a studio instead of leaving it as an intern.

## What you'll learn

- What "Claude Maxxing" actually means.
- The 5 pillars of a Claude-Maxxed setup.
- Why this isn't standard practice yet (and why that's your opportunity).
- The realistic time investment and what it buys you.

## The lesson

### The premise

Vanilla Claude Code is already powerful. But every session starts at zero context, every task starts from a blank prompt, and every output is one-shot. There's no infrastructure around the model.

Claude Maxxing is the practice of building that infrastructure. You install reusable **skills** so Claude has muscle memory. You connect **MCP servers** so Claude has hands. You set up **autonomous loops** so Claude can work without you supervising every step. You add **verification layers** so Claude double-checks its own outputs. The result is an AI worker that's been turned from a casual freelancer into a small studio.

The claudemaxxing.org community uses a Minecraft metaphor: Claude is Steve, and you're outfitting him with diamond armor, an enchanted pickaxe, redstone contraptions, and a base of operations. Vanilla Claude is Steve in his underwear. Once you've maxxed him out, he can take on entire mines while you do something else.

### The 5 pillars

**1. Skills.** Reusable slash commands. You write the prompt once, you call it forever with `/proposal` or `/landing-page` or `/scout`. Skills load on demand, so they don't bloat every context window. Think of them as Claude's muscle memory. Lesson 3.2 covers them in depth.

**2. MCPs (Model Context Protocol servers).** External tools Claude can use. A Playwright server lets Claude control a real browser. A Notion server lets Claude read and write your Notion workspace. A GitHub server lets Claude file issues and PRs. These are Claude's hands reaching into the rest of your stack. Lesson 3.4.

**3. Autonomous loops (the Ralph pattern).** Setups where Claude runs in a loop — fix, test, repeat — without your supervision. You go to bed; Claude is still working. The closest thing to cloning yourself. Lesson 3.5.

**4. Verification (Chain-of-Verification, CoVe).** Pattern where Claude generates code, then critiques its own output, then patches it before showing you. Higher accuracy, fewer bugs in delivered work. It's Claude double-checking itself so you don't have to. Lesson 3.6.

**5. Persistent context (CLAUDE.md + project hygiene).** You already started this in Lesson 2.4. It's pillar #5 because none of the others work well without it — skills need to know who you are, MCPs need to know what they're working on, loops need guard rails.

That's the kit. You might be wondering why everyone isn't already running this setup.

### Why most freelancers don't do this

Three reasons:

1. **They don't know it exists.** They downloaded Claude Code, used it like a chatbot, and stopped exploring.
2. **It feels like extra work.** Setting up skills and MCPs takes a few hours up front. Most people prefer to "just start working."
3. **They don't realize the compounding.** Once you have 5 skills and 3 MCPs wired in, every task starts at 50% completion. The compounding is why the gap between maxxed and not-maxxed grows over time, not shrinks.

This is exactly why the window is open for you. The marketplace doesn't yet reward freelancers for Claude Maxxing — but it pays you the same as the unmaxxed competition for delivering work in a third of the time. That gap is your margin, and it's yours alone until the rest of the marketplace catches up.

### The realistic time investment

To get fully Claude-Maxxed:

- Module 3 (this module) = ~8-10 hours of focused learning + setup over 1-2 weeks.
- Your first 5 custom skills = another 5-10 hours over the following month.
- Your first MCP integrations = ~2-3 hours each.

Total: roughly **25-40 hours** to build the infrastructure that compounds forever.

What does that buy you? A typical Upwork project — landing page, scraper, simple automation — goes from a 4-6 hour job to a 1-2 hour job once you have the right skills and MCPs wired in. Apply that across 30 jobs/month and you're either earning 3x as much per hour or finishing your work by 11am every day. Or both.

### What "fully maxxed" looks like (preview)

By the end of Module 3 you'll have:

- A library of 5-10 custom skills (proposal generator, landing page builder, scraper template, etc.).
- 2-3 MCP servers installed and working (Playwright at minimum, plus one of Notion/Linear/Figma).
- A CLAUDE.md per project plus a global one with your identity.
- An understanding of when to run a Ralph autonomous loop.
- The CoVe verification pattern baked into your important builds.

And then in Module 6 you add:

- The scout agent (which uses everything above) running on a schedule.

That's a workshop. That's the unfair advantage.

### A small reality check

Not every job needs the full kit. A simple "make me a logo" gig doesn't need an autonomous loop and three MCPs. Maxxing is about having the kit available — you reach for what the job demands.

Also: this is freelance work, not a religion. If a skill or MCP isn't earning its keep, retire it. Pillar #6 (unspoken): **be ruthless about what stays in your stack.**

## The build step

No build this lesson. This is the framing — decide whether you're going to commit to the next 6 lessons or skim them. (Recommendation: commit.)

Then browse the Claude Maxxing site itself, briefly, to absorb the culture and the vibe: `https://claudemaxxing.org`. You don't need to install anything they recommend yet — the next lessons walk you through the specific pieces.

## Common traps

- **"This sounds overwhelming."** Take it in small bites. One skill, one MCP, one habit per week. By the end of month 3 your setup is unrecognizable from where you started.
- **"I'd rather just power through with prompts."** Sure — for now. The moment you're doing the same kind of job twice, you'll wish you had a skill for it. Build the skill the second time, save hours forever after.
- **"I'm worried about 'AI bloat' — too many tools."** Reasonable concern. Module 9.2 covers the monthly tune-up where you prune dead skills. Until then, default to adding more.

## Check yourself

1. Name the 5 pillars of Claude Maxxing.
2. Why isn't this standard practice yet?
3. What's the realistic time investment to get fully maxxed?

## Next lesson

→ [3.2 — Skills explained: reusable slash commands that load on demand](03-02-skills.md)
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
# 3.3 — Installing the core skill stack from Claude Maxxing

## Why this matters

You don't have to write every skill yourself. The claudemaxxing.org community has built a public stack covering meta-orchestration, autonomous loops, and verification — all open-source, all battle-tested. Installing them gives you superpowers in under 30 minutes without writing a line of code. This lesson walks you through it.

## What you'll learn

- The 6 skills from claudemaxxing worth installing.
- How to install them safely (and read what you're installing first).
- What to do if you'd rather build your own.
- How to test that each one actually works.

## The lesson

### A safety note first

You're about to run code from the internet. The Claude Maxxing skills are open-source (repo: `github.com/aaarnv/claude-skills`, discoverable via `claudemaxxing.org`) and widely used, but **always read what you're installing**. Skills are just markdown prompt instructions — readable by you, not compiled binaries — but a malicious skill could still ask Claude to do destructive things on your behalf.

The rule: before you install, open the repo in your browser, read the skill's markdown file, understand what it actually does. Trust comes from reading, not from popularity.

If you're at all uncomfortable with this, **skip to Lesson 3.7** — we'll teach you to write your own equivalents. You won't lose capability, just some community polish.

### The 6 skills, briefly

The current stack (verified at `github.com/aaarnv/claude-skills` on 2026-05-15):

**`/steve`** — the headliner. Takes a vague goal, generates a PRD (product requirements doc), bootstraps a plan, and runs an autonomous loop to build it. Good for "ship this end to end" workflows.

**`/steve2`** — newer variant of `/steve`. Same pipeline, different tuning. Check the repo for specifics — both are maintained.

**`/rnv`** — "Read and Verify." Wraps a request in a Chain-of-Verification loop: Claude writes something, audits its own output against docs and known patterns, then patches what it finds. Higher accuracy at the cost of latency. You'll use this one constantly.

**`/spidey`** — one-shot autonomous dev loop with UI verification. Good for "build me a UI feature" workflows where you want Claude to also visually verify the result via Playwright. Needs the Chrome DevTools MCP (Lesson 3.4) to work.

**`/wavybaby`** — meta-orchestrator. You describe what you want; it picks which other skills to run, in what order. Useful when you don't know which skill fits, or when a task spans multiple domains.

**`/herobrine`** — scheduled background agent runner. Uses macOS `launchd` or Linux `cron` to run Claude tasks on a schedule. You'll use this in Module 6 to automate your Upwork scout.

### How to install

Open Claude Code in a *separate* directory from your client work — somewhere safe like `~/claude-projects/learning/maxxing-install/`. You're about to install globally, so don't do this in a client project.

The repo publishes each skill as an installable unit. Here's the full set:

```
npx skills add aaarnv/claude-skills@rnv
npx skills add aaarnv/claude-skills@steve
npx skills add aaarnv/claude-skills@steve2
npx skills add aaarnv/claude-skills@spidey
npx skills add aaarnv/claude-skills@wavybaby
npx skills add aaarnv/claude-skills@herobrine
```

You don't have to install all of them at once. Recommended order: start with `/rnv` (immediate value, zero risk), then add others as you need them.

The `npx skills` tool copies the skill's markdown file into `~/.claude/skills/` — it's available next time you launch Claude Code, in any project.

### Verify the install

Restart Claude Code. Type `/` and look for the new commands — you should see `/steve`, `/rnv`, `/spidey`, `/wavybaby`, `/herobrine` in the autocomplete list.

Quick sanity check:

```
/help rnv
```

Should print what `/rnv` does. If you see "command not found," the install didn't stick — re-run the `npx skills add` command and watch for errors.

### Test each on something tiny

Don't trust the install blindly — test each skill on a throwaway task before you use it on client work.

**Test `/rnv`:**

```
/rnv Write a Python function that converts a CSV row into a dict. Verify by reading the Python csv docs.
```

You should see Claude write the function, critique it against the actual Python docs, then revise. This is the verification loop in action — you'll use this pattern constantly.

**Test `/steve`:**

```
/steve Build a simple personal weekly-planner app: a single HTML file with a 7-day grid where I can add notes per day, persisted in localStorage. No backend.
```

Claude should generate a plan, then start executing autonomously. Watch the loop work. Let it run for a minute or two, then interrupt with `Ctrl+C` if it's doing what you expect — no need to let it finish, you're just verifying the skill loads and runs.

**Test `/spidey`:** Skip for now — needs the Chrome DevTools MCP first (Lesson 3.4).

**Test `/herobrine`:** Skip for now — we'll use it in Module 6 to schedule the scout agent.

**Test `/wavybaby`:**

```
/wavybaby I have a job posting I want to apply to. Pick the best skills to use to evaluate fit and draft a proposal.
```

It should suggest a sequence — maybe `/scout` then `/proposal`. We haven't built those skills yet, but `/wavybaby` will at least show you what it would orchestrate. This is useful when you have a vague goal and don't know which skill fits.

### Updating the stack

The Claude Maxxing skills get periodic updates — bug fixes, new features, tuning. To update, re-run the `npx skills add` command for each skill you installed. The tool will overwrite the old version.

Schedule a check during your monthly tune-up (Lesson 9.2) so you don't fall behind.

## The build step

Three options. Pick one.

**Option A — Install the full stack.** Open the repo in your browser (`github.com/aaarnv/claude-skills`), read what each skill does, then run the install commands above in a fresh Claude Code session. Test each skill on a throwaway task before you use it on real work.

**Option B — Cherry-pick one.** Install only `/rnv` — lowest risk, highest immediate value. Skip the rest until you're comfortable with the pattern.

**Option C — Build your own equivalents.** Skip this lesson entirely and move to Lesson 3.7, where we teach you to write your own skills from scratch. You lose some community polish, but you keep full control. The rough equivalents:
  - Instead of `/steve`: manually run plan → verify → execute (patterns from Lessons 1.5 and 3.7).
  - Instead of `/rnv`: manually wrap big requests with "now critique what you just produced and fix it."
  - Instead of `/herobrine`: write your own cron job (Lesson 6.5).

Whichever you pick, **write down what you installed** in a note somewhere. Future you will thank present you when you can't remember which skills are installed or where they came from.

## Common traps

- **"Install script failed silently."** Re-run the command and actually read the error output this time. Or paste it into Claude and ask what broke — usually it's a missing dependency or permission issue.
- **"Skills installed but don't show in `/`."** Restart Claude Code. The skill index is cached on launch — a restart picks up the new files.
- **"My install added a bunch of stuff to my shell config."** The `npx skills` tool shouldn't touch your shell config, but if something did, check what changed (`git diff` if your dotfiles are in git, or just open `~/.zshrc` / `~/.bashrc`). If you don't like it, comment it out.
- **"I installed something I shouldn't have."** Delete the file from `~/.claude/skills/<skill-name>/`. Restart Claude. Gone. Skills are just markdown files in a known directory — nothing scary about uninstalling.

## Check yourself

1. What does `/rnv` do, briefly?
2. Where do installed skills live on your filesystem?
3. What's the "safer alternative" if you don't want to install third-party skills?

## Next lesson

→ [3.4 — MCP servers: giving Claude hands and eyes](03-04-mcps.md)
# 3.4 — MCP servers: giving Claude hands and eyes

## Why this matters

Skills tell Claude what to do. MCPs give Claude the *ability* to do it. An MCP (Model Context Protocol server) is a connector that exposes external tools — a real browser, a Notion workspace, a database, a design file — to Claude as callable functions. Once you have MCPs installed, Claude isn't limited to your filesystem; it can interact with the actual internet, your accounts, your tools. This is the moment Claude stops being a chatbot and starts being an operator with real reach.

## What you'll learn

- What MCP is and how it differs from a Skill.
- The 4 MCPs worth installing as a freelancer.
- How to install an MCP (general pattern + worked examples).
- The security implications and how to think about trust.

## The lesson

### What MCP is

MCP stands for **Model Context Protocol**. It's a standard for how AI tools (like Claude Code) talk to external services. Each MCP is a small program that exposes a set of tools (e.g., "open URL," "take screenshot," "search Notion") in a format Claude can call like built-in functions. Some MCPs run locally on your machine, others are hosted remotely by the service (Notion, GitHub, etc.).

When Claude sees an MCP is connected, it can invoke those tools as part of its work. So "go open this Upwork job and read the description" stops being a thing you do manually — it becomes a thing Claude does via the Playwright MCP.

### The 4 MCPs worth installing as a freelancer

**1. Playwright (browser automation).**

What it does: lets Claude open URLs in a real Chromium browser, click buttons, fill forms, take screenshots, read DOM content.

Why it matters: for any job involving a web interface — scraping, UI testing, automating a SaaS tool, taking screenshots for client deliverables — this is the workhorse.

**2. Filesystem (broader read).**

What it does: lets Claude read files outside the current project folder, with explicit scope rules.

Why it matters: useful for cross-project work and for pulling reference material from elsewhere. Optional — most beginners can skip.

**3. GitHub.**

What it does: lets Claude create issues, PRs, view repos, manage workflows on GitHub via the API.

Why it matters: when clients use GitHub (most technical clients do), Claude can interact with their repos as a real collaborator. Speeds up handoffs.

**4. One workspace MCP — Notion OR Linear OR Slack.**

What it does: lets Claude read/write your workspace tool of choice.

Why it matters: client communication and project notes often live in these. Connecting Claude means it can pull context from past sessions, write status updates, etc.

Don't connect all three — pick the one you already use heavily. If you don't use any of them yet, **skip this one** for now.

### How MCPs are installed

You register MCPs with Claude Code's built-in `claude mcp` CLI:

```
claude mcp add <name> <connection-details>
```

The command writes the config for you. Confirm with `claude mcp list` (outside Claude Code) or `/mcp` (inside Claude Code).

Where to find MCPs: the Anthropic Directory at **`claude.ai/directory`** has a browsable list of vetted connectors. Start there before searching npm.

The worked examples below show the two most common patterns: local servers (like Playwright) and remote HTTP servers (like Notion).

### Worked example: Playwright MCP (browser automation)

The official Playwright MCP is maintained by Microsoft. One command:

```
claude mcp add playwright -- npx @playwright/mcp@latest
```

That's it. Restart Claude Code, run `/mcp` to confirm Playwright shows up. The first time it runs, Playwright downloads a Chromium binary (~250 MB, one-time).

**Test:**

```
Use the Playwright MCP to open https://news.ycombinator.com and tell me the top 3 story titles.
```

Claude opens a real browser, navigates, scrapes the page, and replies with the titles. **The first time you see this, it feels like magic.** Because it kind of is.

**Optional environment variables** (set with `--env KEY=value` in `claude mcp add`):

- `PLAYWRIGHT_MCP_HEADLESS=true` — run without a visible browser window (recommended for scout-agent style use).
- `PLAYWRIGHT_MCP_BROWSER=chromium` — pick browser (chromium/firefox/webkit).

### Worked example: Notion MCP (remote HTTP)

Notion hosts an MCP server at `mcp.notion.com`. You don't install anything — you just register the URL:

```
claude mcp add --transport http notion https://mcp.notion.com/mcp
```

On first use, Claude Code triggers an OAuth flow via `/mcp` (you'll see a "click to authenticate" link). You sign in with Notion, approve the scopes, done.

Test: `Find my Notion page called "Project Plans" and summarize the first three bullets.`

### Inside Claude Code

To see status of all registered MCPs:

```
/mcp
```

It lists each server, tool count, and connection state. If a server shows "failed," that's where you start debugging.

### Security: MCPs see what you let them see

When you install an MCP, you're giving Claude (through it) access to that service. Some implications:

- **Browser MCPs** can navigate to any site. They could, in theory, read your logged-in sessions in that browser instance. Most run a fresh browser by default, but verify.
- **Account MCPs** (Notion, Linear) need credentials. Treat those credentials carefully. Use minimum-scope tokens — read-only when possible.
- **Database MCPs** can execute SQL. Read-only DB users are safer.

Two safety habits:

1. **Scope tokens narrowly.** Only the access Claude needs for what you're doing.
2. **Audit periodically.** Once a quarter, list installed MCPs and ask "do I still use this?" Remove ones you don't.

### What MCPs you don't need yet

Database MCPs (Postgres, MySQL), Figma, Stripe — all overkill for early freelance work. Install when a client job requires them, not before.

## The build step

Install the **Playwright MCP** at minimum. It's the highest-leverage one. Steps:

1. Look up the current install command at `https://docs.claude.com/en/docs/claude-code/mcp` (Anthropic occasionally updates the package and config format).
2. Install. Register. Restart Claude.
3. Verify: `/mcp` should list it.
4. Test:
   ```
   Open https://example.com using Playwright. Take a screenshot. Tell me what's on the page.
   ```

You should get a screenshot saved to your project folder and a textual description.

**Optional second install:** the MCP for your workspace tool (Notion / Linear / etc.) if you actually use one.

## Common traps

- **"`/mcp` says no MCPs installed but I installed one."** Restart Claude Code completely. Then check that `~/.claude/mcp.json` actually has the entry.
- **"Playwright wants to download Chromium and it's huge."** Yes, ~250MB. One-time. Let it.
- **"My Notion integration can't see anything."** You forgot to share the pages with the integration. Open a page → top-right menu → Connections → Add your integration.
- **"I gave the integration too many permissions."** Revoke and recreate. Tokens are easy to rotate.

## Check yourself

1. What does MCP stand for and what does it do?
2. Which single MCP is highest-priority for a freelancer to install first?
3. What's the security principle when scoping MCP tokens?

## Next lesson

→ [3.5 — The Ralph pattern: autonomous loops that work while you sleep](03-05-ralph-pattern.md)
# 3.5 — The Ralph pattern: autonomous loops that work while you sleep

## Why this matters

Most Claude usage is "ask, answer, ask, answer" — interactive. The Ralph pattern is the opposite: you give Claude a goal and let it loop on its own, fresh context every iteration, until the goal is done. People have used this to build entire programming languages, replace $50,000 contracts with $300 of API spend, and ship overnight work that would have taken weeks. It's powerful and a little dangerous — this lesson teaches the safe version.

## What you'll learn

What the Ralph pattern is and where the name comes from. The three ingredients you need to run a loop safely. When to reach for Ralph vs. when to stay interactive. And a practical example you'll run — a poker game built by an agent while you watch.

## The lesson

### The pattern

Named after a blog post by Geoffrey Huntley titled "Ralph Wiggum as a software engineer" (Simpsons reference — Ralph being naive but persistent). The core idea:

1. You write a goal in a file (e.g., `prompt.md`).
2. A script runs Claude with that prompt.
3. When Claude exits — done or stuck — the script restarts Claude with a fresh context window and the same prompt.
4. Claude reads the state of the project (the files Ralph last left), figures out what's next, and continues.
5. Loop until the goal is done or you stop it.

The trick is that **state lives in files, not in conversation history**. So every loop iteration is "fresh brain, but same project on disk." No context rot. No drift. Infinite stamina.

### The three required ingredients

Three things make a Ralph loop work.

First, **a clear goal file**. Specific and verifiable. "Build me an app" is too vague — Claude will wander. "Build a CLI tool that takes a CSV of leads and outputs an enriched CSV with each company's LinkedIn URL, using the Apollo API, and writes tests" is much better. The more concrete, the less drift.

Second, **a way to relaunch Claude on exit**. This is a small shell script — watches for Claude's exit, restarts it. Or just a `while` loop. We'll write one in a minute.

Third, **a way to know when to stop**. Either a max-iterations counter (we'll use this), a "STOP" marker file the agent writes when it's done, or your finger on `Ctrl+C` when you check on it. Without this, the loop runs forever or until you run out of API credits.

### The safety rules

Ralph loops use `--dangerously-skip-permissions` (remember lesson 2.5). That means full yolo — Claude can write, delete, run anything. So you need guardrails.

Run only inside a git repo where every iteration's diff is reviewable and you can always `git reset --hard` if it goes sideways. Commit before you start the loop — that's your "known good" state. Run in a folder you can afford to lose, not your client production code.

Set a max iteration count. 50 is a reasonable cap for most tasks; 20 is plenty for experiments. And don't actually leave it overnight on iteration 1 — watch a few iterations live first, then walk away for an hour. You want to see it handle a mistake or two before you trust it unsupervised.

For serious runs — anything that touches real APIs or costs more than $10 — use a sandboxed environment like Vercel Sandbox, Docker, or a VM. That's module-level work, not this lesson, but you'll see it in practice when we build the scout agent in Module 6.

### A minimal Ralph script

A pure-bash version (Mac / WSL):

```bash
#!/bin/bash
# ralph.sh

MAX_ITERS=20
COUNT=0

while [ $COUNT -lt $MAX_ITERS ]; do
  COUNT=$((COUNT + 1))
  echo "=== Iteration $COUNT ==="

  # Check for a STOP marker
  if [ -f ./STOP ]; then
    echo "Found STOP file. Exiting."
    break
  fi

  # Run Claude with the prompt
  claude --dangerously-skip-permissions < prompt.md

  # Optional: commit after each iteration so progress is preserved
  git add -A
  git commit -m "ralph iter $COUNT" || true

  sleep 5
done

echo "Ralph stopped after $COUNT iterations."
```

The prompt file (`prompt.md`) might look like:

```
You are working on [goal]. Read the project state from CLAUDE.md and any progress files. Continue from where the previous iteration left off. If the goal is fully met, write 'STOP' to a file named ./STOP and exit. Otherwise, make as much progress as possible this iteration, then exit cleanly.
```

You launch with `bash ralph.sh` and walk away (briefly).

### When to use Ralph

Reach for Ralph when the task is well-defined and verifiable, with clear sub-tasks that can be tackled incrementally. The kind of work where interactive iteration would be too slow — a huge codebase, 30 similar files that all need the same change, a tedious migration. You know what done looks like; you just don't want to babysit every step.

Don't use Ralph when the task requires constant creative direction (like subtle UX polish), or when you haven't tested it interactively first to see if your prompt actually works. And definitely not on production code, at least not until you've run Ralph on a dozen experiments and trust your instincts on when it's safe. Cost is the other check — if the loop could balloon to $100 without a clear stopping condition, rein it in first.

A quick note on cost. Ralph loops consume Claude usage. On Claude Max 5x ($100/mo), you can run modest loops occasionally without worry. On the API ($5–$15 per million tokens, varies by model), a long Ralph run can hit $20–$100 quickly if you're not watching. Set a max iteration count, check the output every few iterations, and watch `/cost` if you're using Claude Code interactively.

For the scout agent you'll build in Module 6, we'll use very short Claude invocations on a cron schedule — not a full Ralph loop — so costs stay in the $1–$5/month range. Ralph is powerful, but you don't need it for everything.

### Variant: short loops with checkpoints

Instead of one giant Ralph run, most people do **short loops with manual checkpoints**. Run 5 iterations, then stop. Review what's been built, commit, update the prompt with any course corrections, then run 5 more iterations. Repeat until done.

This is what actually happens in practice. Pure-autonomous overnight runs make great demos, but hybrid is the norm. You get the speed of automation with the steering of interactive work.

## The build step

Set up a small Ralph loop on something you don't care about. Here's a safe, fast example:

```
Build a static HTML poker game where I can play heads-up against the computer. Goal: it runs in the browser, has a deck, deals cards, lets me bet, decides who wins. No persistence, no backend, plain HTML/CSS/JS only.
```

New folder: `~/claude-projects/learning/ralph-experiment/`. Run `git init`. Create `prompt.md` with the goal above plus the Ralph instructions from the minimal script section. Create `ralph.sh` with the script above and make it executable: `chmod +x ralph.sh`. Double-check you have nothing important in the folder, then run: `bash ralph.sh`.

Watch the first 3–5 iterations live. If it's going well, let it run another 5–10 with occasional check-ins. Stop when there's a working poker game or the iterations cap out.

Then `git log --oneline` to see how many commits Ralph made. Open `index.html` in your browser to see the result. This experiment teaches you one thing: yes, this actually works.

## Common traps

**"Ralph went off the rails and ate $40 of API credits."** Set a max iteration count. Watch the first few iterations before walking away. Use the Max subscription for early experiments, not the API — you want a fixed monthly cap while you're learning this.

**"Ralph keeps making the same mistake."** It probably can't see why. Update the prompt with explicit guidance, or add a verification step that surfaces the error.

**"Ralph 'finished' but nothing works."** Add a verification step to the prompt: "Before declaring done, open the file in a browser, take a screenshot, confirm the poker game runs without errors." Make "done" concrete, not vibe-based.

**"I want to run Ralph on a client project."** Don't, yet. Use it for experiments and your own internal tools first. Once you trust it — after a dozen successful runs — you can use it cautiously on client work. Always in a branch, always with frequent commits, always reviewable.

## Check yourself

1. Why is "state lives in files, not conversation" the key to the Ralph pattern?
2. What are the 3 required ingredients for a Ralph loop?
3. What's the difference between pure-autonomous Ralph and "short loops with checkpoints"?

## Next lesson

→ [3.6 — Chain-of-Verification (CoVe): how to make Claude double-check itself](03-06-cove.md)
# 3.6 — `/verify` and Chain-of-Verification: making Claude double-check itself

## Why this matters

Claude hallucinates confidently. Most of the time it doesn't matter — you'll catch the error before shipping. But in a few specific situations, the hallucination is silent: the code *looks* right, *runs* in your test, and then breaks at the client's site. The fix is one extra step: ask Claude to audit its own output against the actual docs before you ship.

## When to use `/verify`

Use it when shipping code that involves any of these:

- **API integrations** — Claude invents method names, parameter shapes, and auth headers. Verifying against the live docs catches this.
- **Cryptographic / signature verification** — wrong hash algorithm or canonicalization fails silently in tests, accepts forged input in production.
- **Specific library APIs** — Claude confuses similar libraries (`requests` vs `httpx`, AWS SDK v2 vs v3) and outputs plausible-looking-but-wrong code.
- **Anything involving money or PII** — the cost of a hallucination is real.

Don't bother for: brainstorming, copy editing, code that's purely your own logic, throwaway scripts, anything you'll test yourself in 30 seconds.

## How to use it

Pick your flavor.

**1. Inline in any prompt** — tack one line on the end:

```
[your request]

Before finalizing, list the 5 most important factual claims in your answer. Rate confidence 1-10 on each. For anything under 8/10, actually verify against the relevant docs. Then revise.
```

**2. The `/verify` skill** (from Claudemaxxing's `/rnv`, or write your own) — wraps the above into a slash command so you don't retype it:

```
/verify Write a Python script that uses the Stripe API to list all customers, paginated, with retry on rate-limit errors.
```

Same behavior. Use whichever you'll actually remember to run.

If you didn't install `/rnv` and want a permanent version, here's the full skill — save it as `~/.claude/skills/verify.md`:

```markdown
---
name: verify
description: Wrap a request in a verification loop. The model produces a draft, audits its factual claims against live docs, then emits a corrected final answer.
---

# Verify

For the user's request:
1. Produce a first-draft answer.
2. List the testable claims. For each: claim, confidence (1-10), how to verify.
3. Actually verify anything under 8/10 confidence by reading the relevant docs or running the code.
4. Produce the final answer.
5. End with: "Verified: [...]. Still uncertain: [...]."

Be ruthless about confidence. "Probably correct" is 6, not 9. If you can't verify a weak claim, soften the language in the final answer.
```

## What it costs

CoVe roughly doubles your response time and burns more tokens — Claude has to draft, audit, lookup docs, then re-draft. Worth it when you're shipping API code or handling money. Overkill for throwaway scripts and brainstorming.

## What it doesn't fix

- **Things that don't have public docs to verify against** — proprietary APIs, your client's internal systems, undocumented edge cases. If you've got the docs, drop them in the project folder and Claude will read them. If you don't, CoVe can't help.
- **Subtle logic bugs** — CoVe checks factual claims, not whether your algorithm is correct. Tests still matter.
- **Bad prompts** — if your initial request was vague or contradictory, the verification can't rescue it. Re-prompt.

## The build step

Run the same request twice. Once vanilla, once with `/verify`:

```
Vanilla:
Write a Python function that uses the Stripe API to list all subscriptions for a customer, including expanded line items.

Then `/clear` and:

/verify Write a Python function that uses the Stripe API to list all subscriptions for a customer, including expanded line items.
```

Read both outputs. Note where the verification version corrected something. The diff is usually small but load-bearing — exactly the kind of detail that would have wasted a client's afternoon.

## Common traps

- **Verifying everything.** Slow and unnecessary. Reserve this for the 4 categories above — API code, crypto, library calls, money/PII. Don't verify your README edits.
- **Trusting the verification.** Claude can still hallucinate the audit itself. Pair `/verify` with actually running the code before you ship. Belt + suspenders.
- **The final answer buried under audit notes.** Sometimes the corrected code ends up below three paragraphs of methodology. Tell the skill: "Put the corrected final answer first, audit notes after."

## Check yourself

1. Name the 4 categories where `/verify` is worth using.
2. What's the one-line addition you can tack onto any prompt to get the verification effect?
3. Why isn't `/verify` a substitute for tests?

## Next lesson

→ [3.7 — Writing your own first skill (and adding it to your stack)](03-07-writing-your-own-skill.md)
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
