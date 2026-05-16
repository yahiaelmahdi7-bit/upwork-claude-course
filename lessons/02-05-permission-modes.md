# 2.5 — Permission modes: auto-accept, ask, and when to actually trust Claude

## Why this matters

By default, Claude Code asks before doing anything — every file edit, every command, every web fetch. Safe but slow. There are faster modes that let Claude work autonomously. Knowing when to use which mode is the difference between "Claude makes me approve 90 prompts in an hour" and "Claude builds a feature while I go make coffee."

## What you'll learn

- The 3 permission modes you'll use day-to-day.
- When to use each one.
- The "danger zone" mode and the only scenarios it's appropriate for.
- How to set defaults so you're not constantly toggling.

## The lesson

### The 3 modes you'll actually use

**1. Ask (default).** Claude proposes every action. You hit Enter to approve. Use this when:
- You're feeling out what Claude will try in a brand new session.
- You're working in client production code and want a sanity check before each change.
- You don't 100% trust where Claude is going.

**2. Accept Edits.** Claude can edit files in the project without asking, but still asks for commands and web fetches. This is where you spend most of your time mid-build — you've established the direction, Claude is iterating on files, and you don't need to approve every comma placement.

Toggle with `Shift+Tab` inside Claude Code.

**3. Plan mode.** Claude can read files and plan, but cannot edit or run anything until you approve the plan. Use this for big tasks where you want to see the strategy before any work begins — Claude shows you what it *would* do, you say yes or redirect, then it executes.

Toggle with `Shift+Tab` (cycles through modes).

Look at the visible indicator in the Claude Code UI before you start a big task. It'll show the current mode — usually a small label like "ask" or "auto-accept" at the bottom of the window.

### The danger zone: `--dangerously-skip-permissions`

When you start Claude with this flag:

```
claude --dangerously-skip-permissions
```

Claude does **everything** without asking. Edits files. Runs commands. Installs packages. Calls APIs. All silent. All trusted. Claudemaxxing.org calls this "yolo mode," and the name fits — it's how autonomous loops work, because you can't have a 6-hour Ralph loop if Claude is waiting for permission every 90 seconds.

**When it's appropriate:**

- Inside a **sandboxed** environment (a Docker container, a VM, an isolated cloud sandbox).
- For the Ralph autonomous loops we cover in Lesson 3.5.
- For the scout agent in Module 6 (running on a schedule).
- For throwaway experiments in `~/claude-projects/learning/` where you don't care if files get nuked.

**When it's never appropriate:**

- In your real client project folders. Don't.
- In any folder containing things you can't lose.
- On a machine where Claude can reach the rest of your filesystem (Mac/WSL aren't sandboxed).

Even within autonomous loops, smart freelancers run them inside a **git repo** (Lesson 2.6) so every change is recoverable. The danger of yolo mode is bounded by git's ability to roll back.

### How to set defaults

Most people don't bother with permanent defaults — they just toggle live with `Shift+Tab` as they work. But if you want to see or change your settings:

- `/config` shows your current settings.
- `Shift+Tab` cycles through Ask → Accept Edits → Plan → Ask.
- You can edit `~/.claude/settings.json` to set permanent defaults.

The standard pattern: start in **Ask** mode, toggle to **Accept Edits** mid-task once you're confident in the direction.

### What "approving" actually approves

When Claude asks to run a command, look at the command. Read it. Don't reflexively press Enter just because Claude proposed it.

Safe approval: `npm install lodash`. You know what this does.

Suspicious approval: `rm -rf ~/important-folder`. Do NOT approve this even by accident. Hit `n` or Escape.

Claude is usually right but isn't infallible. Reading commands takes 5 seconds and saves catastrophes.

### Sandboxes (a peek ahead)

Eventually you'll want to run Claude in something more isolated than your laptop — especially for autonomous loops. Options:

- **Docker container** — sandboxed environment on your machine.
- **Vercel Sandbox** — cloud sandbox built specifically for AI agent execution.
- **A separate user account on your laptop** — lighter isolation.
- **A throwaway VM** — heaviest isolation.

We won't cover sandbox setup in this course beyond the concept. For Module 6's scout agent, we'll keep it simple and run locally with safety limits.

## The build step

Open Claude Code in your portfolio folder. Run through the cycle:

1. `Shift+Tab` once. Look at the indicator — you should be in Accept Edits mode now.
2. Ask Claude to: `add a contact section to index.html with my email address`. Watch it edit the file without asking. (It'll still ask for any commands.)
3. `Shift+Tab` again. You're in Plan mode.
4. Ask Claude to: `add an FAQ section.` Claude proposes a plan but doesn't execute. Read the plan. Say "looks good, do it" — now Claude executes.
5. `Shift+Tab` to cycle back to Ask.

You've now used all 3 modes and felt the difference. That muscle memory is more useful than knowing the theory.

## Common traps

- **"I'll just yolo everything from day one."** No. Wait until you have git and a habit of reviewing diffs. Yolo mode + no git = potential for tears.
- **"Approving everything is slow."** Yes — that's why Accept Edits exists. Toggle into it mid-build.
- **"Claude did something I didn't expect."** Hit `Ctrl+C` to stop. Read what happened. Revert with git (next lesson). Lower the trust level.
- **"Where's the indicator that shows the mode?"** Bottom of the Claude Code UI — usually a small label like "auto-accept" or "plan." If you can't find it, run `/config`.

## Check yourself

1. What does `Shift+Tab` do inside Claude Code?
2. When is `--dangerously-skip-permissions` actually appropriate?
3. Why does running yolo mode inside a git repo bound the risk?

## Next lesson

→ [2.6 — Git in one page: saving your work without breaking it](02-06-git-basics.md)
