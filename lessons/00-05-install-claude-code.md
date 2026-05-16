# 0.5 — Installing Claude Code on Mac or Windows

## Why this matters

This is the lesson where it stops being theory. By the end of this lesson, you have Claude Code running on your computer, logged into your Anthropic account, ready to build things. Take it slow. Read each step before you do it. There's no rush.

## What you'll learn

- The 2026 install paths for Claude Code (native installer is now the recommended default — no Node.js required).
- Mac, Windows (3 options), and Linux paths.
- How to log in and confirm it works.
- The CLI flags worth knowing on day 1.
- What to do if something breaks.

## The lesson

As of 2026, Anthropic ships a **native installer** for Claude Code — no Node.js required, auto-updates in the background. The old npm-package path still works, but you don't want it unless you have a specific reason.

The authoritative source is `code.claude.com/docs/en/quickstart`. If anything below drifts, that page wins.

---

### Path A: macOS

**Open Terminal.** `Cmd+Space`, type "Terminal", press Enter.

**Option A1 — Native installer (recommended).** One command:

```
curl -fsSL https://claude.ai/install.sh | bash
```

This installs the `claude` binary and sets it up to auto-update. No Homebrew or Node.js needed.

**Option A2 — Homebrew (if you already use Homebrew).**

```
brew install --cask claude-code
```

Two casks exist: `claude-code` (stable channel, ~week behind, skips releases with major regressions) and `claude-code@latest` (latest channel, ships immediately). For most users, `claude-code` is right. Homebrew installs do NOT auto-update — run `brew upgrade claude-code` periodically.

**First run:**

```
claude
```

It will ask you to log in. Type `/login` if not prompted automatically. A browser opens; you approve with the same Anthropic account that has your Max subscription. Back in the terminal, you'll see the Claude Code welcome screen.

---

### Path B: Windows

You now have three options, and WSL is no longer required. Pick whichever feels most natural.

**Option B1 — Native installer in PowerShell (recommended).**

Open PowerShell. Run:

```
irm https://claude.ai/install.ps1 | iex
```

That's it. The installer sets up `claude` and auto-updates it. **Recommended:** also install [Git for Windows](https://git-scm.com/downloads/win) so Claude Code can use Bash for shell operations. If Git for Windows isn't installed, Claude Code falls back to PowerShell as the shell.

**Option B2 — WinGet.**

```
winget install Anthropic.ClaudeCode
```

(WinGet installs don't auto-update; run `winget upgrade Anthropic.ClaudeCode` periodically.)

**Option B3 — WSL2 (the old recommended path, still works).**

If you already use WSL2 or you want a fully Linux-style dev environment:

```
wsl --install
```

Then inside Ubuntu:

```
curl -fsSL https://claude.ai/install.sh | bash
```

WSL is still a great choice if you'll be doing a lot of Linux-shell work (which most of the scout/scraper projects in this course assume). Native Windows works fine too — pick what suits you.

**First run** (any path):

```
claude
```

Log in via `/login` when prompted. Browser opens, approve, you're in.

---

### Path C: Linux

If you're on Linux you probably already know what you're doing. Native installer:

```
curl -fsSL https://claude.ai/install.sh | bash
```

Or with `apt`, `dnf`, or `apk` (Debian, Fedora, RHEL, Alpine) — see the [setup docs](https://code.claude.com/docs/en/setup) for the specific package manager commands.

---

### What you should see

After login, your terminal shows the Claude Code welcome screen with your session info and recent conversations. Type `/help` to see all commands. Type `hi` and press Enter to get a first response. That's it — you're running Claude Code locally.

A few CLI flags worth knowing now (you don't need to memorize these):

- `claude -p "your question"` — one-off query, prints the answer, exits. Useful in scripts (the scout agent uses this).
- `claude -c` — continue the most recent conversation in the current directory.
- `claude -r` — resume a specific past conversation (interactive picker).
- `/exit` or `Ctrl+C` twice to leave Claude Code.

## The build step

Get Claude Code installed and running. Confirm by typing `hi` and getting a response. Then type `/exit` to leave. That's the whole build step.

You don't need to do anything else with it yet — Lesson 0.6 is your first real conversation.

## Common traps

- **"`claude` command not found" after install.** Close and reopen your terminal so the shell picks up the new `PATH` entry.
- **Native installer asks for permissions you don't want to grant.** Read the script first: `curl -fsSL https://claude.ai/install.sh -o install.sh`, open `install.sh`, review, then run `bash install.sh`. The maintainer's reputation for safety is solid but verifying yourself is free.
- **PowerShell vs. CMD confusion on Windows.** If you see `'irm' is not recognized`, you're in CMD, not PowerShell — switch. If you see `The token '&&' is not a valid statement separator`, you're in PowerShell when CMD was expected — switch the other way. Your prompt shows `PS C:\` for PowerShell, plain `C:\` for CMD.
- **Login won't complete in the browser.** Make sure you're logged into the right Anthropic account in your browser (the one with the Max 5x subscription). Log out of any other AI accounts in that browser if there's confusion.
- **"I want to use Cursor / VS Code instead."** Claude Code is also available as a VS Code or JetBrains extension. Both use the same underlying tool. For this course we teach the terminal CLI because it's the most flexible and the scout-agent code uses it directly. You can add IDE integration later if you want both.
- **"My company blocks `curl | bash`."** Use Homebrew (Mac), WinGet (Windows), or apt/dnf/apk (Linux) instead.

## Check yourself

1. What's the command to start Claude Code?
2. What's the command to exit it?
3. What's the difference between the native installer (auto-updating) and a package-manager install (manual updates)?

## Next lesson

→ [0.6 — Your first conversation with Claude Code](00-06-first-conversation.md)
