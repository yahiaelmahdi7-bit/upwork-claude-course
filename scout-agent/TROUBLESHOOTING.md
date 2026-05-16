# Scout Troubleshooting

## `pip install` says "externally-managed-environment"
Modern macOS (Homebrew Python) and most current Linux distros enforce PEP 668 — they refuse direct `pip install` outside a virtualenv. Use a venv:
```
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```
`run_scout.sh` auto-activates `.venv` if present.

## "Skipping unconfigured feed"
You didn't replace the `REPLACE_ME` placeholder in `config.yaml`. Edit it.

## Feed returns 0 entries
- Open the RSS URL in your browser. Do you see XML? If yes but no items, your search filters are too narrow.
- If the page redirects to a login, the `securityToken` may have expired. Regenerate the saved-search RSS in Upwork.

## `claude: command not found`
The scout's `code` mode shells out to the `claude` CLI. Either:
- Install Claude Code (Lesson 0.5) and ensure it's on your PATH.
- Or switch to `claude_mode: "api"` in `config.yaml` and set `ANTHROPIC_API_KEY` in your env.

## "claude --print" hangs
The CLI may be waiting on input. Try running `claude --print` manually with a short message. If it hangs interactively, your Claude Code version may not support `--print`. Upgrade Claude Code or switch to API mode.

## SMTP error: "Authentication failed"
Gmail requires an App Password — not your regular password. Create one at
https://myaccount.google.com/apppasswords and paste it into `config.yaml`.

## All jobs score 0
- The CLI/API isn't returning JSON. Run `score_jobs.py` once interactively and inspect the response.
- Common cause: the rubric prompt got cut off or the response had extra text. The `extract_json()` function pulls the first `{...}` block; if it can't, it falls back to score 0 with the error reason.

## Same jobs in tomorrow's digest
- `state/seen_jobs.json` may have been deleted. The scout re-adds jobs as it processes them.
- If you want to force a re-run on yesterday's jobs, delete that file.

## Cron runs but no email arrives
- Cron has a minimal `$PATH`. Use full paths in `run_scout.sh` if needed.
- Check `logs/YYYY-MM-DD.log` for errors.
- Test the script manually first: `bash run_scout.sh`. Once that works, then schedule.

## "I want it to apply automatically"
No. That's against Upwork's ToS and tanks proposal quality. The human-in-the-loop is intentional.
