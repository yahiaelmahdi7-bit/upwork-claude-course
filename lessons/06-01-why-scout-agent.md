# 6.1 — Why a scout agent and what it does for your day

## Why this matters

This is the module that compounds the rest of the course. A scout agent is a small Claude-powered program that runs every morning, browses Upwork for you, scores new jobs against your fit profile, and emails you a shortlist with draft proposals ready to send. It turns "30 minutes triaging Upwork" into "5 minutes reviewing pre-filtered jobs and approving drafts." Over a year, that's roughly 200 hours back — and better job selection on top.

## What you'll learn

- What the scout agent actually does, end to end.
- What it's NOT (and where the limits are).
- The architecture you'll be installing in Lesson 6.4.
- Why this is one of the highest-ROI things you'll build.

## The lesson

### What the scout does, in plain English

Every morning at 7am (or whenever you want), the scout:

1. **Fetches** the latest Upwork job postings matching your saved searches (using Upwork's official RSS feeds — the legal way to do this).
2. **Filters** out junk: low-budget, no payment verified, suspicious posts, off-niche.
3. **Scores** each remaining job against your personal rubric (0-10 fit score).
4. **Drafts** a tailored proposal for any job scoring above your threshold.
5. **Emails** you a digest with: the top jobs, their scores, the draft proposals.

When you sit down at 8am with coffee, your morning Upwork triage is already done. You read the digest, edit any draft you want to tweak, click "send" inside Upwork. You're applying to 5-8 well-fit jobs before most freelancers have even logged in.

That's the dream state. Now let's get specific about boundaries.

### What it isn't

- It's not a magic wand. It scores; you decide.
- It doesn't apply for you. Upwork would (rightly) ban accounts that auto-apply.
- It's not a guarantee of more hires. It's a tool that compresses the *finding and drafting* step.
- It's not free of bias. Garbage rubric in = garbage scores out. You'll tune it.

Here's what you're actually installing.

### The architecture (preview)

What you'll install in Lesson 6.4:

```
scout-agent/
  ├── config.yaml          ← your niche, rubric, search queries
  ├── fetch_jobs.py        ← pulls jobs from Upwork RSS feeds
  ├── score_jobs.py        ← runs each job through Claude with the rubric
  ├── draft_proposals.py   ← uses your /proposal skill on top-scoring jobs
  ├── send_digest.py       ← sends the daily email
  ├── run_scout.sh         ← orchestrates the whole pipeline
  ├── state/               ← seen-jobs, rate-limit state
  └── skills/
      └── scout-score.md   ← the scoring skill Claude uses
```

It's all Python + one shell script. Less than 600 lines total. Open source. Yours to modify.

So why bother building this when you could just check Upwork manually?

### Why this is high-ROI

Daily triage is the most repetitive part of an Upwork freelancer's day. Every job requires:

- A click.
- Reading the post.
- Checking the client history.
- Mental score: apply or skip.
- If apply: writing a proposal.

Doing this for 20 jobs/day takes 30-60 minutes of focused attention. The scout collapses that to 5 minutes of review.

**Per year savings:** ~250 days × 50 minutes saved = ~200 hours/year. At $80/hr effective, that's ~$16,000 of recovered time.

Plus you make better selections (consistent rubric > tired-morning judgment) and your proposals are pre-drafted instead of written cold under time pressure.

This isn't a standalone tool. It's the capstone of everything you've built so far.

### How it interacts with the rest of your stack

The scout uses everything you've built:

- **Your `/proposal` skill** (Lesson 3.7) for drafts.
- **A new `/scout-score` skill** for fit-scoring (we write it in Lesson 6.4).
- **The `CLAUDE.md` + global instructions** for voice and conventions.
- **The scheduler from Lesson 3.5 territory** (cron / launchd / `/herobrine`).

### A small ethical/legal note

Scraping Upwork's website directly violates their terms of service. But Upwork *provides* official RSS feeds for saved searches — using those is fully fair game. We use the RSS feeds. Don't try to scrape the site itself; you'll get IP-banned and possibly lose your account.

If Upwork ever removes RSS feeds (they've been threatening it for years), the scout falls back to: you manually export your search results to CSV once a day, drop into the scout's input folder, and the rest of the pipeline still works. We'll cover that variant too.

### Cost

Running the scout on Claude Max 5x: essentially free (uses your existing quota).

Running on the API (if you want to be efficient with quota): ~$0.50-$2/day depending on volume. ~$15-$60/month.

Even at the high end, it's pocket change relative to what it earns you.

## The build step

No build this lesson — just understand the *why*. Read Lesson 6.2 next. By Lesson 6.4 you'll be installing.

But: spend 10 minutes today thinking about your **personal fit rubric**. What jobs do you want the scout to score highly? Write 5 bullets:

- "Mentions [my niche]" → high score.
- "Client has 5+ hires" → high score.
- "Budget under $X" → low score.
- "Asks for full-time work" → very low score.
- "Says 'AI' or 'Claude' in post" → bonus score.

We'll formalize this in Lesson 6.3.

## Common traps

- **"I want the scout to auto-apply for me."** Don't. It's a violation and counterproductive (low-quality auto-applies tank your visibility). The human-in-the-loop step is where quality lives.
- **"This will only work for fancy niches."** Wrong. Works for any niche. The rubric is yours.
- **"I'll use the scout instead of learning to triage."** Wrong order. Triage by hand for week 1 to learn the patterns. Then install the scout. Garbage rubric otherwise.

## Check yourself

1. What are the 5 stages of what the scout does each morning?
2. What's the legal-safe way to fetch Upwork jobs?
3. Why is human-in-the-loop a feature, not a bug?

## Next lesson

→ [6.2 — Upwork's RSS feeds, search URLs, and what the agent can actually see](06-02-upwork-feeds.md)
