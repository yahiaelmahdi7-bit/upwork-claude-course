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
