"""
score_jobs.py — score each fetched job against the rubric in skills/scout-score.md.

Reads state/jobs_today.jsonl, writes state/scored_today.jsonl
with each job augmented with score, dimension breakdown, verdict, reason.
"""

import json
import os
import re
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).parent
STATE = ROOT / "state"
RUBRIC_PATH = ROOT / "skills" / "scout-score.md"
IN_PATH = STATE / "jobs_today.jsonl"
OUT_PATH = STATE / "scored_today.jsonl"


def load_config():
    with open(ROOT / "config.yaml") as f:
        return yaml.safe_load(f)


def load_rubric() -> str:
    return RUBRIC_PATH.read_text()


def score_with_api(job: dict, rubric: str, model: str) -> dict:
    """Score one job using the Anthropic API."""
    from anthropic import Anthropic
    client = Anthropic()

    prompt = (
        f"{rubric}\n\n---\n\nJob to score:\n\nTitle: {job['title']}\n\n"
        f"Description:\n{job['description']}\n\n"
        f"Budget: {job.get('budget_usd', 'not stated')}\n\n"
        f"Return ONLY the JSON object specified by the rubric. No commentary."
    )

    resp = client.messages.create(
        model=model,
        max_tokens=800,
        messages=[{"role": "user", "content": prompt}],
    )
    text = resp.content[0].text
    return extract_json(text)


def score_with_code(job: dict, rubric: str) -> dict:
    """Score by shelling out to `claude` CLI in non-interactive mode."""
    import subprocess
    prompt = (
        f"{rubric}\n\n---\n\nJob to score:\n\nTitle: {job['title']}\n\n"
        f"Description:\n{job['description']}\n\n"
        f"Budget: {job.get('budget_usd', 'not stated')}\n\n"
        f"Return ONLY the JSON object. No commentary."
    )
    result = subprocess.run(
        ["claude", "--print"],
        input=prompt,
        capture_output=True,
        text=True,
        timeout=120,
    )
    if result.returncode != 0:
        raise RuntimeError(f"claude CLI failed: {result.stderr}")
    return extract_json(result.stdout)


def extract_json(text: str) -> dict:
    """Pull the first {...} block from a string."""
    m = re.search(r"\{.*\}", text, re.DOTALL)
    if not m:
        raise ValueError(f"No JSON in response: {text[:200]}")
    return json.loads(m.group(0))


def main():
    cfg = load_config()
    rubric = load_rubric()
    mode = cfg.get("claude_mode", "code")
    api_model = cfg.get("claude_api_model", "claude-haiku-4-5-20251001")

    if not IN_PATH.exists():
        print("No jobs to score — fetch step produced nothing.")
        OUT_PATH.write_text("")
        return

    with open(IN_PATH) as f:
        jobs = [json.loads(line) for line in f if line.strip()]

    scored = []
    for i, job in enumerate(jobs, 1):
        print(f"[{i}/{len(jobs)}] scoring: {job['title'][:60]}...")
        try:
            if mode == "api":
                result = score_with_api(job, rubric, api_model)
            else:
                result = score_with_code(job, rubric)
        except Exception as e:
            print(f"  ERROR: {e}", file=sys.stderr)
            result = {"total": 0, "verdict": "skip", "one_line_reason": f"scoring error: {e}"}

        job["score"] = result.get("total", 0)
        job["scores"] = result.get("scores", {})
        job["verdict"] = result.get("verdict", "skip")
        job["reason"] = result.get("one_line_reason", "")
        scored.append(job)

    scored.sort(key=lambda j: j["score"], reverse=True)

    with open(OUT_PATH, "w") as f:
        for job in scored:
            f.write(json.dumps(job) + "\n")

    print(f"Scored {len(scored)} jobs → {OUT_PATH}")
    if scored:
        print(f"Top: {scored[0]['score']}/80 — {scored[0]['title'][:60]}")


if __name__ == "__main__":
    main()
