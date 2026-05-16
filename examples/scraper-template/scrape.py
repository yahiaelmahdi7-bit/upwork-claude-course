"""
scrape.py — generic daily scraper + email digest template.

This is the working pattern from Module 4.2 of the course. Replace SOURCE_URL
and the parse_items() function for the specific site, and the rest of the
pipeline (de-dup, digest, email) stays the same.

Architecture:
    fetch HTML → parse_items() → diff against seen.json → send digest if new

Idempotent: safe to run multiple times in a day. Only emails when there are
new items. seen.json grows over time; for production, periodically prune it.
"""

import json
import os
import smtplib
import ssl
import sys
import time
from datetime import date
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from pathlib import Path

import requests
from bs4 import BeautifulSoup
from dotenv import load_dotenv

load_dotenv()

# ─── Configuration ────────────────────────────────────────────────────────────
SOURCE_URL = os.environ.get("SCRAPE_URL", "https://news.ycombinator.com")
USER_AGENT = "DailyScraper/0.1 (your-email@example.com)"
TIMEOUT_SECONDS = 30
RETRY_ATTEMPTS = 3
RETRY_BACKOFF_SECONDS = 5

SMTP_SERVER = os.environ["SMTP_SERVER"]
SMTP_PORT = int(os.environ.get("SMTP_PORT", "587"))
SMTP_USER = os.environ["SMTP_USER"]
SMTP_PASS = os.environ["SMTP_PASS"]
RECIPIENT = os.environ["RECIPIENT"]
SUBJECT_PREFIX = os.environ.get("SUBJECT_PREFIX", "[Daily Scraper]")

STATE_PATH = Path(__file__).parent / "seen.json"


# ─── Fetching ─────────────────────────────────────────────────────────────────
def fetch_html(url: str) -> str:
    """Fetch a URL with retries and a polite User-Agent."""
    last_err = None
    for attempt in range(1, RETRY_ATTEMPTS + 1):
        try:
            r = requests.get(
                url,
                headers={"User-Agent": USER_AGENT},
                timeout=TIMEOUT_SECONDS,
            )
            r.raise_for_status()
            return r.text
        except requests.RequestException as e:
            last_err = e
            print(f"[fetch] attempt {attempt} failed: {e}", file=sys.stderr)
            if attempt < RETRY_ATTEMPTS:
                time.sleep(RETRY_BACKOFF_SECONDS * attempt)
    raise RuntimeError(f"all fetch attempts failed: {last_err}")


# ─── Parsing (THIS IS THE PART YOU EDIT FOR EACH SITE) ───────────────────────
def parse_items(html: str) -> list[dict]:
    """
    Return a list of dicts representing items found on the page.
    Each dict MUST include 'id' (a stable unique identifier) and may include
    any other fields you want in the digest (title, url, price, etc.).
    """
    soup = BeautifulSoup(html, "html.parser")
    items = []
    # Example for Hacker News front page; replace with your site's selector.
    for row in soup.select("tr.athing"):
        title_link = row.select_one(".titleline a")
        if not title_link:
            continue
        items.append({
            "id": row.get("id") or title_link.get("href"),
            "title": title_link.get_text(strip=True),
            "url": title_link.get("href"),
        })
    return items


# ─── De-duplication ───────────────────────────────────────────────────────────
def load_seen() -> set[str]:
    if STATE_PATH.exists():
        return set(json.loads(STATE_PATH.read_text()))
    return set()


def save_seen(seen: set[str]) -> None:
    STATE_PATH.write_text(json.dumps(sorted(seen)))


# ─── Email digest ─────────────────────────────────────────────────────────────
def render_text(new_items: list[dict]) -> str:
    if not new_items:
        return "No new items today."
    lines = [f"New items found today ({date.today().isoformat()}):", ""]
    for item in new_items:
        lines.append(f"- {item.get('title', '(no title)')}")
        if item.get("url"):
            lines.append(f"  {item['url']}")
    return "\n".join(lines)


def render_html(new_items: list[dict]) -> str:
    if not new_items:
        return "<p>No new items today.</p>"
    items_html = []
    for item in new_items:
        title = (item.get("title") or "").replace("<", "&lt;")
        url = item.get("url", "#")
        items_html.append(f'<li><a href="{url}">{title}</a></li>')
    return f"""<html><body style="font-family: system-ui, sans-serif;">
<h2>{date.today().isoformat()}</h2>
<ul>{"".join(items_html)}</ul>
</body></html>"""


def send_email(new_items: list[dict]) -> None:
    msg = MIMEMultipart("alternative")
    msg["From"] = SMTP_USER
    msg["To"] = RECIPIENT
    count = len(new_items)
    msg["Subject"] = f"{SUBJECT_PREFIX} {date.today().isoformat()} — {count} new"

    msg.attach(MIMEText(render_text(new_items), "plain"))
    msg.attach(MIMEText(render_html(new_items), "html"))

    context = ssl.create_default_context()
    with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
        server.starttls(context=context)
        server.login(SMTP_USER, SMTP_PASS)
        server.send_message(msg)


# ─── Main ─────────────────────────────────────────────────────────────────────
def main():
    html = fetch_html(SOURCE_URL)
    items = parse_items(html)
    print(f"[parse] found {len(items)} items on page")

    seen = load_seen()
    new_items = [item for item in items if item["id"] not in seen]
    print(f"[dedupe] {len(new_items)} are new since last run")

    # Always send: even "no new items" tells the client the scraper ran.
    send_email(new_items)
    print(f"[email] sent digest to {RECIPIENT}")

    # Mark all current items as seen for next run.
    seen.update(item["id"] for item in items)
    save_seen(seen)


if __name__ == "__main__":
    main()
