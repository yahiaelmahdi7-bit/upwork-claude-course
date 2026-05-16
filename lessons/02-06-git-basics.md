# 2.6 — Git in one page: saving your work without breaking it

## Why this matters

Git is a time machine for your project. Every time you save a "version," you can rewind to it later. This is what lets you take risks (try a refactor, let Claude yolo, experiment) without fear. If anything breaks, you roll back. Without git, you live in fear of breaking things. With git, you ship faster because the floor is set.

## What you'll learn

- What git is, in plain English.
- The 5 commands you'll use 95% of the time.
- How to push your work to GitHub for free backups + a portfolio.
- The two failure modes you'll hit and how to recover.

## The lesson

### What git is

Git is a program that takes snapshots of your project folder. Each snapshot is called a **commit**. You can have hundreds of commits in a project. Each commit has:

- A unique ID.
- A message you wrote ("added contact form," "fixed footer bug").
- The exact state of every file at that moment.

You can travel between commits. Roll back. Branch off. Compare. It's how every developer in the world manages code, and it's how Claude Code expects to work.

For our purposes, git does three big things:

1. **Saves versions** so you can roll back when something goes wrong.
2. **Tracks what changed** so you can review Claude's edits before committing.
3. **Backs up to GitHub** so you have a copy if your laptop dies.

### Install git (if needed)

**Mac:** Already installed if you ran the Homebrew setup in 0.5. Otherwise: `brew install git`.

**WSL Ubuntu:** `sudo apt install -y git`.

Confirm: `git --version` should print a version.

### Configure git once

Tell git who you are (only need to do this once per machine):

```
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

Use the email tied to your GitHub account. This becomes part of commit history.

### The 5 commands you'll use

**`git init`** — start tracking this folder with git.
Run once per project. Creates a hidden `.git/` folder.

**`git status`** — what's changed since the last commit.
Shows which files are new, modified, or deleted. Read this constantly.

**`git add <file>`** — stage a file for the next commit.
`git add .` stages everything in the current folder.

**`git commit -m "message"`** — save a snapshot with a description.
Always write meaningful messages. "fix" is bad. "fix: contact form was missing email field" is good.

**`git log`** — show the history of commits.
`git log --oneline` for a compact view.

That's it. 95% of your daily git use.

### The full beginner workflow

In a new project folder:

```
git init
# ...do work...
git status                      # see what changed
git add .                       # stage everything
git commit -m "initial setup"   # save snapshot
# ...more work...
git status
git add .
git commit -m "added landing page"
# ...etc
```

Commit often. After every meaningful chunk of work — a feature added, a bug fixed, a chapter finished. Not after every keystroke, but more often than you think.

A good rule of thumb: **if you'd be sad to lose this 30 minutes of work, commit.**

### Connecting to GitHub

GitHub stores your git history online. It's free for personal projects.

**Setup once:**
1. Go to `github.com`, sign in.
2. Click the `+` icon in top-right, "New repository."
3. Name it (e.g., `my-portfolio`). Make it Public or Private.
4. **Do NOT initialize with a README** — leave it empty.
5. After creating, GitHub shows you commands. Copy them.

**Connect your local project:**

```
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
```

First time you push, GitHub will ask for credentials. Use a **personal access token** (Settings → Developer Settings → Personal Access Tokens → Generate) as your password.

**After first push:**

```
git add .
git commit -m "my changes"
git push
```

That's it. Your code is now backed up online.

### Rolling back

Things will break. Here's how you recover.

**"I want to undo the last commit but keep my changes."**

```
git reset --soft HEAD~1
```

The commit is undone, your changes are still in the folder.

**"I want to nuke uncommitted changes and go back to the last commit."**

```
git checkout .
```

Or, more aggressively:

```
git reset --hard HEAD
```

⚠️ This deletes uncommitted work. Only use when you're sure.

**"I want to see what changed since the last commit."**

```
git diff
```

Shows a colored diff: red lines removed, green lines added.

**"I broke everything 3 commits ago and want to time-travel."**

```
git log --oneline
# Find the commit ID you want, e.g., abc1234
git checkout abc1234
```

You're now at that point in history. To stay there as your new state, branch off; to go back to latest:

```
git checkout main
```

### `.gitignore` — files git should ignore

A text file at the root of your project. Each line is a pattern. Common entries:

```
node_modules/
.env
.DS_Store
*.log
dist/
build/
```

You always want `.env` in here. Always. Never let secrets get committed.

Create it:

```
touch .gitignore
```

Then edit it (e.g., `code .gitignore`) and paste a starter set.

### How this pairs with Claude

The workflow:

1. Commit before letting Claude do big edits.
2. Let Claude work.
3. `git diff` to review what Claude actually changed.
4. If it's good, commit. If not, `git checkout .` to throw it away and try again.

This is what makes Accept Edits and yolo mode safe to use. Every change is reversible.

## The build step

Pick a project folder (e.g., your portfolio). Run:

```
cd ~/claude-projects/01-portfolio
git init
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".DS_Store" >> .gitignore
git add .
git commit -m "initial project setup"
git log --oneline
```

You should see one commit in the log. Welcome to git.

Now connect it to GitHub:

1. Create an empty repo on GitHub called `my-portfolio` or whatever.
2. Follow the connect-and-push steps above.

Once it works, **make a change, commit, push.** Go look at GitHub. Your change is there.

This loop — change, commit, push — is the rhythm of every development project from here on.

## Common traps

- **"I forgot to `git init` before I started working."** No problem. Init now. Everything in the folder is "new" and gets committed as one big initial state.
- **"My commit messages are all 'updated stuff.'"** Yes, that's the universal beginner mistake. The future you who needs to debug something will hate present you. Take 10 seconds and write what changed.
- **"I committed `.env` by accident."** Ugh. You have to rewrite history. Ask Claude: "Help me remove .env from git history." Then **change every secret in that file** because it's been exposed.
- **"Push failed: rejected."** Means your local is behind GitHub's version. Pull first: `git pull --rebase origin main`. Then push again.

## Check yourself

1. What does `git commit` actually save?
2. Why is `.gitignore` important — and what must always be in it?
3. What's the rollback command for "throw away uncommitted changes"?

## Next lesson

→ [2.7 — Reading errors without panicking](02-07-reading-errors.md)
