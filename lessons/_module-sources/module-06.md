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
# 6.2 — Upwork's RSS feeds, search URLs, and what the agent can actually see

## Why this matters

The scout needs a data source. Upwork provides official RSS feeds for saved searches — this is the safe, sanctioned, sustainable input. No scraping, no ToS violations, no waking up to a banned account. This lesson teaches you how to construct exactly the feed your scout needs, and what data comes out the other end.

## What you'll learn

- How Upwork's search and RSS system works.
- How to construct a query URL.
- How to convert a saved search into an RSS feed URL.
- What fields the feed gives you (and what's missing).
- What to do if/when Upwork removes RSS.

## The lesson

### The basic shape

Upwork has two related URLs you'll care about:

1. **Search results URL** — `https://www.upwork.com/search/jobs/?q=...` (human-readable, for you).
2. **RSS feed URL** — `https://www.upwork.com/ab/feed/jobs/rss?...` (machine-readable, for Claude).

The RSS URL is derived from the search URL with the same parameters. You build the search; Claude fetches the feed.

### Constructing a search

Open `https://www.upwork.com/nx/search/jobs/` in your browser. Build the search you want using the filters:

- **Query keywords** — `q=claude OR automation OR scraper`.
- **Hourly rate** — `hourly_rate=30-150`.
- **Job type** — `t=0,1` (fixed and hourly, or pick one).
- **Budget** — `amount=200-5000` (for fixed-price).
- **Country of client** — `location=United States` if you want.
- **Workload, duration, experience level** — also filterable.

After you've filtered, copy the URL from the address bar. That's your search URL.

Example:

```
https://www.upwork.com/nx/search/jobs/?q=chrome%20extension&t=0&amount=200-5000&sort=recency
```

### Converting to RSS

Upwork exposes RSS for saved searches. The pattern:

1. Save the search in Upwork (top-right of the results page → "Save search").
2. Go to your saved searches.
3. Each saved search has an RSS icon / link. Right-click → copy URL.

The URL looks like:

```
https://www.upwork.com/ab/feed/jobs/rss?...&securityToken=...&userUid=...&orgUid=...
```

The `securityToken` makes the feed personal to you. **Treat it as a secret.** Don't paste it in screenshots or commit it to git. If it leaks, regenerate it by deleting the saved search and recreating it.

If your Upwork plan doesn't show RSS links, ask support. Upwork has toggled this UI on and off for various plan tiers over the years, so your account might need it enabled.

### What's in the feed

The RSS feed gives you, for each job, roughly:

- Job title.
- Job description (sometimes truncated).
- Posted time.
- Job URL.
- Category.
- Skills (tags).
- Budget (when stated as a fixed amount or range).
- Country of client.

What's NOT in the RSS:

- Client's full hire history.
- Client's payment-verification status.
- Number of proposals already submitted.

For those, the scout has to either (a) follow the job URL and parse the page (technically against ToS — risky), or (b) defer them to your review step, where you check those signals manually before applying.

We default to **option (b)** — the scout filters on what's in the feed; you check the rest. Safe, fast, and you stay in Upwork's good graces.

### Multiple feeds at once

You'll want 2-4 feeds covering your niche:

- One narrow (your primary keywords).
- One broader (your secondary keywords).
- One specific (e.g., "AI chatbot" if that's a hot sub-area for you).

The scout pulls from all of them, de-duplicates by URL, and processes. Don't overthink the boundaries — if you catch 80% of your niche across three feeds, you're doing fine.

### Fallback: CSV export

If RSS isn't available, fallback option one: manually visit the search page, click "Export to CSV" (when available), drop the CSV into the scout's `input/` folder. Rest of the pipeline is the same.

If even that's not available, fallback option two: the scout has a "manual paste" mode where you copy-paste 10-20 job titles + URLs and Claude pulls full details by visiting each URL via Playwright MCP. Slow, but it works.

### Other sources to consider

The scout architecture isn't Upwork-specific. The same pipeline works for Contra, Toptal, WeWorkRemotely, AngelList — anywhere with an RSS feed or CSV export. If you ever diversify off Upwork (Module 8), the scout adapts. For now, Upwork-only is fine.

### Rate limits and politeness

Hit the RSS endpoint at most once or twice per day. The scheduled morning run is enough — new jobs arrive overnight, and you check them in the morning. Don't poll every 5 minutes thinking you'll get an edge; you'll just get rate-limited or banned.

The scout code we install in Lesson 6.4 has built-in rate limiting and de-duplication, so accidental over-fetching won't happen.

## The build step

Do this now:

1. Go to Upwork and build a saved search that matches your niche (use the filters).
2. Save the search.
3. Find the RSS link for it (in your saved searches list).
4. Copy the URL. **Don't share it.**
5. Open the URL in a browser — you should see XML/RSS content. That's the feed.

Save the URL somewhere private (notes app, password manager). You'll paste it into the scout's `config.yaml` in Lesson 6.4.

Build 2-3 feeds if your niche has sub-areas. The scout will combine them. Start with one if you're not sure yet — you can always add more later.

## Common traps

- **"Upwork's UI keeps changing — I can't find the RSS link."** Use the search box in Upwork's help center. Or message support. Or use the fallback CSV approach. Don't spend more than 10 minutes on this.
- **"My RSS URL leaked publicly."** Regenerate it: delete the saved search, recreate it. The token rotates.
- **"My feed shows old jobs."** Upwork's RSS sometimes lags. The scout de-duplicates by URL across runs, so old jobs don't get re-scored. Not a problem.
- **"My feed is empty."** Your search filters might be too narrow. Broaden the query, or check that you saved the search correctly.

## Check yourself

1. What's the relationship between a saved search and an RSS feed URL?
2. Why must you treat the `securityToken` as a secret?
3. What's in the RSS feed and what's missing?

## Next lesson

→ [6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric](06-03-scout-design.md)
# 6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric

## Why this matters

The scout is only as good as its rubric. Plug in a vague rubric and it surfaces noise. Plug in a sharp one and the morning digest is gold. This lesson is where you write yours. The actual installation (Lesson 6.4) just plugs your rubric into the prebuilt pipeline.

## What you'll learn

- The difference between hard filters and soft scores.
- The 8-dimension rubric template.
- How to weight dimensions for your situation.
- How to test the rubric on a handful of real jobs.
- When to update it.

## The lesson

### Hard filters vs. soft scores

**Hard filters** are pass/fail. If the job fails, it's gone. Examples:

- "Client must have verified payment." (Not in RSS — checked at review time.)
- "Budget under $100 → skip." (Verifiable from feed if budget stated.)
- "Job posted more than 7 days ago → skip." (Week-old jobs get 50+ applicants; you're competing against the herd, not the early birds.)
- "Job contains 'WordPress' in description → skip." (If you've decided you don't take WP jobs.)

**Soft scores** are degrees. The scout gives a 0-10 number on each dimension, then averages or weights them.

Hard filters cut volume fast — often by 70-80% before you even start scoring. Soft scores rank what's left.

### The 8-dimension rubric template

Score each on 0-10. Higher = better fit. Think of this as your personal scoring card — you'll tune it to match your gut, then let Claude apply it consistently across hundreds of posts so you don't have to.

1. **Niche fit** — how close is this to your declared niche?
2. **Tool/stack match** — does the job mention tools you've used (Claude, Python, Vercel, etc.)?
3. **Scope clarity** — is the post specific or vague?
4. **Budget signal** — does the budget look fair for the scope?
5. **Timeline realism** — is the deadline plausible?
6. **Client signals** — does the post read like the client is sophisticated?
7. **Differentiator** — is this a job where Claude gives you a 5x advantage?
8. **Personal interest** — would you actually enjoy the work?

Add them. /80 score. Above 56 (70%) = strong candidate. 40-55 = maybe. Below 40 = skip.

You can weight dimensions if some matter more to you. Niche fit at 2x, for instance, pulls jobs closer to your sweet spot. Budget signal at 0.5x if you're optimizing for experience over income. The scout doesn't care; it just does the math.

### Worked example

Job post: "Need a Chrome extension that adds a 'price tracker' feature to Amazon. When user views a product, the extension queries our backend API and shows the price history. We've been using a clunky setup with Selenium scripts; want to upgrade."

Scoring:

- Niche fit (Chrome extensions): 10.
- Tool match (Claude, JS — yes): 8.
- Scope clarity (specific, with a "currently doing X" anecdote): 9.
- Budget signal (not stated → 5).
- Timeline realism (not stated → 6 default).
- Client signals (sophisticated wording, mentions their current tooling): 8.
- Differentiator (Chrome ext is a Claude strength): 9.
- Personal interest (sounds fun): 8.

Sum: 63/80 → apply. Boost if early.

### Writing your rubric as a prompt

Your rubric becomes the body of a skill the scout invokes. This is where the 8 dimensions above turn into instructions Claude can actually run. The skill prompt looks like:

```markdown
You are scoring an Upwork job post for fit. Score 0-10 on each dimension and total.

Dimensions:
1. Niche fit (10 if Chrome extensions / AI chatbots / scrapers; 0 if outside).
2. Tool/stack match (10 if mentions Python, JS, Claude, Vercel; 0 if mentions PHP, WordPress, .NET).
3. Scope clarity (10 if scope is crisp; 3 if vague).
4. Budget signal (10 if stated and >$300; 5 if "open to fair quotes"; 0 if "looking for cheap").
5. Timeline realism (10 if realistic; 2 if "ASAP urgent").
6. Client sophistication (10 if reads sharp; 3 if reads templated).
7. Claude advantage (10 if I can use Claude for 80%+ of the work; 0 if not).
8. Personal interest (10 if this excites me; 5 if neutral).

Output JSON:
{
  "scores": { ... },
  "total": N,
  "verdict": "apply" / "skip",
  "one_line_reason": "..."
}

Be honest. Don't inflate.
```

The scout reads each job and calls Claude with this prompt + the job's title and description. Claude returns the JSON. The scout filters and sorts.

### Testing the rubric

Before you trust the scout for daily ops, calibrate the rubric. You're teaching Claude your taste — this is where you check it learned correctly.

1. Hand-pick 10 jobs from yesterday's Upwork browsing (5 you'd apply to, 5 you'd skip).
2. Run them through your rubric prompt manually in Claude Code.
3. Did the scores match your gut?

If the scout is scoring "skip" jobs as 7/10, your rubric isn't strict enough. Tighten.

If it's scoring "apply" jobs as 4/10, you're being too harsh. Loosen.

Do this for two days before trusting the scout to deliver your digest unsupervised. Two calibration rounds beats two weeks of wondering why you're applying to the wrong jobs.

### When to update

Your rubric isn't set in stone. Update it when:

- Your niche shifts (post Module 8).
- A pattern of bad scores keeps showing up (e.g., scout keeps flagging WordPress jobs as "apply" when you don't want them — add a hard filter).
- You realize you're not interested in a category you originally said yes to.

A monthly review during the tune-up (Lesson 9.2) keeps it sharp. Most people touch the rubric 3-4 times in the first month, then leave it alone for months once it's dialed in.

### Things to be honest about in the rubric

The rubric is for you, not for show. Be honest about:

- **Personal interest.** Jobs that bore you take 3x longer because you avoid opening the file. Don't pretend otherwise.
- **Hard nos.** If WordPress is "skip," make it skip. No "maybe if the budget is high enough" exceptions — those turn into regrets.
- **Your actual bandwidth.** Part-time vs. full-time, solo vs. team, deadline-sensitive vs. flexible. A 60-hour project doesn't fit a 10-hour-week schedule no matter how much you want the income.

## The build step

Write your rubric today. Open a notes file:

1. List your hard filters (3-5 bullets).
2. Write your 8-dimension scoring template (adapt the one above to your niche).
3. Calibrate: run it on 5 real jobs manually. Adjust until the scores match your gut.

Save as `rubric.md` somewhere you can find. You'll paste it into `~/upwork-claude-course/scout-agent/skills/scout-score.md` in Lesson 6.4.

## Common traps

- **"I'll just let Claude judge — no rubric needed."** Inconsistent. Claude's judgments vary run-to-run. A rubric makes them stable.
- **"My rubric is 30 dimensions long."** Too many. Stick to 6-10. Each one should genuinely separate good from bad.
- **"I scored every dimension 10 because I want to apply to a lot of jobs."** That's not scoring; that's wanting. Be honest. Volume is not the goal.
- **"My rubric matches my gut but I'm getting fewer applies than expected."** That's working as intended. You're applying to fewer, better jobs.

## Check yourself

1. What's the difference between a hard filter and a soft score?
2. Why must you calibrate the rubric before trusting it?
3. What's one dimension to weight 2x if your niche is "Chrome extensions"?

## Next lesson

→ [6.4 — Building the scout with Claude Code](06-04-building-the-scout.md)
# 6.4 — Building the scout with Claude Code (using the prebuilt repo)

## Why this matters

Building a scout from scratch would take a week. We're not doing that. You're installing a ready-to-configure version that lives at `~/upwork-claude-course/scout-agent/`, plugging in your rubric, and watching it run. By the end of this lesson, your scout hits your saved-search feeds, scores jobs, and emails you a digest. Tomorrow morning, you'll have it in your inbox.

## What you'll learn

- What's in the prebuilt scout repo.
- How to install, configure, and test it.
- How to plug in your rubric and your `/proposal` skill.
- How to verify each stage works before relying on it.

## The lesson

### The repo, briefly

The repo (`~/upwork-claude-course/scout-agent/`) has 5 working pieces:

- **`fetch_jobs.py`** — pulls fresh jobs from your RSS feeds, runs the hard filters, writes `state/jobs_today.jsonl`.
- **`score_jobs.py`** — runs each job through the rubric skill, writes `state/scored_today.jsonl`.
- **`draft_proposals.py`** — drafts a proposal for any job above your threshold, writes `state/digest.json`.
- **`send_digest.py`** — emails the digest.
- **`run_scout.sh`** — runs all four in order with logging.

Plus config (`config.yaml`), the rubric skill (`skills/scout-score.md`), and a troubleshooting guide.

### Step 1 — Copy the repo into your projects area

```
cp -R ~/upwork-claude-course/scout-agent ~/claude-projects/02-scout-agent
cd ~/claude-projects/02-scout-agent
git init
git add .
git commit -m "initial scout repo"
```

You now own a local copy. Edit it. Make it yours.

### Step 2 — Install Python dependencies

**Always use a virtualenv.** Modern macOS (Homebrew Python) and most Linux distros refuse raw `pip install` to protect the system Python (PEP 668 — "externally managed environments"). The venv path is the only path that reliably works:

```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

You only run `python3 -m venv .venv` once. After that, just `source .venv/bin/activate` in any shell where you want to run the scout manually. The `run_scout.sh` script auto-activates the venv on scheduled runs.

Verify the install:

```
python -c "import feedparser, yaml, anthropic; print('OK')"
```

If you see `OK`, you're set. If you see a `ModuleNotFoundError`, your venv isn't activated — check the prompt; it should start with `(.venv)`.

### Step 3 — Configure

Copy the example config and edit it:

```
cp config.example.yaml config.yaml
```

Open `config.yaml` in your editor. Fill in:

- **`feeds:`** — paste the RSS URLs you generated in Lesson 6.2. (At least one. Up to four.)
- **`filters.exclude_keywords:`** — words/phrases that should hard-skip a job. Defaults are a starting point.
- **`apply_threshold:`** — 56/80 is the default. Lower to see more drafts; raise to be pickier.
- **`email:`** — your SMTP credentials. For Gmail, this is an App Password (16-character code from your Google account security settings, NOT your regular Gmail password) — see Lesson 4.2.
- **`claude_mode:`** — keep `"code"` if Claude Code is installed and you have a Max subscription. Switch to `"api"` if you want to use API credits instead.

`config.yaml` is gitignored — credentials stay local.

### Step 4 — Plug in your rubric

Open `skills/scout-score.md`. The file ships with a default 8-dimension rubric. Replace it with **your** rubric from Lesson 6.3. Keep the same JSON output shape — the scoring script depends on it.

### Step 5 — Confirm `/proposal` exists

The scout invokes the `/proposal` skill you wrote in Lesson 3.7. Make sure it lives at:

```
~/.claude/skills/proposal.md
```

If not, go back to Lesson 3.7 and finish it before running the scout.

### Step 6 — Test one stage at a time

Don't run the whole pipeline first. It'll fail and you won't know where. Test piece by piece.

**Test fetch:**

```
python3 fetch_jobs.py
cat state/jobs_today.jsonl | head
```

You should see job objects. If empty, your feed URL or filters are wrong — check `TROUBLESHOOTING.md`.

**Test scoring:**

```
python3 score_jobs.py
cat state/scored_today.jsonl | head
```

Each line should be a job with a score and verdict. If you see `"score": 0` everywhere, the rubric isn't returning valid JSON — run a single job manually through Claude Code with the rubric prompt and see what's wrong.

**Test drafting:**

```
python3 draft_proposals.py
cat state/digest.json | head -50
```

For top-scoring jobs you should see drafts. If drafts are empty or contain errors, check that `/proposal` works in Claude Code first.

**Test email:**

```
python3 send_digest.py
```

Check your inbox.

### Step 7 — Run the whole thing

When each stage works:

```
bash run_scout.sh
```

Watch the output. Log is saved to `logs/YYYY-MM-DD.log`. Inbox should have a digest within 2-5 minutes.

### Step 8 — Tune the rubric (calibration round)

The first time you run the scout, you'll get a digest. Look at it like you're grading the rubric, not the jobs:

- Did it surface obviously bad jobs as "top"? Your rubric is too generous. Tighten dimensions.
- Did it skip jobs you'd have applied to? Your rubric is too strict. Loosen.

Iterate over 3-5 days. By day 5, the digest should match your gut. After that, you'll only touch the rubric monthly.

### What to do when the scout has a bad day

Some mornings you'll get 0 top matches. That's not a bug. That's your niche being quiet. Don't lower the threshold to force matches — you'll waste Connects.

Some mornings you'll get 10. Read the top 3-4. Don't apply to all 10 even if scores look good. Connect economics still apply.

### Customizing further

Common modifications:

- **Add a third filter source** (e.g., Indeed RSS for staff jobs). Add another fetcher script.
- **Score by category** instead of overall (split into "automation," "scraping," "chatbot" buckets). Edit the rubric.
- **Send the digest to Slack** instead of email. Replace `send_digest.py` with a Slack webhook call (~30 lines).
- **Generate Loom-script suggestions** for jobs you apply to. Bolt on another stage.

The repo is small and readable — fork it for your needs.

## The build step

Do all 8 steps above. End of this lesson:

- [ ] Scout copied to `~/claude-projects/02-scout-agent/`.
- [ ] `config.yaml` filled in.
- [ ] `skills/scout-score.md` reflects your rubric from Lesson 6.3.
- [ ] `~/.claude/skills/proposal.md` exists (from Lesson 3.7).
- [ ] Each Python script tested individually.
- [ ] One full run of `run_scout.sh` completed.
- [ ] One digest email received.

Don't schedule it yet — that's Lesson 6.5.

## Common traps

- **"I ran the whole pipeline and got cryptic errors."** Test each stage individually first. Errors are much easier to localize.
- **"My RSS feed is empty but the URL looks right."** Open the URL in a browser. If you see "please log in," your saved-search session expired. Regenerate.
- **"Drafts use the example voice from the skill, not mine."** You haven't updated `~/.claude/skills/proposal.md` with your real examples. Go back to Lesson 3.7 and put your voice in.
- **"`pip install` fails."** Most often your virtualenv isn't activated — re-run `source venv/bin/activate` (or `.\venv\Scripts\Activate.ps1` on Windows) and try again. If `pip` resolves to a system Python, use `python -m pip install -r requirements.txt`.

## Check yourself

1. What are the 4 Python scripts and what does each do?
2. Where do you put your rubric, and what shape must its output be?
3. Why test each stage individually before running the full pipeline?

## Next lesson

→ [6.5 — Scheduling it: cron, launchd, or `/herobrine`](06-05-scheduling-the-scout.md)
# 6.5 — Scheduling the scout: cron, launchd, or `/herobrine`

## Why this matters

A scout that runs only when you remember to run it is no better than manual triage. The whole point is "runs while I sleep, digest waits in my inbox." This lesson sets up the schedule. 5 minutes to install, runs every day forever.

## What you'll learn

- The 3 scheduling options.
- A working cron entry (Mac/Linux/WSL).
- A working launchd plist (macOS).
- How `/herobrine` does it (claudemaxxing).
- How to verify the schedule and debug silent failures.

## The lesson

### Pick your scheduler

| Option | Where | Pros | Cons |
|---|---|---|---|
| **cron** | Linux / WSL / macOS | Simple, universal | Finicky on Mac sleep |
| **launchd** | macOS only | Native, survives sleep, robust | macOS only, plist syntax is ugly |
| **`/herobrine`** | Anywhere Claude Code runs | Skill-based, no plist | Requires the Maxxing stack |
| **Vercel cron** | Cloud (free Hobby tier) | Truly free, off your laptop, reliable | Needs API mode (no CLI in cloud) |
| **GitHub Actions cron** | Cloud (free for public repos) | Free, reliable | Secrets in GitHub |

For most readers: **Vercel cron on the free Hobby tier** if you don't want your laptop running overnight. Cron jobs are included on Vercel's Hobby tier as of 2026 (verified at the time of writing) — confirmed at `vercel.com/pricing`. The function-execution budget (4 CPU-hours/month + 1M invocations) more than covers a once-a-day scout run. Whole thing runs in the cloud while you sleep.

If you'd rather keep it local: **launchd on Mac**, **cron on WSL**. Your laptop has to be awake at 7am, but the setup is simpler.

### Option 1 — cron (Linux/WSL/Mac)

The universal option. Works everywhere, installed by default. Edit your crontab:

```
crontab -e
```

Add this line (replace the path with your actual scout location):

```
0 7 * * * cd /home/youruser/claude-projects/02-scout-agent && /bin/bash run_scout.sh >> logs/cron.log 2>&1
```

Translation: "At minute 0 of hour 7 (7:00am) every day, run the scout."

Save and exit. Check it's loaded:

```
crontab -l
```

### Option 2 — launchd (macOS)

The Mac-native way. More robust than cron if your laptop sleeps — launchd will run the job when it wakes. Create a plist file at `~/Library/LaunchAgents/com.scout.daily.plist`:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.scout.daily</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>/Users/YOURUSER/claude-projects/02-scout-agent/run_scout.sh</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key><integer>7</integer>
    <key>Minute</key><integer>0</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent/logs/launchd.out.log</string>
  <key>StandardErrorPath</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent/logs/launchd.err.log</string>
  <key>WorkingDirectory</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent</string>
</dict>
</plist>
```

Replace `YOURUSER` with your actual macOS username. Save the file. Load it:

```
launchctl load ~/Library/LaunchAgents/com.scout.daily.plist
```

To verify it's loaded:

```
launchctl list | grep com.scout
```

To trigger a test run immediately:

```
launchctl start com.scout.daily
```

To unload (e.g., if you want to disable temporarily):

```
launchctl unload ~/Library/LaunchAgents/com.scout.daily.plist
```

### Option 3 — `/herobrine`

If you installed the Claude Maxxing skills (Lesson 3.3), `/herobrine` wraps schedule creation:

```
/herobrine schedule "scout digest" at 7:00 daily, run ~/claude-projects/02-scout-agent/run_scout.sh
```

It creates the launchd entry for you. Behind the scenes it's the same as Option 2, but you don't write the plist by hand. The specific command syntax depends on the `/herobrine` version you have — check `/help herobrine`.

### Option 4 — Vercel cron (free, cloud-hosted)

Best if you don't want to depend on your laptop being on, and don't want to deal with GitHub Actions YAML. The scout runs in Vercel's cloud on the free Hobby tier.

Vercel's Hobby tier includes scheduled functions (cron) at no cost. You deploy the scout as a Vercel project; Vercel calls your function on schedule. No credit card required, no usage charges.

Quick setup:

1. Push the scout-agent repo to a **private** GitHub repo.
2. In your project root, add a `vercel.json`:

   ```json
   {
     "crons": [
       { "path": "/api/scout", "schedule": "0 7 * * *" }
     ]
   }
   ```

3. Create `api/scout.py` (a small wrapper that calls your existing pipeline):

   ```python
   from fetch_jobs import main as fetch
   from score_jobs import main as score
   from draft_proposals import main as draft
   from send_digest import main as send

   def handler(request):
       fetch(); score(); draft(); send()
       return {"statusCode": 200, "body": "ok"}
   ```

4. Set environment variables in Vercel's project dashboard:
   - `ANTHROPIC_API_KEY` (since you'll use API mode here, not the local `claude` CLI).
   - All SMTP variables (server, port, user, pass, recipient).
   - Your feed URLs.

5. Deploy: `vercel --prod`.

The cron runs daily at 7am UTC. **Vercel cron is always UTC** — no local-time option (verified at `vercel.com/docs/cron-jobs`). So if you want 7am in UTC+4 (Dubai), set `0 3 * * *`. If 7am Eastern (UTC-5 / UTC-4 DST), set `0 12 * * *` or `0 11 * * *`. 

Two more constraints worth knowing:
- Standard 5-field cron format only — no `MON`/`SUN`/`JAN` alternates.
- You can't set both day-of-month and day-of-week at once.

Whole thing free under Hobby tier limits (4 CPU-hours and 1M invocations/month; one daily run uses a tiny fraction). You're not even close to the ceiling.

In `config.yaml`, set `claude_mode: "api"` for this option since the cloud doesn't have your `claude` CLI session.

### Option 5 — GitHub Actions (cloud-hosted)

Best if you're already living in GitHub and don't want to depend on your laptop being on. Push the scout-agent repo to a **private** GitHub repo. Add `.github/workflows/scout.yml`:

```yaml
name: Daily Scout
on:
  schedule:
    - cron: '0 7 * * *'  # 7:00 UTC daily
  workflow_dispatch: {}

jobs:
  run-scout:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - run: pip install -r requirements.txt
      - name: Write config from secrets
        run: |
          cat > config.yaml <<EOF
          ${{ secrets.SCOUT_CONFIG_YAML }}
          EOF
      - run: bash run_scout.sh
        env:
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
```

Add three repo secrets in GitHub:

- `SCOUT_CONFIG_YAML` — the full content of your `config.yaml` (with `claude_mode: "api"`).
- `ANTHROPIC_API_KEY` — Anthropic API key.

The scout now runs in the cloud at 7am UTC daily. Set the cron to your timezone (GitHub uses UTC).

### Verifying it actually runs

The morning after you schedule it, check two things:

- Your inbox for the digest.
- `logs/cron.log` or `logs/launchd.out.log` (depending on which scheduler) for proof it ran.

If the scheduler ran but no email arrived, read the log. Errors usually mean SMTP config, missing credentials, or expired RSS token. Fixable in 5 minutes.

If the scheduler didn't run at all:

- **cron:** the cron daemon might not be running, or your crontab line is malformed. Check with `crontab -l` and `grep CRON /var/log/syslog` (Linux).
- **launchd on Mac:** check the plist syntax is valid (`plutil -lint ~/Library/LaunchAgents/com.scout.daily.plist`).
- **macOS Power Nap:** if your Mac is asleep at 7am and Power Nap is off, jobs won't run. Either enable Power Nap or switch to Vercel/GitHub Actions.

### Privacy note

Logs contain job titles, partial descriptions, and any API errors. Don't commit `logs/` to a public repo. The `.gitignore` already excludes `state/` and `config.yaml`; add `logs/` too if you haven't.

## The build step

Pick one scheduler (cron, launchd, herobrine, or GitHub Actions) and install. Verify with a test trigger:

- **cron / launchd:** trigger manually and watch the log.
- **GitHub Actions:** click "Run workflow" in the Actions tab.

Then wait one real morning. When the digest arrives in your inbox without you doing anything, take a screenshot. That's the moment your scout is alive.

## Common traps

- **"It ran at 7am UTC, which is 11pm my time."** Always think in the timezone of your scheduler. cron and launchd use local time; GitHub Actions and Vercel use UTC.
- **"My laptop was closed; it didn't run."** Yes. Either keep it open / use Power Nap, or move to Vercel or GitHub Actions.
- **"It worked yesterday, didn't run today."** Check the log. Common cause: a transient SMTP error. The next day it usually recovers. Don't panic.
- **"I want it to run twice a day."** Two cron entries. Or change the cron schedule to `0 7,15 * * *` for 7am AND 3pm.

## Check yourself

1. What's the cron syntax for "run at 7:00am daily"?
2. What's the advantage of GitHub Actions over local cron?
3. How do you verify a launchd job is actually loaded?

## Next lesson

→ [6.6 — The proposal-generator skill](06-06-proposal-generator-skill.md)
# 6.6 — The proposal-generator skill: from job post to tailored draft

## Why this matters

The scout's drafts are only as good as the `/proposal` skill they invoke. You wrote v1 of that skill in [3.7 — Writing your own skill](03-07-writing-your-own-skill.md) — this lesson sharpens it for scout-context (which is slightly different from interactive use) and adds two helper skills that turn scout drafts into polished applications.

## What you'll learn

- Why the scout-context version of `/proposal` needs minor tweaks.
- A `/refine-proposal` skill for editing scout drafts in 30 seconds.
- A `/loom-script` skill for delivery walkthroughs.
- The full chain: scout → draft → refine → apply.

## The lesson

### Why scout-drafts differ from interactive drafts

When you write a proposal interactively, you have context Claude doesn't:

- You've checked the client's profile (hires, reviews, timezone).
- You've thought about your current capacity.
- You may have noticed something specific about the post that you want to call out.

The scout's `/proposal` invocation lacks all of that. So its draft is **structurally correct, voice-matched, and 80% of the way there** — but it can't include the bits only you know.

That's fine. The refinement step is yours.

### Sharpening `/proposal` for scout use

Open `~/.claude/skills/proposal.md` (from [3.7 — Writing your own skill](03-07-writing-your-own-skill.md)). Add this block at the top of the body, just below the heading:

```markdown
## Context note (for scout use)
You may be invoked by an automated scout agent with only the job title, description, and stated budget. You do NOT have access to the client's profile history. Therefore:
- Don't make assumptions about the client's experience.
- Don't reference "your past projects" specifically — keep claims to general patterns.
- End with a question that helps clarify scope, since you can't yet know what they've already discussed.
- Keep word count to 130-170 (slightly shorter than interactive, since the user will edit).
```

This shifts the drafts from "ready to send" to "ready to edit and send in 60 seconds."

### Build `/refine-proposal`

Create `~/.claude/skills/refine-proposal.md`:

```markdown
---
name: refine-proposal
description: Polish a scout-generated proposal draft. Adds personalization based on details the scout couldn't see (client history, my current capacity, specific value props). Use after the scout produces a draft.
---

# Refine Proposal

You are polishing a draft proposal. Inputs:

1. The original job description.
2. The scout's draft proposal.
3. Optional: details I add (client history, what I've shipped recently, capacity).

Your job:

- Tighten the draft. Cut filler. Make it sharper.
- Add one personal touch I supply (if any) — never invent personal details.
- Make sure the opening line is observation, not introduction.
- Make sure the closing question is genuinely useful (not "let me know if you have any questions").
- Match my voice: direct, conversational, no clichés.

Output the refined proposal. No commentary. Plain text. 130-180 words.
```

Now when the digest arrives, your workflow per top job is:

```
/refine-proposal

[paste original job description]

[paste scout's draft]

Personal touches: I just wrapped a similar scraper for a Dubai client. Available to start Monday.
```

You get a polished draft in 10 seconds. Apply.

### Build `/loom-script`

When you actually deliver work later (Module 7), you'll want a Loom walkthrough. Create `~/.claude/skills/loom-script.md`:

```markdown
---
name: loom-script
description: Generate a 60-90 second Loom walkthrough script from the contents of a project folder. Use before recording the delivery video.
---

# Loom Script

You are writing a 60-90 second Loom walkthrough script for a freelance project delivery. Read the project folder's files (README.md if present, any other context). Produce a script that:

1. **Opens** with one line of context: who I am, what this project is for the client.
2. **Shows** the working result first (not the code).
3. **Walks** through what the client cares about (the outcome), not what I built (the implementation).
4. **Mentions** what would happen if something breaks and how to reach me.
5. **Closes** with a concrete next step: "If you want changes, reply on Upwork. If it's good, I'd love a quick review."

Voice: my normal voice, conversational, no script-y phrasing. Write at speaking pace, not reading pace. Use line breaks for natural pauses.

Output just the script. No stage directions. No timing markers unless asked.
```

You'll use this in [7.5 — Loom walkthroughs](07-05-loom-walkthroughs.md).

### The full chain

Tying it together:

1. **6am** — scout runs (cron/launchd).
2. **7am** — you open inbox. Read digest.
3. **For each top job (5 min each):**
   - Click the Upwork link, read the post in context.
   - Check client profile (verified payment, hire history, reviews).
   - If you're going to apply: `/refine-proposal` with the draft + your personal touches.
   - Paste into Upwork. Set fixed-price quote per [5.5 — Pricing](05-05-pricing.md). Send.
4. **30-45 min total** to apply to 5-8 well-fit jobs.

Compare to the unmaxxed alternative: 90-120 min, fewer applications, lower quality.

### When to throw out the draft entirely

Sometimes the scout's draft is just wrong. Maybe the job is more nuanced than the description suggested, or the client requires a different angle. Don't fight a bad draft — start over:

```
[paste job]

Write me a proposal from scratch using the /proposal skill, focused on [the angle the scout missed].
```

The scout buys you a starting point. You're not chained to it.

## The build step

1. Update `~/.claude/skills/proposal.md` with the scout-context note.
2. Create `~/.claude/skills/refine-proposal.md` from the template above.
3. Create `~/.claude/skills/loom-script.md` from the template above.
4. Run the scout, get a digest, and walk through the full chain on one top job — even if you don't actually apply. Feel the rhythm.

## Common traps

- **"The scout drafts feel too generic now."** They should feel "80% there." If they're worse than that, your `/proposal` skill examples need work — go back to [1.3 — Examples over instructions](01-03-examples-over-instructions.md) and [3.7 — Writing your own skill](03-07-writing-your-own-skill.md).
- **"I'm spending too much time on each refinement."** You're overworking. The point of the refinement is a 30-second polish, not a full rewrite. If you're rewriting, the draft is bad — improve the skill, don't fight it daily.
- **"My loom scripts sound rehearsed."** Add this line to the skill: "Write fragments. Allow incomplete sentences. Match how I actually speak."

## Check yourself

1. Why does the scout-context version of `/proposal` differ from the interactive one?
2. What's the purpose of `/refine-proposal`?
3. What's the goal time for processing one top job from digest to applied?

## Next lesson

→ [6.7 — Your daily 30-minute Upwork routine](06-07-daily-routine.md)
# 6.7 — Your daily 30-minute Upwork routine

## Why this matters

A skill is just instructions until it becomes a habit. The scout, the proposal skill, the refinement skill — none of them matter if you don't sit down at 8am and run the routine. This lesson is the ritual. Print it, screenshot it, post it on your wall. Run it daily for 30 days and the freelance income becomes inevitable.

## What you'll learn

- The 30-minute morning routine.
- A 5-minute evening close-out.
- Weekly habits (10 min on Sunday).
- The signs you should adjust the routine.

## The lesson

### The 30-minute morning routine

Time it. Don't go over. Speed is part of the discipline.

**0:00 - 0:05 — Triage the digest (5 min).**

Open the scout digest. For each top job:

- Glance at score and reason.
- Click the Upwork link.
- Verify: payment verified? Hire history good? Proposals under 25?

Decide: apply, skip, or defer. Don't deliberate. Trust the rubric.

**0:05 - 0:25 — Apply to 3-5 jobs (20 min).**

For each "apply" job:

- Open the Upwork job page.
- Run `/refine-proposal` with the scout's draft + any personalization (client history insight, your capacity).
- Paste into Upwork.
- Set quote per Lesson 5.5 (floor/fair/fishing).
- Send.

That's ~4 min per application. 5 applications fits in 20 minutes.

**0:25 - 0:30 — Check messages (5 min).**

Reply to urgent messages with a one-liner. Schedule longer replies for later.

**Done. 30 minutes.** Total budget per day for new business development.

### The 5-minute evening close-out

Before logging off:

1. **Check responses.** Did any clients reply to applications? Reply with a one-line acknowledgment + a clarifier question if needed.
2. **Update your tracking sheet.** New applications, responses, hires for the day.
3. **Note one thing you learned** about your niche or proposals. Add to your `learnings.md` file — it compounds over months.

5 minutes max.

### Weekly habits (Sunday, 10 min)

Once a week:

- **Review your tracking sheet.** How many applications → how many responses → how many hires? What's the conversion?
- **Recalibrate the rubric.** Were there scout-scored 65 jobs that turned out bad? Or skipped 45s that you'd have wanted? Adjust.
- **Check your Connects spend.** On track or bleeding?
- **Look at your profile.** Any new portfolio item to add? Any tweak to the headline based on what's working?

### What about the rest of your day?

The 30-minute routine isn't the whole job. Most of your time is **delivering** for active clients (Module 7) and **building** your portfolio (Module 4). New business is the smallest slice — 30 minutes a day, max.

Counterintuitively: spending *more* than 30 minutes a day on new business is usually a sign your delivery is broken. If you have 5 active clients and you're spending 2 hours hunting for new ones, something's wrong with how you're treating the 5 you have.

### The "no new business" day

Once you have 3-5 active clients, you can take a "no apply" day occasionally. The scout still runs. You still glance at the digest in case something obvious shows up. But you don't apply to anything that day — you focus entirely on delivery.

Pace yourself. The marathon view.

### Signs to adjust the routine

- **Routinely going over 30 min:** you're not trusting the rubric. Apply faster, or your rubric is too loose.
- **Conversion is bad** (under 10% of applications get a response): your proposals aren't good. Go back to Lesson 1.3, 3.8, 6.6.
- **You're skipping the routine:** something in it is failing you. Adjust the schedule or the email format.
- **You're applying to "maybe" jobs out of FOMO:** your pipeline is too thin. Either narrow your niche more, or invest more in inbound (portfolio, profile, LinkedIn — Module 8).

### The 30-day promise

Run this routine — exactly this — for 30 consecutive working days.

Track:

- Applications sent.
- Responses received.
- Interviews / DMs.
- Contracts won.

At day 30, you'll have real conversion data and a replicable process you can tune. The freelancers who don't make it on Upwork are the ones who quit before they generate that data. Don't be one of them.

## The build step

Today:

1. Block 30 minutes on your calendar for the morning routine. Daily, recurring.
2. Print or screenshot this routine. Stick it where you'll see it tomorrow.
3. Tomorrow morning, run the routine. Time it. Stop at 30 min even if you're not done.
4. Track for 30 days in a Notion table or Google Sheet.

## Common traps

- **"30 minutes isn't enough."** It is. Trust the scout to prefilter. Trust your skills to draft. Discipline > effort.
- **"I'll do the routine on my schedule, not in the morning."** Mornings are when clients post jobs (their morning, often US-aligned). Being early matters. If your timezone makes morning impossible, find your equivalent "fresh-jobs" window.
- **"I'll apply to 20 jobs/day for the first week to ramp."** Don't. Quality > quantity. The algorithm punishes scattershot. 3-5 well-fit applications beats 20 generic.
- **"I missed two days and quit."** Don't quit. Re-start the next day. 30-day streak resets, but consistency over months beats perfection for a week.

## Check yourself

1. What are the 3 time blocks of the daily routine, and how long is each?
2. What's the weekly habit, and what does it do for you?
3. What are 3 signs you should adjust the routine?

## Next lesson

→ Module 7 begins: [7.1 — The first call: scoping a job before you ever quote a number](07-01-scoping-call.md)
