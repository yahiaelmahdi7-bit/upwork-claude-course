# Upwork Scout Agent

A small, configurable scout that runs every morning, pulls fresh Upwork jobs from your saved-search RSS feeds, scores them against your personal fit rubric, drafts proposals for the strongest matches, and emails you a digest.

You sit down with coffee. The day's triage is done.

## What it does

1. Fetches new jobs from your Upwork RSS feeds (the URLs from Lesson 6.2).
2. Filters out junk (stale, off-niche, too low budget).
3. Scores each survivor 0-80 using your rubric (the one from Lesson 6.3).
4. Drafts a proposal for any job above your `apply_threshold` using your `/proposal` skill.
5. Sends you a single email digest. You review and apply manually.

## What it does NOT do

- It does not apply to jobs automatically. (Against ToS. Also bad for your reputation.)
- It does not scrape the Upwork site. (Uses only the sanctioned RSS feeds.)
- It does not promise to find great jobs every day. The fit rate of any given day is what your niche supports — sometimes 0, sometimes 5.

## Setup (5-10 minutes)

### 1. Copy this folder into your project area

```
cp -R ~/upwork-claude-course/scout-agent ~/claude-projects/02-scout-agent
cd ~/claude-projects/02-scout-agent
git init
```

### 2. Install dependencies

**Use a virtualenv** — modern Python installs (Homebrew on macOS, system Python on most Linux distros) enforce PEP 668 and will refuse a raw `pip install`:

```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

You'll need to `source .venv/bin/activate` in any shell where you run the scout. The `run_scout.sh` script handles this automatically.

### 3. Configure

Copy `config.example.yaml` to `config.yaml` and fill in:

```
cp config.example.yaml config.yaml
```

Edit:

- `feeds:` — your Upwork RSS feed URLs (from Lesson 6.2). Treat as secrets.
- `apply_threshold:` — minimum score (out of 80) to draft a proposal. Start at 56.
- `email:` — SMTP credentials for the digest.
- Niche-specific hard filters in `filters:`.

### 4. Drop in your rubric

Open `skills/scout-score.md`. Replace the example rubric with the one you wrote in Lesson 6.3. The structure stays the same — just edit dimensions and definitions.

### 5. Drop in your proposal skill

This repo expects you to have already written `~/.claude/skills/proposal.md` in Lesson 3.8. The scout will invoke `/proposal` for drafting.

### 6. Test once manually

```
bash run_scout.sh
```

You should see fetched jobs, scores, and a digest email in your inbox within 2-5 minutes.

### 7. Schedule it (Lesson 6.5)

Add a cron or launchd entry to run `run_scout.sh` at 6am or 7am daily.

## File layout

```
scout-agent/
├── README.md             ← this file
├── config.example.yaml   ← copy to config.yaml and edit
├── requirements.txt      ← Python dependencies
├── run_scout.sh          ← orchestrates the pipeline
├── fetch_jobs.py         ← pulls jobs from RSS, dedups
├── score_jobs.py         ← runs each job through the rubric skill
├── draft_proposals.py    ← invokes /proposal for high-scoring jobs
├── send_digest.py        ← emails the day's digest
├── state/                ← seen-jobs cache (auto-created)
├── prompts/
│   └── digest_email.md   ← template for the digest email
└── skills/
    └── scout-score.md    ← scoring skill (edit this with your rubric)
```

## How the pieces fit (Lesson 6.4 deep-dive)

The shell script chains four Python scripts:

1. `fetch_jobs.py` → `state/jobs_today.jsonl`
2. `score_jobs.py state/jobs_today.jsonl` → `state/scored_today.jsonl`
3. `draft_proposals.py state/scored_today.jsonl` → `state/digest.json`
4. `send_digest.py state/digest.json` → your inbox

Each script is small (50-150 lines) and editable. Read them. Modify them.

## Cost

- Free if running via Claude Code on Claude Max 5x (no additional cost).
- ~$0.50-$2.00/day on the Anthropic API at typical volumes.

## Troubleshooting

See `TROUBLESHOOTING.md`.

## Limits and warnings

- This is YOUR scout. If the RSS endpoint URL leaks, the world has your saved search. Don't push `config.yaml` to a public repo. `.gitignore` excludes it by default.
- Run it once a day. Don't poll every hour — Upwork doesn't love that.
- If you're banned from Upwork, this isn't a workaround. We don't bypass Upwork; we use the RSS they give you.
