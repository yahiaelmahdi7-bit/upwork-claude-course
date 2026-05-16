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
