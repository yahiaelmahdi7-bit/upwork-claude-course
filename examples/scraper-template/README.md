# Scraper Template — Daily Digest Pattern

A working Python scraper + email digest template, demonstrating the architecture from Module 4.2 of the course. Generalized so you can swap the source URL and parsing logic, and the rest of the pipeline stays.

## What it does

- Fetches a URL with a polite User-Agent and retries on transient failures.
- Parses items off the page (Hacker News front-page by default — replace `parse_items()` for your site).
- De-duplicates against `seen.json` so each item is only emailed once.
- Sends a daily email digest of new items.

## Why this architecture for client work

Every "scrape + report" client gig has the same shape: fetch → parse → dedupe → notify. Building it as a template means each new client job is a 30-minute customization (point at their URL, write their site's CSS selectors) rather than a 4-hour build from scratch.

## Setup

```bash
# 1. From this folder:
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

# 2. Copy and fill in credentials:
cp .env.example .env
# Edit .env with your SMTP credentials.

# 3. Test run:
python scrape.py
```

You should receive an email digest at `RECIPIENT`. First run will report all current items as "new" (seen.json doesn't exist yet); subsequent runs only email new items.

## Scheduling

For local cron (Mac/Linux/WSL):

```cron
0 7 * * * cd /path/to/scraper-template && /path/to/.venv/bin/python scrape.py >> scrape.log 2>&1
```

For Vercel cron (free, cloud-hosted): wrap `main()` in a Vercel function handler and define the cron in `vercel.json`. The pattern is identical to the scout-agent's Vercel cron setup (Lesson 6.5).

## Customizing for a client

Edit two things:

1. **`SOURCE_URL`** in `.env` (or hardcode if it's a constant).
2. **`parse_items()`** in `scrape.py` — return a list of dicts where each has an `id` (stable unique key) plus any fields you want in the digest.

Example: scraping a real-estate site for new listings under a budget:

```python
def parse_items(html):
    soup = BeautifulSoup(html, "html.parser")
    items = []
    for card in soup.select("article.listing-card"):
        price = parse_price(card.select_one(".price").get_text())
        if price > 2_000_000:  # client's max budget
            continue
        items.append({
            "id": card.get("data-listing-id"),
            "title": card.select_one(".title").get_text(strip=True),
            "url": "https://example.com" + card.select_one("a").get("href"),
            "price": price,
        })
    return items
```

That's it. Everything else (retry, de-dup, email rendering, scheduling) works the same.

## Common production tweaks

When a client is paying for this, the additions you'll usually make:

- **Rate limiting:** `time.sleep(1)` between requests if you're scraping multiple pages.
- **Pagination:** loop until no "next" link.
- **Better dedup:** drop items from `seen.json` after 90 days so it doesn't grow forever.
- **Sheets export:** in addition to email, append rows to a Google Sheet (client's CRM).
- **Failure alerts:** if the scraper raises an exception, send a separate "scraper broke" email so the client isn't surprised by silence.

Each is 30-60 minutes. None are in the template — start lean, add per client.

## Sites that fight scrapers (worth knowing)

Some sites detect bot traffic and return 403 or block your IP. If `fetch_html()` hits that:

- Slow down (sleep 2-5 seconds between requests).
- Set a realistic User-Agent and `Accept-Language` header.
- For aggressive sites, switch from `requests` to Playwright (via the MCP from Lesson 3.5) — Playwright drives a real browser so most bot detection passes.
- Last resort: paid services like ScraperAPI or Bright Data. Charge the client accordingly.

If the site has an RSS feed, public API, or sitemap, use that *instead* of scraping HTML. Always check first.

## Validation

Quick syntax check before scheduling:

```bash
python3 -m py_compile scrape.py && echo "syntax OK"
```

Run with dummy `SOURCE_URL` set to a known-stable site (HN works) and see if `seen.json` gets created.
