"""
fetch_jobs.py — pull new Upwork jobs from RSS feeds.

Reads config.yaml. Writes state/jobs_today.jsonl (one JSON object per line).
De-duplicates against state/seen_jobs.json so a job is only processed once.
"""

import json
import os
import sys
from datetime import datetime, timedelta, timezone
from pathlib import Path

import feedparser
import yaml

ROOT = Path(__file__).parent
STATE = ROOT / "state"
STATE.mkdir(exist_ok=True)

SEEN_PATH = STATE / "seen_jobs.json"
OUT_PATH = STATE / "jobs_today.jsonl"


def load_config():
    with open(ROOT / "config.yaml") as f:
        return yaml.safe_load(f)


def load_seen() -> set[str]:
    if SEEN_PATH.exists():
        return set(json.loads(SEEN_PATH.read_text()))
    return set()


def save_seen(seen: set[str]):
    SEEN_PATH.write_text(json.dumps(sorted(seen)))


def passes_hard_filters(job: dict, filters: dict) -> tuple[bool, str]:
    """Return (passes, reason_if_not)."""
    text = f"{job['title']}\n{job['description']}".lower()

    for kw in filters.get("exclude_keywords", []) or []:
        if kw.lower() in text:
            return False, f"excluded keyword: {kw}"

    required = filters.get("required_keywords", []) or []
    if required and not any(kw.lower() in text for kw in required):
        return False, "no required keyword matched"

    age_hours = (datetime.now(timezone.utc) - job["posted_at"]).total_seconds() / 3600
    if age_hours > filters.get("max_age_hours", 36):
        return False, f"too old ({age_hours:.0f}h)"

    min_budget = filters.get("min_budget", 0)
    if min_budget and job.get("budget_usd") is not None and job["budget_usd"] < min_budget:
        return False, f"budget below min ({job['budget_usd']} < {min_budget})"

    return True, ""


def parse_feed(url: str) -> list[dict]:
    parsed = feedparser.parse(url)
    out = []
    for entry in parsed.entries:
        # Upwork's RSS format includes title, link, summary, published_parsed.
        # Budget detection is heuristic — Upwork inlines it in the description.
        posted_at = datetime(*entry.published_parsed[:6], tzinfo=timezone.utc) if hasattr(entry, "published_parsed") else datetime.now(timezone.utc)
        out.append({
            "id": entry.link.split("~")[-1].split("/")[0] if "~" in entry.link else entry.link,
            "title": entry.title,
            "url": entry.link,
            "description": entry.get("summary", ""),
            "posted_at": posted_at,
            "budget_usd": extract_budget(entry.get("summary", "")),
        })
    return out


def extract_budget(text: str) -> float | None:
    """Heuristic: pull out a USD number near the word 'Budget' if present."""
    import re
    m = re.search(r"Budget[^$]*\$([\d,]+)", text)
    if m:
        try:
            return float(m.group(1).replace(",", ""))
        except ValueError:
            return None
    return None


def main():
    cfg = load_config()
    feeds = cfg.get("feeds", [])
    filters = cfg.get("filters", {}) or {}
    max_jobs = cfg.get("max_jobs_per_run", 40)

    seen = load_seen()
    fresh = []

    for url in feeds:
        if not url or "REPLACE_ME" in url:
            print(f"Skipping unconfigured feed: {url[:60]}...")
            continue
        try:
            jobs = parse_feed(url)
        except Exception as e:
            print(f"ERROR fetching feed: {e}", file=sys.stderr)
            continue

        for job in jobs:
            if job["id"] in seen:
                continue
            passes, why = passes_hard_filters(job, filters)
            if not passes:
                seen.add(job["id"])  # Mark as seen so we don't re-evaluate
                continue
            fresh.append(job)
            seen.add(job["id"])

    fresh = fresh[:max_jobs]
    save_seen(seen)

    with open(OUT_PATH, "w") as f:
        for job in fresh:
            j = dict(job)
            j["posted_at"] = j["posted_at"].isoformat()
            f.write(json.dumps(j) + "\n")

    print(f"Fetched {len(fresh)} new jobs after hard filters → {OUT_PATH}")


if __name__ == "__main__":
    main()
