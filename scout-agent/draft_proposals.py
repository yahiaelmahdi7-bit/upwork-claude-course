"""
draft_proposals.py — for any job scoring at or above apply_threshold,
invoke the /proposal skill to draft a proposal.

Reads state/scored_today.jsonl, writes state/digest.json with both the
high-scoring jobs (with drafts) and the borderline jobs (without drafts).
"""

import json
import os
import re
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).parent
STATE = ROOT / "state"
IN_PATH = STATE / "scored_today.jsonl"
OUT_PATH = STATE / "digest.json"


def load_config():
    with open(ROOT / "config.yaml") as f:
        return yaml.safe_load(f)


def draft_with_code(job: dict) -> str:
    """Use the /proposal skill via the claude CLI."""
    prompt = (
        "Use the /proposal skill to draft a proposal for this Upwork job.\n\n"
        f"Job title: {job['title']}\n\n"
        f"Job description:\n{job['description']}\n\n"
        f"Budget: {job.get('budget_usd', 'not stated')}\n\n"
        "Return only the proposal text. No commentary, no headings, no labels."
    )
    result = subprocess.run(
        ["claude", "--print"],
        input=prompt,
        capture_output=True,
        text=True,
        timeout=180,
    )
    if result.returncode != 0:
        raise RuntimeError(f"claude CLI failed: {result.stderr}")
    return result.stdout.strip()


def draft_with_api(job: dict, model: str) -> str:
    """Fallback when claude CLI isn't preferred — embeds the proposal skill body inline."""
    from anthropic import Anthropic
    client = Anthropic()

    skill_path = Path.home() / ".claude" / "skills" / "proposal.md"
    if not skill_path.exists():
        skill_body = "Write a 150-180 word direct, conversational Upwork proposal that addresses the post specifically."
    else:
        skill_body = skill_path.read_text()

    prompt = (
        f"{skill_body}\n\n---\n\n"
        f"Job title: {job['title']}\n\n"
        f"Job description:\n{job['description']}\n\n"
        f"Budget: {job.get('budget_usd', 'not stated')}\n\n"
        "Return only the proposal text."
    )
    resp = client.messages.create(
        model=model,
        max_tokens=600,
        messages=[{"role": "user", "content": prompt}],
    )
    return resp.content[0].text.strip()


def main():
    cfg = load_config()
    threshold = cfg.get("apply_threshold", 56)
    digest_min = cfg.get("digest_min_top_score", 40)
    mode = cfg.get("claude_mode", "code")
    api_model = cfg.get("claude_api_model", "claude-sonnet-4-6")

    if not IN_PATH.exists() or IN_PATH.stat().st_size == 0:
        OUT_PATH.write_text(json.dumps({"top": [], "borderline": [], "skipped": []}))
        print("Nothing scored; empty digest.")
        return

    with open(IN_PATH) as f:
        scored = [json.loads(line) for line in f if line.strip()]

    top, borderline, skipped = [], [], []
    for job in scored:
        s = job["score"]
        if s >= threshold:
            print(f"Drafting for {s}/80: {job['title'][:60]}")
            try:
                if mode == "api":
                    job["draft"] = draft_with_api(job, api_model)
                else:
                    job["draft"] = draft_with_code(job)
            except Exception as e:
                print(f"  ERROR drafting: {e}", file=sys.stderr)
                job["draft"] = f"[Draft failed: {e}]"
            top.append(job)
        elif s >= digest_min:
            borderline.append(job)
        else:
            skipped.append(job)

    digest = {"top": top, "borderline": borderline, "skipped": skipped}
    OUT_PATH.write_text(json.dumps(digest, indent=2))
    print(f"Digest: {len(top)} top, {len(borderline)} borderline, {len(skipped)} skipped.")


if __name__ == "__main__":
    main()
