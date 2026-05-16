# 2.3 — Files, folders, and projects: how Claude Code thinks about your computer

## Why this matters

Most beginners stuff every project into the same folder, lose track of what's where, and end up with a mess that Claude can't navigate. A 5-minute habit — one project = one folder = one Claude session — saves hundreds of hours over a year. Let's build that habit now.

## What you'll learn

- The "one project, one folder" rule and why it matters.
- How to organize your computer so Claude has a clear view.
- A recommended folder structure you'll use forever.
- Why dot-files matter (`.git`, `.gitignore`, `.env`).

## The lesson

### The rule: one project, one folder

A "project" in Claude-land is anything you're working on as a unit. A client landing page. The scout agent we'll build in Module 6. Your portfolio site. Each of these gets its own folder.

When you `cd` into a project folder and start `claude`, Claude treats that folder as its entire world. It can read every file in it, write new files, edit existing ones. But it can't see anything outside that boundary.

This containment gives you two things:

1. **Safety.** Claude can't accidentally touch files in some other project.
2. **Context.** Claude sees only what's relevant to this work. No noise from unrelated code.

### Recommended folder structure

Here's the structure I'd put in place today, before you build anything else:

```
~/claude-projects/
  ├── 01-portfolio/                ← your own portfolio site
  ├── 02-scout-agent/              ← the Upwork scout (Module 6)
  ├── clients/
  │   ├── 2026-05-acme-landing/    ← one folder per client job
  │   ├── 2026-05-bob-scraper/
  │   └── ...
  ├── learning/                    ← throwaway experiments
  │   ├── 2026-05-15-tried-mcp/
  │   └── ...
  └── templates/                   ← reusable starting points
      ├── landing-page-template/
      └── scraper-template/
```

A few principles in there:

- **Top-level numbered for your own projects** (01-, 02-) so they sort.
- **`clients/` folder, then date-prefix each job.** You get a chronological timeline you can scan at a glance.
- **`learning/` for experiments.** Everything you build to practice goes here. Frees you up to throw things away without guilt.
- **`templates/` for reusable starting points.** When you've built three landing pages, save a generalized one as a template. Next job starts at minute zero.

This structure scales from 1 client to 100. You won't outgrow it — I'm still using the same shape I set up in 2019.

### What goes inside a project folder?

A typical project folder for a landing-page job might look like:

```
2026-05-acme-landing/
  ├── CLAUDE.md          ← project brief Claude reads automatically
  ├── README.md          ← human-readable summary
  ├── index.html         ← the actual deliverable
  ├── style.css
  ├── assets/
  │   └── logo.png
  ├── notes/
  │   └── client-call-transcript.md
  ├── .gitignore         ← tells git which files to skip
  └── .git/              ← git's version history (invisible normally)
```

You don't need every one of these for every project. Start small, grow naturally.

### Dot-files: what they are and why you'll see them

Anything starting with `.` is hidden by default. The terminal won't show them with `ls` unless you add `-a`. Your file manager might hide them too.

Important ones you'll encounter:

- **`.git/`** — where git stores all your version history. Don't edit its contents directly. Just know it's there.
- **`.gitignore`** — a text file listing things git should ignore (secret keys, build artifacts, etc.).
- **`.env`** — environment variables and secrets (API keys, passwords). Should always be in `.gitignore` so it never gets pushed to GitHub.
- **`CLAUDE.md`** — actually NOT a dot-file (no dot), but functionally similar — a config file Claude reads automatically. Visible by design.

### Where NOT to put your projects

- **Desktop.** Desktops accumulate clutter. You'll lose things.
- **Downloads.** Same problem — it's a dumping ground, not a filing system.
- **iCloud Drive (Mac).** iCloud sync mid-edit can corrupt files, especially `.git/` folders. Keep dev work outside iCloud.
- **OneDrive (Windows).** Same corruption risk from background sync.
- **Network drives.** Slow + file-locking issues.

Keep projects in a plain local folder under your home directory (`~/`). Fast, safe, no sync weirdness.

## The build step

Set up your folder structure now. Just run:

```
mkdir -p ~/claude-projects/{01-portfolio,02-scout-agent,clients,learning,templates}
cd ~/claude-projects
ls
```

You should see all 5 folders. Empty, but ready.

Now move your existing `first-project` from Lesson 0.6 into `learning/`:

```
mv ~/claude-projects/first-project ~/claude-projects/learning/2026-05-first-claude-session
```

Confirm it's there:

```
ls ~/claude-projects/learning/
```

You've just done your first folder cleanup. Welcome to organized life.

## Common traps

- **"I'll just keep one big folder for everything."** You'll regret it by month 2. Multiple folders is free — use them.
- **"I want a nested structure six levels deep."** Resist. Three levels deep is the max for anything you want to find without archaeology.
- **"Should I use spaces in folder names?"** No. Use hyphens or underscores. Spaces break some scripts and are annoying to type in the terminal. `2026-05-acme-landing` good. `2026 05 Acme Landing` bad.

## Check yourself

1. Why is "one project, one folder" a rule worth following?
2. What goes in `templates/` vs `clients/`?
3. Why shouldn't you put projects in iCloud Drive?

## Next lesson

→ [2.4 — CLAUDE.md — teaching Claude about your project once, forever](02-04-claude-md.md)
