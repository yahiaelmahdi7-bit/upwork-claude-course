"""
send_digest.py — email the day's digest.

Reads state/digest.json (produced by draft_proposals.py) and sends a
plain+HTML email via SMTP. If nothing meaningful was found, sends a short
"no matches today" note.
"""

import json
import smtplib
import ssl
from datetime import date
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from pathlib import Path

import yaml

ROOT = Path(__file__).parent
DIGEST_PATH = ROOT / "state" / "digest.json"


def load_config():
    with open(ROOT / "config.yaml") as f:
        return yaml.safe_load(f)


def render_text(digest: dict) -> str:
    out = []
    out.append(f"Scout digest — {date.today().isoformat()}\n")
    out.append(f"{len(digest['top'])} ready-to-apply · {len(digest['borderline'])} borderline · {len(digest['skipped'])} low-scoring\n")

    if digest["top"]:
        out.append("\n=== TOP MATCHES ===\n")
        for j in digest["top"]:
            out.append(f"\n[{j['score']}/80] {j['title']}")
            out.append(f"  {j['url']}")
            if j.get("reason"):
                out.append(f"  Reason: {j['reason']}")
            out.append(f"\n--- Draft proposal ---")
            out.append(j.get("draft", "[no draft]"))
            out.append("--- end draft ---\n")

    if digest["borderline"]:
        out.append("\n=== BORDERLINE (no draft) ===\n")
        for j in digest["borderline"]:
            out.append(f"  [{j['score']}/80] {j['title']}")
            out.append(f"    {j['url']}")
            if j.get("reason"):
                out.append(f"    {j['reason']}")

    return "\n".join(out)


def render_html(digest: dict) -> str:
    parts = [f"<h2>Scout digest — {date.today().isoformat()}</h2>"]
    parts.append(
        f"<p>{len(digest['top'])} ready-to-apply · "
        f"{len(digest['borderline'])} borderline · "
        f"{len(digest['skipped'])} low-scoring</p>"
    )

    if digest["top"]:
        parts.append("<h3>Top matches</h3>")
        for j in digest["top"]:
            parts.append(
                f"<div style='border-left: 3px solid #1a73e8; padding-left: 12px; margin: 16px 0;'>"
                f"<div><strong>[{j['score']}/80] {escape(j['title'])}</strong></div>"
                f"<div><a href='{escape(j['url'])}'>Open on Upwork</a></div>"
                f"<div style='color:#555'>{escape(j.get('reason',''))}</div>"
                f"<div style='background:#f6f6f6; padding:10px; margin-top:6px; white-space:pre-wrap; font-family:ui-monospace,monospace; font-size:13px;'>"
                f"{escape(j.get('draft','[no draft]'))}</div>"
                f"</div>"
            )

    if digest["borderline"]:
        parts.append("<h3>Borderline</h3><ul>")
        for j in digest["borderline"]:
            parts.append(
                f"<li>[{j['score']}/80] <a href='{escape(j['url'])}'>{escape(j['title'])}</a> "
                f"<span style='color:#777'>— {escape(j.get('reason',''))}</span></li>"
            )
        parts.append("</ul>")

    return "<html><body style='font-family: -apple-system, system-ui, sans-serif;'>" + "".join(parts) + "</body></html>"


def escape(s: str) -> str:
    return (s or "").replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def main():
    cfg = load_config()
    e = cfg["email"]

    digest = json.loads(DIGEST_PATH.read_text())
    total = len(digest["top"]) + len(digest["borderline"])

    msg = MIMEMultipart("alternative")
    msg["From"] = e["smtp_user"]
    msg["To"] = e["recipient"]
    subj_prefix = e.get("subject_prefix", "[Scout]")
    msg["Subject"] = f"{subj_prefix} {date.today().isoformat()} — {len(digest['top'])} top, {total} total"

    msg.attach(MIMEText(render_text(digest), "plain"))
    msg.attach(MIMEText(render_html(digest), "html"))

    context = ssl.create_default_context()
    with smtplib.SMTP(e["smtp_server"], e["smtp_port"]) as server:
        server.starttls(context=context)
        server.login(e["smtp_user"], e["smtp_pass"])
        server.send_message(msg)

    print(f"Sent digest to {e['recipient']}.")


if __name__ == "__main__":
    main()
