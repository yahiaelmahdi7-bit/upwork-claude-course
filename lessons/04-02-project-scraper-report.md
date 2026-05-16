# 4.2 — Project 2: A scraper that emails a daily report

## Why this matters

The second most common Upwork job category is "scrape this and put it in a spreadsheet (or email me a summary)." It's so common because every business owner has some recurring info they manually check (competitor prices, new listings on a site, mentions of their brand). You can productize this. Build the scraper, schedule it, email the report. $200-$500 per setup, plus often a monthly retainer for maintenance. By the end of this lesson, you have one in your portfolio.

## What you'll learn

- The simple scraper architecture you'll reuse for every job.
- Python + requests + BeautifulSoup basics (Claude writes; you understand).
- How to send a daily email from a script.
- How to schedule the scraper to run automatically.
- The version that works locally vs. the version you hand off to a non-technical client.

## The lesson

### Reference implementation

A complete, validated scraper + email digest template lives at [`examples/scraper-template/`](../examples/scraper-template/). It actually works — I ran it against Hacker News while writing this lesson and it pulled 30 stories on the first try.

What's in it:
- `scrape.py` — fetch with retries, parse, dedupe, send digest. ~150 lines, heavily commented.
- `requirements.txt` — 3 deps: requests, beautifulsoup4, python-dotenv.
- `.env.example` — credentials template (with the Workspace-Gmail caveat from above).
- `README.md` — setup, scheduling, customization guide.

Use it as the starting point for any "scrape X and email me" client gig. Module 4.2's architecture is exactly what's implemented. You replace `SOURCE_URL` and the `parse_items()` function for each new site; rest stays.

### The architecture

Every "scrape + report" job has the same four pieces:

1. **Scraper** — Python script that fetches data from a website and structures it.
2. **Storage** — saves what was found (CSV file, SQLite, or just keeps last-seen).
3. **Notifier** — sends an email/Slack/Sheet update with new findings.
4. **Scheduler** — runs the whole thing on a cron.

That's it. Each job differs only in the source site and the report format. Build it once, swap parts per client.

### Project to build

Let's say you have a client who runs a real estate agency in Dubai. They want to know whenever a new villa in a specific neighborhood lists under $2M. Right now they check Bayut or Property Finder every morning over coffee, manually scrolling through the same 40 listings they saw yesterday to spot the two new ones. They hate it. You'll build:

- A scraper that visits the search URL.
- Filters for new listings since yesterday.
- Emails the client a summary.

This pattern works for monitoring job boards, e-commerce price changes, marketplace listings, news mentions — anything with a public URL that updates daily.

### Step 1 — Set up the project

```
mkdir -p ~/claude-projects/clients/2026-05-real-estate-scout
cd ~/claude-projects/clients/2026-05-real-estate-scout
git init
claude
```

Create `CLAUDE.md`:

```markdown
# Real estate scout

## What this is
A daily scraper that hits [Bayut/Property Finder] for villa listings in [neighborhood], under AED 2M. Filters for new listings since yesterday. Emails the client a clean digest by 7am.

## Stack
- Python 3.
- requests + BeautifulSoup for scraping (no Selenium unless we hit JS-rendered pages).
- A local SQLite file for de-duplication (or a simple JSON state file).
- SMTP for email (via the client's Gmail, App Password).
- Cron for scheduling (Mac launchd or Linux cron).

## What to avoid
- Aggressive scraping. 1 request per page per day max. Friendly User-Agent.
- Hardcoded secrets. All credentials in .env, .env is in .gitignore.
- Anything that gets the client banned from the source site.
```

### Step 2 — Generate the scraper

```
Read CLAUDE.md. Build scraper.py that:
1. Fetches the search results page from [SOURCE URL].
2. Parses listing cards: title, price, link, photo URL, area in sqft, agent name.
3. Saves results to seen.json (de-duplication by listing URL).
4. Identifies "new" listings (URLs not in seen.json from yesterday).
5. Prints the new listings to stdout, formatted as Markdown.

Use only requests + bs4. Add error handling: retry on transient failures, log clearly.

Output the file. Don't run it yet.
```

Claude generates `scraper.py`. Read it. Run it (`python scraper.py`). See what comes out.

You may need to tweak the parsing — every site has its quirks. Iterate. "The 'price' field is coming through as 'Price: AED 1,200,000.' Strip the prefix and parse to int."

### Step 3 — Wire up email

Create a `.env` file (and add `.env` to `.gitignore`):

```
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=client@example.com
SMTP_PASS=app-password-here
RECIPIENT=client@example.com
```

For Gmail, use an [App Password](https://myaccount.google.com/apppasswords) — not the regular Gmail password. The client generates one for you. Works great for personal Gmail accounts. But if your client uses a `@company.com` work email (Google Workspace), App Passwords are usually disabled by the admin. In that case, switch to a transactional email provider like Resend, Postmark, or SendGrid — the script sends from a domain you control instead of the client's inbox. Cleaner anyway, and no wrestling with Workspace policies.

```
Add to scraper.py: read SMTP settings from .env (using python-dotenv). After identifying new listings, send an email to RECIPIENT with subject "Daily villa digest — [date]" and body listing each new listing (title, price, link, photo). Use plain text and a basic HTML version. If no new listings, send "No new listings today" so the client knows the scraper ran.
```

Run again. Check the inbox. The email should arrive.

### Step 4 — Schedule it

Now make it run automatically. On Linux or WSL, add a cron job:

```
crontab -e
```

Add this line:

```
0 6 * * * cd ~/claude-projects/clients/2026-05-real-estate-scout && /usr/bin/python3 scraper.py >> scraper.log 2>&1
```

Runs at 6am daily. On Mac you can use cron the same way, or ask Claude to generate a launchd `.plist` if you want the native macOS scheduler.

### Step 5 — Make it client-friendly

Your client isn't going to run cron. They don't want to. Two paths:

**Host it for them.** Deploy on a cheap VPS (DigitalOcean $5/month droplet, or fly.io free tier) or use a Vercel cron job. They never see the code. You charge a setup fee + a small monthly retainer ($30-$100/month) to keep it running. This is the right default for most gigs.

**Hand them a one-file app.** Wrap it with `pyinstaller` so it's a double-clickable executable and use OS-native scheduling. Heavier, more brittle, but works if the client has strong opinions about hosting.

### Step 6 — Deliver

The deliverable to the client:

1. The live scraper running on schedule.
2. A short Loom (Module 7.5) showing how it works, what to do if something breaks.
3. The first day's email so they see the output.
4. A simple admin page (optional) where they can change the search criteria.

## The build step

Build this end to end. Doesn't matter if there's no real client — pick a site you actually care about and a question you want answered daily. Some ideas:

- New jobs on Upwork matching your search (this is literally the scout agent from Module 6 — bonus).
- New books added to a publisher's catalog.
- Price changes on a specific Amazon product.
- New mentions of a keyword on Hacker News or Reddit.

Build it. Schedule it. Get one real email tomorrow morning. Commit to git. Put a description of what you built into your portfolio's "recent work" section.

## Common traps

**"The site blocks me / returns 403."** Some sites detect bot traffic. Add a normal User-Agent header, rate-limit to one request per page per day. If they actively fight scrapers, switch to Playwright with stealth mode or find an alternate source (RSS, API, sitemap).

**"My Gmail isn't sending."** You're using the regular password instead of an App Password. Gmail requires App Passwords for SMTP. Generate one at the link in step 3.

**"Cron didn't run."** Cron is finicky about paths and environment. Always use absolute paths in the cron command, always log output to a file (`>> scraper.log 2>&1`), read the log when it fails silently.

**"Client is on Windows and there's no easy cron."** Use Task Scheduler, or host it on a server. Don't ask the client to leave their laptop on 24/7.

## Check yourself

1. What are the 4 pieces of every scrape-and-report architecture?
2. Why must Gmail SMTP use an App Password instead of a regular password?
3. What's a clean way to deliver this to a non-technical client?

## Next lesson

→ [4.3 — Project 3: A no-code integration replacement (Zapier killer for one workflow)](04-03-project-zapier-killer.md)
