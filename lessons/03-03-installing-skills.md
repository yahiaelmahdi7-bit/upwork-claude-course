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
