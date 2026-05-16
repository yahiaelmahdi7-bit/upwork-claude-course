#!/usr/bin/env bash
# run_scout.sh — orchestrates the morning pipeline.
# Stops on first error so partial state isn't shipped.

set -euo pipefail

cd "$(dirname "$0")"

# Activate the project's virtualenv if present, so scheduled runs work without
# requiring the cron user to manage the env manually. If .venv doesn't exist,
# fall back to system python3 — pip-install-from-system-python users will see
# import errors at the first script, which is the right failure mode.
if [ -f ".venv/bin/activate" ]; then
  # shellcheck source=/dev/null
  source .venv/bin/activate
  PY=python
else
  PY=python3
fi

mkdir -p state logs

LOG="logs/$(date +%Y-%m-%d).log"

echo "=== Scout run: $(date) ===" | tee -a "$LOG"

"$PY" fetch_jobs.py        2>&1 | tee -a "$LOG"
"$PY" score_jobs.py        2>&1 | tee -a "$LOG"
"$PY" draft_proposals.py   2>&1 | tee -a "$LOG"
"$PY" send_digest.py       2>&1 | tee -a "$LOG"

echo "=== Done: $(date) ===" | tee -a "$LOG"
