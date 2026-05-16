# 4.1 — Project 1: A landing page from a screenshot or competitor URL

## Why this matters

Landing pages are Upwork's #1 small-budget category. Deliver one in 2-4 hours at $300-$600 and you have a business. This project teaches the most efficient workflow: input is a reference (a screenshot or a competitor URL), output is a clean, deployable landing page in your client's voice. You'll build the *repeatable process*, not just one page — so you can do this 5 times a month, not once.

## What you'll learn

- The "reference-driven" workflow that compresses landing page builds.
- How to extract structure from a competitor URL.
- How to make the page yours, not a clone.
- The deliverable package clients actually want.

## The lesson

### Why "from a screenshot or URL" is the right approach

When a client asks for a landing page, 95% of them already have one in mind. They've seen a competitor's site or a SaaS they admire. The fastest path to a happy client is to lift the *structure* of that reference (sections, hierarchy, flow) and replace the content with theirs. Not a clone — a structurally informed original.

This sounds shady. It's not. Every designer in the world does this. You're not stealing CSS or copy — you're learning the proven *information architecture* of the reference and giving your client the same bones with different skin.

### Reference implementation

A complete, validated landing page is at [`examples/landing-page-template/`](../examples/landing-page-template/). Single HTML file, ~230 lines, all accessibility/SEO hygiene passing, mobile-responsive, no JS, no build step. Open it in your browser to see what "delivery-quality" looks like before you brief Claude.

The README in that folder explains the choices (why CSS variables, why `clamp()` for type, why no JS, why a CSS gradient instead of an image). Worth a 10-minute read before you start building.

When you build for a client, the move is: **copy this template into the client project, then ask Claude to keep the structure but swap content, copy, and colors** based on the project's CLAUDE.md. Much faster than starting from a blank page, and the result is consistent.

### The workflow

**Step 1 — Get the reference.**

Either:
- A URL the client provided ("I like how stripe.com/pricing looks").
- A screenshot the client sent.
- A page you picked because it fits the client's niche.

**Step 2 — Use Playwright MCP to capture it.**

In Claude Code (with Playwright MCP from Lesson 3.4):

```
Open https://example.com using Playwright. Take a full-page screenshot and save it as reference.png. Then read the page DOM and produce a structural outline of it — list every major section in order, with what it contains (hero, social proof, features, pricing, CTA, footer, etc.).
```

You now have:
- `reference.png` — visual reference.
- A bullet outline of the structure.

**Step 3 — Brief the build.**

Create `CLAUDE.md` in the project folder with:

```markdown
# Landing page for [client name]

## What this is
A landing page for [client name], a [what they do]. Reference structure: see structure.md. Reference screenshot: reference.png.

## Style
- [colors / fonts / tone client wants]
- Mobile-first.
- Single index.html with inline CSS. No JS. No build tools.

## Content
- Hero headline: [...]
- Subhead: [...]
- 3 benefits: [...]
- Testimonial: [...]
- CTA: [...]
- Contact: [...]

## What to avoid
- AI-generic copy.
- Stock-photo vibes.
- Excessive whitespace below the fold.
```

You fill in the client's specifics. The reference's structure becomes the skeleton.

**Step 4 — Generate the page.**

```
Read CLAUDE.md and structure.md. Look at reference.png for visual cues — colors, type weight, density. Build index.html in our style and with our content, mapping our sections to the reference's information architecture. Use inline CSS. Keep it under 500 lines. Output the file only — no commentary.
```

You'll get a first draft in 30 seconds.

**Step 5 — Iterate.**

Open `index.html` in a browser. Use the Iterator pattern (Lesson 1.4):

- "Tighten the hero. Subhead is too long."
- "Add a bit more contrast to the CTA button — currently it blends in."
- "The benefits section feels flat. Give it more visual rhythm."

5-10 iterations and the page is at delivery quality.

**Step 6 — QA with Playwright.**

```
Open index.html in Playwright at viewport 375x800 (mobile) and 1440x900 (desktop). Take screenshots of both. Tell me 3 issues you see at each viewport. Then propose fixes.
```

Fix the issues Claude finds. This is your pre-delivery polish.

**Step 7 — Deploy.**

```
vercel
```

(or whatever host the client wants — many want it on their existing domain, in which case you hand them the HTML file and instructions).

### The deliverable package

When you hand this off, you don't just send the file. You send:

1. **The live URL** (preview on Vercel).
2. **The source code** (zip or GitHub link).
3. **A 90-second Loom video** walking the client through the page (we cover Looms in Module 7.5).
4. **A short README** explaining how to make text edits even if they're not technical.

Total time: 2-4 hours for a small site, 4-8 hours for medium. Client pays $300-$800. That's $100-$150/hour without trying.

## The build step

Build a landing page for a fictional client. Pick:

- **Persona:** a local business near you that doesn't have a great site (a swim school, a coffee roaster, a yoga studio, a wedding photographer — anyone with bad web presence).
- **Reference:** find one excellent site in their niche (search "best swim school websites" or similar).

Then run the workflow above. Build the page. Iterate until it's better than the reference. Deploy to Vercel. You now have project #1.

If you have a real friend who runs a small business, offer to build them this site for free or trade. Real client > fictional one. Either way, you'll have a deliverable for your Upwork portfolio.

## Common traps

- **"My version looks too similar to the reference."** Push it harder. Different palette, different typeface, different photography vibe. The structure is shared; everything visible should be yours.
- **"Without JS, my landing page feels static."** It's fine. Most landing pages don't need JS. If you absolutely need a contact form, use a service like Formspree (single tag, no JS).
- **"Client wants WordPress."** Different workflow. We don't cover WordPress in this course because it's slower and more legacy. Refer the job out or use a Webflow / Framer / Vercel-deployed static site instead.
- **"The reference is huge and I built a 7000-line monstrosity."** Cut sections. Landing pages benefit from ruthless trim.

## Check yourself

1. Why is using a reference structure ethical, not lazy?
2. What's the MCP that captures the reference visually and structurally?
3. What's in the deliverable package besides the HTML file?

## Next lesson

→ [4.2 — Project 2: A scraper that emails a daily report](04-02-project-scraper-report.md)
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
# 4.3 — Project 3: A no-code integration replacement (Zapier killer for one workflow)

## Why this matters

Most small businesses have one or two janky Zapier workflows that cost them $30-$100/month and break or require manual re-authentication every few weeks. You can offer a "I'll replace this with a custom script that's reliable and free to run" service. It's an easy sell — the client saves $30-$100/month, you charge $300-$800 once. They love you, you get paid, and the recurring savings let you upsell more workflows.

## What you'll learn

- How to identify which integrations are easy to replace.
- A reusable architecture for two-SaaS workflows.
- A worked example: Typeform → Google Sheets + Slack notification.
- How to host these for free or near-free.
- How to price the service.

## The lesson

### What's easy to replace, what's not

The easy stuff: one-to-one mappings. "When X happens in SaaS A, do Y in SaaS B." No transformations, no branching logic. The source SaaS fires a webhook when something happens, your script catches it and calls the destination API. Both APIs are documented and use simple auth — API keys or basic OAuth. This is the sweet spot.

Skip anything with complex branching, OAuth token refresh gymnastics, or sources that don't fire webhooks AND don't have a queryable API (you'd be forced to scrape, and that's fragile). For your first 2-3 projects, stick to the simple bucket. You'll finish faster, the client will be happier, and you'll build a working pattern you can reuse.

### The architecture

Two flavors: webhook receiver (better) and polling (fine).

**Webhook receiver** is the clean one. The source SaaS fires a webhook to your script's URL when something happens. Your script processes the data and calls the destination API. Deploy this as a tiny serverless function on Vercel's free tier. It costs $0/month at low volume and reliability is very high because you're reacting in real time.

**Polling** is the fallback when the source doesn't fire webhooks. Your script runs on a schedule — every X minutes or hours — checks for new data, processes it, and forwards. Deploy this as a cron job (Vercel cron, GitHub Actions cron, or a $5 droplet if you need more control). Costs $0-$5/month. Reliability is high but responses are delayed by however often you poll.

Prefer webhooks when available. They're faster, cheaper, and simpler.

### Worked example: Typeform → Sheets + Slack

The scenario: a small business has a Typeform contact form. Every submission should:

1. Land in a row of a Google Sheet (their CRM).
2. Trigger a Slack message to a sales channel.

Currently they're using Zapier. It costs $40/month. They want it cheaper and more reliable.

**Build it.**

```
mkdir -p ~/claude-projects/clients/2026-05-typeform-relay
cd ~/claude-projects/clients/2026-05-typeform-relay
git init
claude
```

CLAUDE.md:

```markdown
# Typeform → Sheets + Slack relay

## What this is
When a Typeform survey is submitted, push the response to a Google Sheet and ping a Slack channel. Replaces a Zapier setup costing $40/month.

## Stack
- Vercel serverless function (Node.js).
- Typeform's webhook fires on submission.
- Google Sheets API (service account credentials).
- Slack incoming webhook URL.

## Conventions
- Single file: api/webhook.js
- All credentials in Vercel env vars, never in code or git.
- Log all events for debugging.
```

Tell Claude:

```
Read CLAUDE.md. Build api/webhook.js that:
1. Receives POST from Typeform (verify signature — look up Typeform's current signature header and algorithm in their docs at help.typeform.com; as of the last public docs they used a `Typeform-Signature` header with HMAC-SHA256, but verify the current format yourself with /verify before writing the verification code).
2. Extracts: name, email, message (Typeform has a specific JSON shape — fetch their current webhook payload format).
3. Appends a row to the Google Sheet (sheet ID + range from env).
4. Posts a Slack message via incoming webhook URL.
5. Returns 200 OK on success, logs failures clearly.

Use only Node built-ins where possible. If you need googleapis or @slack/webhook, add a package.json with minimum dependencies. ALWAYS use /verify (CoVe — Lesson 3.6) before finalizing — webhook signature verification is exactly the kind of detail where hallucination breaks production code silently.
```

Signature verification protects the client from forged webhooks — a subtly wrong implementation (wrong header name, wrong hash algorithm) accepts garbage and looks like it works in testing. Run `/verify` against Typeform's live docs before you ship.

Claude generates the function, verifies the Typeform docs (the payload shape is specific and easy to get wrong), and outputs working code.

**Deploy.**

```
vercel
```

You get a URL like `https://typeform-relay-xxx.vercel.app`.

**Wire it up:**

1. In Typeform, set the webhook URL to your Vercel function URL.
2. In Vercel, set the env vars: `TYPEFORM_SECRET`, `GOOGLE_SHEETS_ID`, `GOOGLE_SERVICE_ACCOUNT_JSON` (the contents of a service account key), `SLACK_WEBHOOK_URL`.

**Test.**

Submit the Typeform yourself. Check the sheet (new row?). Check Slack (new message?). Check Vercel logs (any errors?).

If everything works, you have a $40/month Zapier replacement for $0/month, more reliable, fully under the client's control. Now let's talk about what this is worth.

### Pricing this service

Typical Upwork posts for this kind of work pay **$200-$500** for a setup. You can do it in 2-4 hours including testing. Sell it as a package: "Replace your Zapier workflow with a hosted custom script. $400 one-time. I host on your Vercel account for free. 30-day bug-fix guarantee."

The client immediately sees ROI: $400 once vs. $40/month pays back in 10 months, then they keep saving. They tell their network. You get more work.

### A maintenance retainer

For a small fee ($25-$50/month per workflow), offer:

- Monthly health check.
- Bug fixes if anything breaks.
- Updates when APIs change.

Most clients will say yes. It's bigger margin than the setup fee (you do maybe 30 minutes of work per month).

### Other "two-SaaS" workflows worth productizing

Once you've done one, the second is 2x faster. Pattern-bank:

- Calendly bookings → CRM + email reminder sequence.
- Stripe payments → Slack notification + Sheet log + send invoice via Resend.
- Gmail filter → save attachment to Drive + log to Sheet.
- Form (Typeform/Tally/Jotform) → Notion database row.
- New WooCommerce order → Discord notification + Sheet log.

Build a portfolio of 5 of these and you have a productized service.

## The build step

Pick a real workflow you'd want for yourself. Some ideas:

- Form on your portfolio site → Slack DM to yourself.
- New Upwork message → push notification (using Pushover or ntfy).
- Weekly: your bank email arrives → extract balance → log to Sheet.

Build it. Deploy it. Use it for a week. When it survives the week without breaking, add it to your portfolio.

## Common traps

- **"The source SaaS doesn't have a webhook."** Polling is fine. Just be aware of rate limits and don't poll faster than necessary.
- **"OAuth feels complicated."** It is, slightly. Start with services that use API keys (Slack incoming webhooks, Resend, simple webhook receivers). Skip OAuth-heavy services (Salesforce, HubSpot) for your first few.
- **"Vercel logs are noisy."** Add a simple log filter. Or use a logging service like Logtail (free tier).
- **"The client doesn't have a Vercel account."** Walk them through creating one — it's free, takes 2 min. Or host it on your own account and they pay you a small hosting fee in the retainer.

## Check yourself

1. What's the difference between a webhook-based integration and a polling-based one?
2. Why is "replace this Zapier workflow" an easy sell to small businesses?
3. What's a reasonable price for a one-workflow replacement?

## Next lesson

→ [4.4 — Project 4: A Chrome extension that solves one annoying problem](04-04-project-chrome-extension.md)
# 4.4 — Project 4: A Chrome extension that solves one annoying problem

## Why this matters

Chrome extensions are surprisingly underrated as a service. People will pay $300-$1000 for a tiny custom extension that fixes a single annoyance in their daily workflow. They're fast to build (Claude does most of the work), they're visible (lives in the browser bar), and they make you look impressive to clients. By the end of this lesson, you have one in your portfolio.

## What you'll learn

- The minimum architecture of a Chrome extension (it's smaller than you think).
- How to scaffold one with Claude in 30 minutes.
- A real example: "Auto-fill my standard email signature on any web form."
- How to publish (or just side-load) for clients.
- The kind of jobs that ask for this.

## The lesson

### Chrome extension anatomy

A Chrome extension is just a folder with:

- **`manifest.json`** — declares what the extension is, what it can do, what permissions it needs. Must specify `"manifest_version": 3`.
- **Service worker** (replaces V2's background page) — declared as `"background": { "service_worker": "background.js" }` in the manifest. Runs only when an event triggers it; cannot keep persistent state.
- **`content.js`** (optional) — runs inside web pages.
- **`popup.html` + `popup.js`** (optional) — the little UI that appears when you click the extension icon.
- **`icons/`** — 16x16, 48x48, 128x128 PNG icons.

That's it. You can ship a useful extension with just 3-4 files totaling under 200 lines.

### Manifest V3 — what it requires (and what trips people up)

**Manifest V3 is the current standard** (verified at `developer.chrome.com` 2026-05-15). V2 is being phased out across all Chrome channels; new submissions to the Chrome Web Store must be V3. There are no V4 announcements yet.

The architectural shifts in V3 that bite beginners (and Claude, if you don't pin them in CLAUDE.md):

1. **Service workers replace background pages.** They run on-demand and shut down when idle. **Do not store state in module-level variables** — use `chrome.storage.local` or `chrome.storage.session` instead. State in variables vanishes when the service worker terminates.
2. **No remotely hosted code.** All JS must be bundled in the extension. You cannot `<script src="https://cdn..."></script>` external scripts. This breaks many "use this library from a CDN" patterns Claude might generate from training data.
3. **`webRequest` blocking is gone.** Use `declarativeNetRequest` instead if you want to block/redirect network requests.
4. **Promises instead of callbacks.** Most Chrome APIs are promise-based in V3; mixing V2-style callbacks will break.

**Pin these as project rules in CLAUDE.md** when you build an extension:

```
- Manifest V3 only. Set `"manifest_version": 3` explicitly.
- Background = service worker (not background page).
- No remote scripts; all JS bundled locally.
- Use chrome.storage.local for any state that must survive worker shutdown.
- Use declarativeNetRequest, not webRequest blocking.
- Use promise-based Chrome APIs, not callbacks.
```

This single block prevents 80% of the bugs Claude introduces in extension projects from training data biased toward V2.

### Project: "Auto-canned-response" extension

The scenario: you reply to Upwork messages a lot. Most start with one of three phrases ("Read your post twice…", "Saw your job…", etc.). You want a button that injects your chosen phrase into any text field.

(Same pattern works for customer support agents, recruiters, sales reps — anyone who types similar things repeatedly.)

### A complete working example to learn from

A minimal but real, working extension is at [`examples/chrome-extension-starter/`](../examples/chrome-extension-starter/). The exact "canned responses" extension described in this lesson. Load it in Chrome (`chrome://extensions` → Developer mode → Load unpacked → pick the folder) and you have a working extension to dissect.

It's the right shape: a `manifest.json` (validated MV3), a service-worker `background.js` (with comments explaining the MV3 lifecycle pitfalls), a `popup.html`/`popup.js` pair, an `options.html`/`options.js` pair, and a README explaining what each file does and where you'd extend it for paying clients.

Reading the example *before* asking Claude to scaffold your own is the fastest way to spot when Claude generates outdated V2 patterns. You know what good looks like; you'll notice when the output looks wrong.

### Step 1 — Scaffold it

```
mkdir -p ~/claude-projects/clients/2026-05-canned-responses
cd ~/claude-projects/clients/2026-05-canned-responses
git init
claude
```

CLAUDE.md:

```markdown
# Canned Responses extension

## What this is
A Chrome extension (Manifest V3) that adds a button to any focused text field. Clicking opens a small popup listing my saved phrases. Selecting one injects it into the text field at the cursor position.

## Features (v1)
- Phrases stored in chrome.storage.local.
- Options page (chrome-extension://[id]/options.html) to add/edit/delete phrases.
- Floating button appears when a text input gets focus.
- Keyboard shortcut Cmd+Shift+R (or Ctrl+Shift+R on Win) opens the picker.

## Stack
- Pure JS, no frameworks.
- Manifest V3.
- No external API calls — fully local.

## Avoid
- Manifest V2 (deprecated).
- Excessive permissions in manifest — only what's needed.
- Storing phrases in localStorage (use chrome.storage.local).
```

Tell Claude:

```
Read CLAUDE.md. Build the extension. Output all the necessary files. Use a minimal but clean visual design for the popup and options page. After generating, list the files and explain in 3 lines how I load and test it.
```

Claude generates `manifest.json`, `content.js`, `popup.html`, `popup.js`, `options.html`, `options.js`, plus icons (it'll suggest placeholder PNGs you can replace).

### Step 2 — Load it in Chrome

1. Open Chrome.
2. Go to `chrome://extensions/`.
3. Toggle "Developer mode" (top-right).
4. Click "Load unpacked."
5. Select your project folder.

The extension appears in your toolbar. Click it — popup opens. Add some phrases. Go to any text field on any site. Try injecting.

### Step 3 — Iterate

Things you'll want to fix in v2:

- "The popup is too small."
- "The keyboard shortcut conflicts with something."
- "I want a button to clear the field before inserting."

Use the Iterator pattern. 5-10 cycles and v2 is solid.

### Step 4 — Hand off to a client

Three options:

**A. Publish to the Chrome Web Store.** Requires a $5 one-time developer registration. Takes a day or two of review. Public. Discoverable. Good if you want the extension to also be a marketing tool.

**B. Private hosting via .crx file + private channel.** Generate a .crx, host it on the client's domain. Browser will need them to allow unpacked extensions, slightly annoying.

**C. Side-load.** Easiest. The client loads the unpacked folder just like you did in dev. Works for a single client; not great for distribution.

For Upwork gigs, B or C is usually right. Save publishing for productized SaaS later.

### Pricing

Common Upwork jobs for "build me a Chrome extension that does X":

- Simple (single feature, ~200 lines, no auth): $200-$500.
- Medium (multiple features, some API integration): $500-$1500.
- Complex (sync across devices, OAuth, paid SaaS backend): $1500+.

Build a few simple ones to start. Stay in the "1-3 hour" range until you have 3-5 reps.

### Where these gigs come from

Common Upwork search terms that surface this work:

- "chrome extension"
- "browser extension"
- "modify [SaaS X] interface"
- "auto fill"
- "scraper extension" (these often want an extension that pulls data from a page they're logged into — Playwright won't work because of auth)

Filter for these in your scout agent (Module 6).

## The build step

Build a Chrome extension that scratches your own itch. Some genuinely useful ideas:

- **Highlight repeated phrases** — useful for editors and copy reviewers.
- **One-click summarize this page** — call Claude API with the page text, popup with the summary. Use `claude-haiku-4-5` for the model — low latency and cost are critical when the user is staring at the popup.
- **Save selected text to a Notion page** — useful for researchers.
- **Inject a "convert to USD" badge next to any price on Amazon** — useful for global shoppers.

Pick one. Build it. Use it for a week. Add it to your portfolio.

## Common traps

- **"Manifest V3 won't let me do X."** Check whether you actually need that permission. V3 is stricter on purpose. Most "but I need V2" cases turn out to have a V3 path.
- **"The extension stops working when I close Chrome."** Background scripts in V3 are event-based, not persistent. Design around that.
- **"My icons look bad."** They probably are. Use 128px-base icons designed crisply. Or generate clean ones with an AI image tool and crop.
- **"It works locally but Chrome warns about it being unpacked."** Expected for non-published extensions. Mention this to the client up front.

## Check yourself

1. What's the minimum file set for a Chrome extension?
2. Why must you use Manifest V3?
3. What are three ways to hand a finished extension to a client?

## Next lesson

→ [4.5 — Project 5: A niche AI chatbot trained on a knowledge base](04-05-project-niche-chatbot.md)
# 4.5 — Project 5: A niche AI chatbot trained on a knowledge base

## Why this matters

"Build me an AI chatbot for my [business / website / docs]" is one of the hottest job categories on Upwork in 2026. Most freelancers approach it wrong — they try to fine-tune models or set up complex infrastructure. The simple, correct approach is **retrieval-augmented generation (RAG)**: stuff the client's content into a vector index, and have the chatbot retrieve the relevant chunks before answering. With Claude + a managed vector DB, this is a 1-day build for $500-$1500. The infrastructure is boring now, which means you can build fast and charge well.

## What you'll learn

RAG demystified, the 4-component architecture you'll use on every chatbot job, a worked example using a client's docs, how to ship it as an embeddable widget, and the pricing tiers that work.

## The lesson

### What RAG is in 60 seconds

Without RAG, you ask a chatbot "what's our refund policy?" and it makes something up.

With RAG, before answering, the chatbot:

1. Takes your question and converts it to a "vector" (a list of numbers representing meaning).
2. Searches a database of your content (also stored as vectors) for the most similar chunks.
3. Retrieves the top 3-5 chunks (usually a paragraph or two each).
4. Sends them to the LLM along with your question: "Given these passages from our docs, answer the user's question."
5. LLM produces an answer grounded in the actual content.

That's it. No fine-tuning. No model retraining. The whole thing runs on existing infrastructure.

### The 4 components

**1. Content source.** What you're indexing. Docs, FAQ, website pages, PDFs, transcripts. For a website, you scrape every page.

**2. Vector index.** A database that stores embeddings (the vector form of your content). Options:
- **Pinecone Starter (free)** — managed, simple, and as of 2026 the free tier includes 2 GB storage, up to 5 indexes, *plus* 5M embedding tokens/month and 500 rerank calls/month using their bundled inference models (`llama-text-embed-v2`, `multilingual-e5-large`, `sparse-english-v0` for embeddings; their rerank model). This means a small client project can run end-to-end on Pinecone alone with no separate embedding provider. Verified at `pinecone.io/pricing` 2026-05-15. Next tier ("Builder") is $20/mo flat.
- **Supabase pgvector** — Postgres with vector support, low cost. Better when the client already uses Postgres or you want vectors in a SQL database alongside structured data.
- **Local files** (for small corpora — under 10,000 chunks). LangChain or LlamaIndex with a JSON file. Zero cost, zero infrastructure, but no concurrent access.

**3. The retrieval + generation logic.** Code that takes a question, queries the index, sends to LLM, returns answer.

**4. The interface.** Where the client's users interact with it. Options:
- A standalone web page (you host).
- A widget you embed in the client's site (a small `<script>` tag).
- A Slack bot, Discord bot, Intercom integration, etc.

### Worked example: FAQ chatbot for a small SaaS

The client has 60 pages of help docs and an FAQ. Customers email support with questions that are already answered in the docs, because customers don't read docs. The client wants a chatbot on their site that answers from the docs first, escalating to email only when stumped. Classic support deflection play — you've seen this job posting a hundred times.

**Step 1 — Scrape the docs.**

```
mkdir -p ~/claude-projects/clients/2026-05-saas-chatbot
cd ~/claude-projects/clients/2026-05-saas-chatbot
git init
claude
```

```
Build scrape.py that:
1. Crawls https://docs.example.com/ — follow internal links, don't go off-domain.
2. For each page, extracts the visible text (skip nav, footer).
3. Splits each page into chunks of ~500 tokens, with 50-token overlap.
4. Saves chunks to chunks.jsonl, with fields: source_url, title, chunk_text.

Use requests + bs4. Be polite — 1 req/sec.
```

Run it. You should end up with `chunks.jsonl` containing a few hundred chunks.

**Step 2 — Build the index.**

The cleanest 2026 path is to let Pinecone embed for you (their Starter tier includes embedding inference, so you don't have to provision a separate embedding provider for small jobs):

```
Build index.py that:
1. Reads chunks.jsonl.
2. Uploads each chunk to a Pinecone index configured with their `llama-text-embed-v2` integrated embedding model. Pinecone embeds the text server-side when you call upsert with raw text — no need to run embeddings locally.
3. Skips chunks already indexed (idempotent via Pinecone's metadata).

Use the PINECONE_API_KEY from .env. Use the `pinecone` Python SDK.
```

If you outgrow Pinecone's free tier (rare for client projects under a few thousand chunks), Voyage AI is the recommended dedicated embedding provider that pairs well with Claude — but verify their current pricing yourself at the time of building.

Run it. The chunks are now searchable by meaning, not just keyword.

**Step 3 — Build the chat logic.**

```
Build chat.py that:
- Accepts a question.
- Generates an embedding for the question.
- Queries the index for the top 5 chunks.
- Sends them to Claude with this system prompt: "You are a helpful support agent for [client]. Use the provided context to answer. If the context doesn't cover it, say 'I don't know — please email support@example.com.' Quote the source URL of any specific claim."
- Returns Claude's reply.

Wrap as a FastAPI app with one endpoint POST /chat. Add CORS for the client's domain.
```

Test locally: `python chat.py`, then `curl -X POST http://localhost:8000/chat -d '{"question": "how do I cancel my subscription?"}'`.

**Step 4 — Build the widget.**

A simple chat bubble in the corner of the client's site. ~150 lines of HTML + JS.

```
Build widget.html — a self-contained chat widget. It's a floating bubble in the bottom-right of the page. Click to open a chat panel. Sends questions to the chat API. Displays answers with markdown rendering. Mobile-friendly. The client embeds it with a single <script> tag.
```

Claude generates the widget. You host both the API (Vercel/Fly) and the widget script (CDN or Vercel static).

**Step 5 — Deploy and embed.**

```
vercel
```

Get a URL. Client adds `<script src="https://your-deploy.vercel.app/widget.js"></script>` to their site. Done.

### Pricing this service

Three tiers worth offering:

- **Basic** ($500-$800): scrape one site, simple FAQ chatbot, widget embed. No CMS sync, no auth.
- **Mid** ($1500-$3000): includes scheduled re-indexing (so the bot stays current), basic analytics, customization of look/voice.
- **Premium** ($5000+): integrated with the client's CRM/Intercom, escalation to human agent, multi-language, custom UI.

Start with Basic. Once you can build it in a day, raise the price. The work doesn't change — your speed does.

### Common variations

- **Document Q&A bot** (employee-facing): same architecture, gated by SSO.
- **Lead-qualifying chatbot** (marketing site): scripted flow + RAG for spec questions.
- **Voice chatbot** (call centers): wrap the above with Twilio or a voice provider.
- **Multi-source chatbot** (Notion + GDrive + website): just index multiple sources.

### Maintenance

Index drift is the big one — content changes, the bot serves stale answers. Solve with:

- Scheduled re-scraping (cron — Lesson 4.2's pattern).
- Versioned indexes (if v2 breaks, roll back to v1).

Charge a monthly retainer ($50-$200) for ongoing index maintenance.

## The build step

Build a smaller version of this for yourself. Pick a knowledge base you have access to:

- The Claude Code docs (`https://docs.claude.com/en/docs/claude-code/`).
- A long PDF you'd like to query (a textbook, a contract, a transcript).
- A blog you read regularly (scrape the archive).

Build the 4 components. Skip the widget if you want — query it from the command line. Use a local FAISS index instead of Pinecone if you want zero-config.

When it works, write it up as a portfolio project. Even better: deploy a small one for free and let people try it.

## Common traps

- **"My chatbot makes things up."** RAG isn't a perfect hallucination shield. Tighten the system prompt: "Only answer using the provided context. If unsure, say so." Lower the LLM temperature. Increase the number of chunks retrieved.
- **"It retrieves the wrong chunks."** Your chunks might be too big or too small. Try 300-500 tokens with 50-token overlap. Or rerank retrieved chunks (Voyage and Cohere offer rerankers).
- **"The widget isn't styled like the client's site."** Pass theme variables. Or let the client customize CSS. An hour on widget styling is the difference between "looks pro" and "looks like you dropped an iframe on their site and called it done."
- **"Token costs are high."** Cache embeddings (don't re-embed unchanged content). Use `claude-haiku-4-5` for the response, not `claude-sonnet-4-6` — fast and cheap for short answers. Only escalate to Sonnet for complex multi-step questions.

## Check yourself

1. What does RAG stand for, in plain words?
2. What are the 4 components of a RAG chatbot system?
3. Why is RAG cheaper than fine-tuning a model?

## Next lesson

→ [4.6 — Packaging each project: README, demo video, before/after, price tag](04-06-packaging-projects.md)
# 4.6 — Packaging each project: README, demo video, before/after, price tag

## Why this matters

A built project isn't a portfolio project until it's *packaged* for someone else to evaluate. The five projects you built in this module are raw materials. This lesson turns each one into a presentable portfolio piece that closes Upwork clients. Same projects, 10x more leverage.

## What you'll learn

- The 5 elements of a great portfolio project page.
- A reusable README template.
- How to make a 60-90 second demo video without spending money.
- How to "package" a project even when it was built for fun.
- The portfolio site layout for someone with 5 projects.

## The lesson

### The 5 elements

Every portfolio project should have these, on a single page (or in a single PDF):

1. **The hook.** One sentence that names the value, not the tech. "Save a real estate agency 5 hours/week of competitor scanning" beats "Python scraper using BeautifulSoup."
2. **The before/after.** What was the problem? What does the solution do?
3. **A demo.** Video > GIF > screenshots > text. 60-90 seconds. Show the thing working.
4. **What I built.** A few sentences of *how* it works, in plain English. Tech stack at the bottom, not the top.
5. **A clear ask.** "Want one like this? Hire me on Upwork → [link]." Don't make people guess what to do next.

These five elements turn a GitHub repo into a sales page. The projects you built in Module 4 are already done — this lesson is about framing them so clients understand what they're looking at.

### Real example of all 5 elements together

Before the template, here's what a single project page looks like when all 5 elements are present. This is the chrome-extension-starter example (from `examples/chrome-extension-starter/`) reframed as a portfolio piece:

---

> # Canned Responses — Chrome Extension
>
> > Save 30+ minutes a day for support reps who type the same phrases all day.
>
> ## The problem
> Support reps, recruiters, and salespeople type the same opening phrases dozens of times per day. Existing solutions are either over-engineered SaaS (Magical, Briskine — $10/mo and a learning curve) or per-app shortcuts (Mac Text Replacement, doesn't work in browser-based tools). I wanted something free, browser-native, and 90-second to learn.
>
> ## What this does
> - Toolbar button in Chrome opens a popup with your saved phrases.
> - Click a phrase → it's inserted at your cursor in any text field.
> - Keyboard shortcut `Cmd+Shift+R` opens the picker without taking your hands off the keyboard.
> - Options page to add/edit/delete phrases.
> - Phrases persist locally — survive Chrome restarts.
>
> ## Demo
> [60-second Loom showing me using it in Gmail, Upwork, and Notion]
>
> ## How it works
> Manifest V3 extension. Service worker seeds default phrases on install. Popup queries `chrome.storage.local`, builds the list, and on click uses `chrome.scripting.executeScript` to inject text into the active tab's focused element. Options page is a separate HTML page that edits the same storage. About 250 lines total across 6 files.
>
> ## Tech stack
> - Manifest V3, vanilla JS (no frameworks, no build).
> - `chrome.storage.local` for persistence.
> - `chrome.scripting` API for cross-page text injection.
>
> ## What it took
> - Time: 2.5 hours from blank folder to working extension.
> - Lines of code: ~250 (across 6 files).
>
> ## See it live
> [GitHub: source](https://github.com/yourname/canned-responses) — load unpacked in Chrome.
>
> ## Want one?
> [Hire me on Upwork](your-upwork-url) — similar single-feature extensions are $300-$500 and ship in 2-3 days.

---

Every section earns its place: the hook is concrete, the problem is named in the client's vocabulary, the demo shows it working, the "how it works" gives a technical-curious client confidence without burying anyone, and the "want one" makes the next step obvious.

### The reusable README

Each project folder should have a `README.md` like this:

```markdown
# [Project name]

> [One-sentence hook — what value this delivers, who for]

## The problem
[2-3 sentences. What was broken or annoying before this existed.]

## What this does
[3-5 bullets. Plain English. What the user experiences.]

## Demo
[Embedded Loom video or GIF]

## How it works (briefly)
[3-5 sentences. What the architecture is. Mention key pieces of the stack: "Vercel function listens for Typeform webhooks, parses the payload, writes to Google Sheets via service account, pings Slack via incoming webhook."]

## Tech stack
- [List, with versions if relevant]

## What it took
- Time: [X hours]
- Lines of code: [Y]

## See it live
[Link to live URL if applicable]

## Want one?
[Hire me on Upwork](your-upwork-url) — typical similar projects are $X-$Y and ship in Z days.
```

This format works for landing pages, scrapers, integrations, extensions, chatbots — every project in Module 4.

### Making the 60-90 second demo video

Tool: **Loom** (free tier is fine). Or **CleanShot X** if you're on Mac. Or just QuickTime screen recording + your phone's voice memos app for voiceover if you want to avoid talking live.

Structure:

- **0:00-0:10** — "Hi, I'm [name]. This is [project], built for [audience]."
- **0:10-0:20** — Show the problem. "Before this, you'd have to manually [X]."
- **0:20-1:00** — Demo the solution. Click through the live thing. Talk through what's happening.
- **1:00-1:20** — Mention the tech stack briefly. "Vercel function, Sheets API, Slack webhook. About 60 lines of code."
- **1:20-1:30** — Call to action. "If this would help your business, I'm on Upwork — link in description."

Keep it tight. No long intros. No dead air. Re-record if it sucks — the third take is always better than the first. Five takes is normal for people who do this professionally.

### Packaging "personal" projects

If you built it for yourself (no real client), don't pretend otherwise — but reframe it as a case study:

> *Built this for myself to monitor when my favorite Hacker News stories climb the front page. Same pattern works for any RSS-style monitoring — competitor blogs, marketplace listings, search results. The architecture below is what I'd reuse for a paid version.*

Honest, useful, sells the *capability* even though the original use case was personal. Clients don't care if you had a paying customer yet — they care if you can solve their version of the problem.

### Where to host the portfolio

You're not choosing one platform — you're using all three, because clients look in different places depending on how they found you.

Three layers:

1. **Your own site** (the one from Lesson 2.8). One section per project, each linking to a project page. Best for clients who want to "see your work" off-Upwork.

2. **GitHub repos.** Each project has its own repo with the README. Great signal to technical clients. Pin your top 5 on your GitHub profile.

3. **Upwork portfolio section.** Upwork has a section for portfolio items. Upload screenshots + links + descriptions. Lower visibility than the above but it's where clients first browse.

Do all three. They reinforce each other.

### A sample portfolio site layout

For someone with 5 projects:

```
[name].com
├── /                 → Landing page (Lesson 2.8). Lists 5 projects in a grid.
├── /work/landing     → Landing page case study
├── /work/scraper     → Scraper case study
├── /work/relay       → Integration case study
├── /work/extension   → Chrome extension case study
├── /work/chatbot     → Chatbot case study
└── /hire             → Hire me page → routes to Upwork + email
```

Each /work/* page follows the README template.

You don't need separate routes initially. A single long page with all 5 projects in sections works too. Improve the layout once you've shipped a few real client projects.

### The "price tag" exercise

For each of your 5 projects, write down what you'd charge to rebuild it for a client, what range similar projects are getting on Upwork, and what you'd ship for less if a client pushed back on price.

This calibrates you. By Module 5, you should be able to quote any of these projects within 30 seconds of a client mentioning them.

## The build step

Take all 5 projects from Module 4. For each one:

1. Write the README using the template above.
2. Record a 60-90s demo video (Loom is fine; CleanShot if you have it).
3. Pick a price range.
4. Add a project card to your portfolio site.

Total time: 60-90 minutes per project = ~6-8 hours total. This is the day where you turn 5 builds into a real portfolio.

When done, your portfolio site has 5 cards, each linking to a real demo, with a clear "hire me" path. You're now ready for Module 5 (Upwork mechanics) — you have actual work to point to.

## Common traps

- **"My demo video has umms and stumbles."** Re-record. 5 takes is normal. Or write a 1-page script before pressing record. You'll get faster at this — most people who do Loom demos regularly can nail it in 2 takes after the first month.
- **"I don't want to share my Loom face."** You don't have to. Screen-only with voiceover is fine. Many freelancers prefer it.
- **"My projects are tiny — they don't deserve a case study."** Tiny is fine. The point is to show you can build cleanly and explain clearly. A 60-line scraper presented well outclasses a 6,000-line app presented badly.
- **"I don't have a project worth showing."** Then your build steps in Module 4 weren't real builds. Go back. The portfolio depends on them being real.

## Check yourself

1. What are the 5 elements of a portfolio project?
2. What's the structure of a 60-90 second demo video?
3. Where (across 3 platforms) should your portfolio live?

## Next lesson

→ Module 5 begins: [5.1 — Upwork mental model: it's a search engine, not a job board](05-01-upwork-mental-model.md)
