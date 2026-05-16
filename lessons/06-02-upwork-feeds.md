# 6.2 — Upwork's RSS feeds, search URLs, and what the agent can actually see

## Why this matters

The scout needs a data source. Upwork provides official RSS feeds for saved searches — this is the safe, sanctioned, sustainable input. No scraping, no ToS violations, no waking up to a banned account. This lesson teaches you how to construct exactly the feed your scout needs, and what data comes out the other end.

## What you'll learn

- How Upwork's search and RSS system works.
- How to construct a query URL.
- How to convert a saved search into an RSS feed URL.
- What fields the feed gives you (and what's missing).
- What to do if/when Upwork removes RSS.

## The lesson

### The basic shape

Upwork has two related URLs you'll care about:

1. **Search results URL** — `https://www.upwork.com/search/jobs/?q=...` (human-readable, for you).
2. **RSS feed URL** — `https://www.upwork.com/ab/feed/jobs/rss?...` (machine-readable, for Claude).

The RSS URL is derived from the search URL with the same parameters. You build the search; Claude fetches the feed.

### Constructing a search

Open `https://www.upwork.com/nx/search/jobs/` in your browser. Build the search you want using the filters:

- **Query keywords** — `q=claude OR automation OR scraper`.
- **Hourly rate** — `hourly_rate=30-150`.
- **Job type** — `t=0,1` (fixed and hourly, or pick one).
- **Budget** — `amount=200-5000` (for fixed-price).
- **Country of client** — `location=United States` if you want.
- **Workload, duration, experience level** — also filterable.

After you've filtered, copy the URL from the address bar. That's your search URL.

Example:

```
https://www.upwork.com/nx/search/jobs/?q=chrome%20extension&t=0&amount=200-5000&sort=recency
```

### Converting to RSS

Upwork exposes RSS for saved searches. The pattern:

1. Save the search in Upwork (top-right of the results page → "Save search").
2. Go to your saved searches.
3. Each saved search has an RSS icon / link. Right-click → copy URL.

The URL looks like:

```
https://www.upwork.com/ab/feed/jobs/rss?...&securityToken=...&userUid=...&orgUid=...
```

The `securityToken` makes the feed personal to you. **Treat it as a secret.** Don't paste it in screenshots or commit it to git. If it leaks, regenerate it by deleting the saved search and recreating it.

If your Upwork plan doesn't show RSS links, ask support. Upwork has toggled this UI on and off for various plan tiers over the years, so your account might need it enabled.

### What's in the feed

The RSS feed gives you, for each job, roughly:

- Job title.
- Job description (sometimes truncated).
- Posted time.
- Job URL.
- Category.
- Skills (tags).
- Budget (when stated as a fixed amount or range).
- Country of client.

What's NOT in the RSS:

- Client's full hire history.
- Client's payment-verification status.
- Number of proposals already submitted.

For those, the scout has to either (a) follow the job URL and parse the page (technically against ToS — risky), or (b) defer them to your review step, where you check those signals manually before applying.

We default to **option (b)** — the scout filters on what's in the feed; you check the rest. Safe, fast, and you stay in Upwork's good graces.

### Multiple feeds at once

You'll want 2-4 feeds covering your niche:

- One narrow (your primary keywords).
- One broader (your secondary keywords).
- One specific (e.g., "AI chatbot" if that's a hot sub-area for you).

The scout pulls from all of them, de-duplicates by URL, and processes. Don't overthink the boundaries — if you catch 80% of your niche across three feeds, you're doing fine.

### Fallback: CSV export

If RSS isn't available, fallback option one: manually visit the search page, click "Export to CSV" (when available), drop the CSV into the scout's `input/` folder. Rest of the pipeline is the same.

If even that's not available, fallback option two: the scout has a "manual paste" mode where you copy-paste 10-20 job titles + URLs and Claude pulls full details by visiting each URL via Playwright MCP. Slow, but it works.

### Other sources to consider

The scout architecture isn't Upwork-specific. The same pipeline works for Contra, Toptal, WeWorkRemotely, AngelList — anywhere with an RSS feed or CSV export. If you ever diversify off Upwork (Module 8), the scout adapts. For now, Upwork-only is fine.

### Rate limits and politeness

Hit the RSS endpoint at most once or twice per day. The scheduled morning run is enough — new jobs arrive overnight, and you check them in the morning. Don't poll every 5 minutes thinking you'll get an edge; you'll just get rate-limited or banned.

The scout code we install in Lesson 6.4 has built-in rate limiting and de-duplication, so accidental over-fetching won't happen.

## The build step

Do this now:

1. Go to Upwork and build a saved search that matches your niche (use the filters).
2. Save the search.
3. Find the RSS link for it (in your saved searches list).
4. Copy the URL. **Don't share it.**
5. Open the URL in a browser — you should see XML/RSS content. That's the feed.

Save the URL somewhere private (notes app, password manager). You'll paste it into the scout's `config.yaml` in Lesson 6.4.

Build 2-3 feeds if your niche has sub-areas. The scout will combine them. Start with one if you're not sure yet — you can always add more later.

## Common traps

- **"Upwork's UI keeps changing — I can't find the RSS link."** Use the search box in Upwork's help center. Or message support. Or use the fallback CSV approach. Don't spend more than 10 minutes on this.
- **"My RSS URL leaked publicly."** Regenerate it: delete the saved search, recreate it. The token rotates.
- **"My feed shows old jobs."** Upwork's RSS sometimes lags. The scout de-duplicates by URL across runs, so old jobs don't get re-scored. Not a problem.
- **"My feed is empty."** Your search filters might be too narrow. Broaden the query, or check that you saved the search correctly.

## Check yourself

1. What's the relationship between a saved search and an RSS feed URL?
2. Why must you treat the `securityToken` as a secret?
3. What's in the RSS feed and what's missing?

## Next lesson

→ [6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric](06-03-scout-design.md)
