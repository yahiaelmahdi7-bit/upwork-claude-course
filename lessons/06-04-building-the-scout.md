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
