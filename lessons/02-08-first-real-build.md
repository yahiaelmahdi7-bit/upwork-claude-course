# 2.8 — Your first real build: a personal landing page in 30 minutes

## Why this matters

This is the lesson where it gets real. You're going to use everything from Modules 0-2 to build an actual landing page for yourself. It serves three purposes: (a) you experience the full Claude Code workflow, (b) you produce something you'll genuinely use (your portfolio URL goes in your Upwork profile), and (c) you stop feeling like a beginner. By the end of this lesson, you've shipped a thing.

## What you'll learn

- The end-to-end Claude Code workflow on a real project.
- How to brief Claude well at the start of a build.
- How to iterate efficiently (use the Iterator pattern from 1.5).
- How to deploy a static site for free.
- How to feel the difference between "watching tutorials" and "shipping."

## The lesson

### The brief: what you're building

A one-page personal portfolio:

- Hero with your name, what you do, a "Hire me on Upwork" button.
- A short "What I build" section (you'll list 3-5 things even if hypothetical — landing pages, scrapers, AI automations, etc.).
- A short "Recent work" section (we'll fill this with placeholders for now; you'll swap real projects in after Module 4).
- A contact section with your email + LinkedIn + Upwork URL.
- Clean, modern design. Mobile-friendly.
- Plain HTML/CSS. No JS. No frameworks. Easy to host.

By the end, this is deployed to a live URL you can put on your Upwork profile.

### Step 1 — Set up the project (5 min)

```
mkdir -p ~/claude-projects/01-portfolio
cd ~/claude-projects/01-portfolio
git init
echo ".DS_Store" > .gitignore
claude
```

In Claude:

```
/init
```

It scans the empty folder, asks questions, and creates a starter `CLAUDE.md`. Open it up (`code CLAUDE.md` from a separate terminal, or edit in your editor of choice) and replace its content with this brief:

```markdown
# Portfolio site

## What this is
A one-page personal portfolio for [YOUR NAME], who is a freelancer specializing in Claude-powered automation, scrapers, landing pages, and small AI tools. Used to link from Upwork profile and signal credibility to clients.

## Stack
- Single HTML file with inline CSS. No JS. No build tools. Deployed via Vercel free tier.

## Style
- Modern, minimal, slightly playful. Inspired by indie hacker portfolios. Generous whitespace. One accent color.
- Mobile-first. Looks great on phone and desktop.
- Sans-serif body, slightly bigger font sizes than default. ~18px body.

## Conventions
- All filenames kebab-case.
- All copy in a direct, conversational voice. No "passionate." No "results-driven." No "I am writing to express..."

## Sections (in order)
1. Hero — name + 1-line pitch + CTA to Upwork.
2. What I build — 4 bullets with mini-descriptions.
3. Recent work — 3 placeholder project cards.
4. About — 2 paragraphs.
5. Contact — email, LinkedIn, Upwork links.

## How I work
- Show me a plan before doing anything big.
- I'll iterate on copy after you draft.
- Push back if anything sounds AI-generic.
```

Fill in your actual name. Adapt freely.

### Step 2 — Generate the first draft (10 min)

Back in Claude Code:

```
Read CLAUDE.md. Then build the landing page in a single index.html with inline CSS. Use [pick one: deep green / warm orange / cobalt blue] as the accent. Add subtle hover states on buttons and links. Make sure it looks great on mobile (max-width container, responsive font sizes). Output: only the HTML file. No extra files.
```

Claude generates `index.html`. Open it in your browser:

```
open index.html
```

(Mac. On WSL2: `wslview index.html` opens it in your default Windows browser. If `wslview` is missing: `sudo apt install wslu`.)

You'll have a draft. The layout will work, the structure will be right, but the headlines will feel generic, the spacing will be a bit cramped, and the colors might be too timid. That's normal — iteration is where you make it yours.

### Step 3 — Iterate (10 min)

Use the Iterator pattern from Lesson 1.4. Some prompts that you'll find yourself using:

- "Make the hero headline punchier. Currently it's [paste]. Try 3 alternatives."
- "The 'What I build' section is too dry. Make each bullet a one-liner with a tiny bit of personality."
- "On mobile, the spacing feels cramped between sections. Loosen it."
- "Use a slightly heavier weight for headlines — they're getting lost."
- "The colors are too pastel. Push the accent more saturated."

Each prompt = 30 seconds of typing + 10 seconds of generation + 30 seconds of reviewing. You'll do 5-10 of these. The page gets noticeably better each time.

When you like it, commit:

```
# in a separate terminal
cd ~/claude-projects/01-portfolio
git add .
git commit -m "first draft of portfolio"
```

### Step 4 — Deploy for free (5 min)

The easiest free way to put this on the internet is **Vercel**.

1. Go to `vercel.com`, sign in with your GitHub account.
2. Create a new project, "Import" — but since we haven't pushed to GitHub yet, we'll use the CLI route.
3. Install the Vercel CLI globally: `npm install -g vercel`.
4. From your project folder: `vercel`. Follow the prompts. Defaults are fine.
5. Vercel uploads the folder and gives you a URL like `your-portfolio-xyz.vercel.app`. Click it. Your site is live.

Optional: connect a custom domain (~$12/year via Namecheap or Cloudflare). Module 8 covers this.

### Step 5 — Push to GitHub (5 min)

For backups + a portfolio URL:

1. Create a new repo on GitHub called `portfolio` (or `my-name`).
2. Connect and push:
   ```
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   ```

Done. Your portfolio is now in three places: your laptop, GitHub (source), Vercel (live).

## The build step

The whole lesson IS the build step. Do all five steps above. Don't skip the deploy. Don't skip pushing to GitHub. Don't skip the iteration.

When you're done, you should have:

- [ ] A live URL you can share.
- [ ] Source code on GitHub.
- [ ] A `CLAUDE.md` that briefs Claude on this project.
- [ ] Git history with at least 2-3 commits.

Send the live URL to a friend. See how it looks on their phone. Make 2-3 more tweaks. Commit. Push. Re-deploy (Vercel auto-deploys when you push to GitHub, so it's just `git push` from here on).

## Common traps

- **"It doesn't look right and I don't know how to describe what's wrong."** Be more concrete. Take a screenshot. Tell Claude "the spacing between hero and 'What I build' is too tight — like 30px when it should be 80px." Describe in concrete units, not vibes.
- **"Vercel deploy failed."** Read the error. Paste to Claude. 95% of the time it's a missing config file or a typo.
- **"I want fancier features — animations, scroll effects, etc."** Resist for now. Get a clean v1 live. Add fancy later. Shipped > perfect.
- **"My version doesn't look as good as the screenshots in tutorials."** That's because tutorials show you peak output. Your v1 is fine. v3 is better. v10 is great. Keep iterating.

## Check yourself

1. What's in the CLAUDE.md for this project?
2. What does `vercel` (the command) actually do?
3. Why are you putting this URL on your Upwork profile later?

## Next lesson

→ Module 3 begins: [3.1 — What "Claude Maxxing" means and why most freelancers don't do it](03-01-what-is-claude-maxxing.md)
