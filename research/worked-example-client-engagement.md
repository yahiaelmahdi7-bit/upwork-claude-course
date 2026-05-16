# Worked example — one complete client engagement, end to end

This file is a single continuous narrative of one Upwork job worked through the entire course's pipeline. It is fictional but plausible — based on the patterns documented in Modules 5–7. Read it once before your first real contract; refer back to it when stuck.

The point is to make the abstract concrete. Each course lesson teaches a step in isolation. This file shows them connected, with the actual prompts, messages, and decisions a freelancer would make.

---

## The setup

**Date:** Tuesday, May 19, 2026.

**Freelancer:** A two-month-old Upwork freelancer named Sam. Sam is on Claude Max 5x, has the scout agent running daily on Vercel cron, has 3 reviews (all 5-star), and is in the "Custom integration & automation" niche. Sam's portfolio site lists three productized services. Sam's `/proposal` skill is dialed in after iterating on six real proposals.

**Sam's morning:** 7:00am Dubai time (UTC+4). Coffee. Opens email.

---

## 7:02am — Scout digest lands

Email subject: `[Scout] 2026-05-19 — 2 top, 5 total`

Scrolling the digest:

### Top match: `[64/80]` — "Need a Shopify → Klaviyo automation that replaces our Zapier setup"

**Reason** (from scout-score): *Sits in declared niche; mentions Zapier replacement; clear scope; budget stated.*

**Draft proposal** (from `/proposal` skill):

> Saw your post — Zapier on Shopify/Klaviyo gets fragile once you hit ~50 events/hr, so this kind of migration is a good move. I've built two of these. Quick plan: scope on a 15-min call → I write a hosted Node webhook on Vercel (free tier handles the volume you described) → 24h test against staging → cut over. Three days, $600 fixed. Half upfront in Upwork escrow, half on delivery. One question: are you using Klaviyo's standard product feed or did your previous freelancer set up custom event tracking I need to preserve?

### Top match: `[59/80]` — "Build a Chrome extension that adds price-tracking to Amazon product pages"

(Second match. Sam glances, but decides to focus on the first since it scores higher and Sam has done two similar Zapier replacements before.)

### Borderline (no draft generated)

- `[48/80]` "AI chatbot for our customer support" — vague scope, no budget.
- `[44/80]` "Build me an MVP" — too broad, scope creep risk.
- `[42/80]` "Quick Python script" — under Sam's $100 minimum floor.

---

## 7:05am — Sam triages

**Decision on top match #1 (Shopify/Klaviyo):**

Sam clicks the Upwork link. The job page shows:

- Client: "Bloom Skincare" — verified payment, 4 hires, 5.0 average rating.
- Posted: 22 hours ago.
- 6 proposals so far (low — good).
- Budget: $500–$700 fixed.
- Description mentions: their Zapier setup "broke twice in the last month" + ghosted by a previous freelancer who took a deposit.

Green flags: verified payment, history, specific scope, budget realistic, client is sophisticated (mentions specific event-volume issues).

Sam decides to apply.

---

## 7:08am — Refining the proposal

In Claude Code, Sam runs:

```
/refine-proposal

Original job description:
[pastes the Upwork post]

Scout's draft:
[pastes the scout-generated proposal above]

Personal touches: I just wrapped a similar Shopify/Klaviyo migration last week for a different cosmetics client (Lumière). Available to start today. The client mentioned being ghosted before — emphasize daily updates and split payment.
```

Claude returns:

> Saw your post. Zapier on Shopify/Klaviyo gets fragile once you hit even modest volume, and your "broke twice this month" is the textbook symptom. I shipped almost exactly this migration last week for another cosmetics brand (different vertical, same shape).
>
> Plan: 15-min scope call → I write a hosted Node webhook on Vercel (free tier, no ongoing cost to you) → 24h test against a staging Klaviyo list → cut over. Three working days from kickoff. $600 fixed, paid 50/50: half on contract acceptance via Upwork escrow, half on delivery. Daily one-line update from me regardless of progress.
>
> One question that changes the approach: are you currently using Klaviyo's standard product-feed integration, or did your previous freelancer set up custom event tracking we need to preserve through the migration?

Sam reads it, nods, copies it into the Upwork proposal box. Quotes $600 fixed. Submits with one Connect (no boost — the job already has only 6 proposals).

Time spent so far on this job: **8 minutes.**

---

## 9:30am — Client responds

> "Hey Sam — this is the most coherent reply I've gotten. Yes, we're on the standard product feed for the front-of-funnel emails, but the previous person was building a custom event for cart-abandon-after-discount-code. That's the one that broke. Want to do a quick call today? I'm free at 1pm Dubai time."

Sam confirms the call.

---

## 1:00pm — Scoping call

**Sam's pre-call message** (sent at 12:30pm with the call link):

> Looking forward to 1pm. To make it productive, here are the questions I'll ask. You don't need to prep — we can talk through them:
>
> 1. What's the goal — is this just "Klaviyo doesn't break" or also "we want more abandoned-cart revenue"?
> 2. What's the current architecture exactly? (Shopify → Zapier → Klaviyo direct? Anything in between?)
> 3. Which Klaviyo lists should the migrated events feed?
> 4. What's the custom event you mentioned — the cart-abandon-after-discount-code one. How is it currently defined?
> 5. Who decides "this is working"? Just you, or do I need to demo to a team?
> 6. Deadline. Hard or soft?
> 7. What does "done" mean concretely — what would make this a 5-star experience?

On the call (28 minutes):

- Goal: not breaking + reducing the manual list-cleanup work currently taking 2 hours/week. Stretch goal: cart-abandon revenue lift from cleaner event firing.
- Architecture: Shopify webhooks → Zapier → Klaviyo. Custom event is a Zapier "code step" with about 40 lines of JS Sam can rewrite cleanly.
- Lists: 3 lists (welcome, abandoned-cart, post-purchase).
- Custom event: the cart-abandon-after-discount-code event is defined by checking if cart contains an active discount code at the moment of abandonment.
- Decider: just the founder (Bloom's CEO).
- Deadline: by next Friday (10 days) — they have a campaign launching.
- "Done": (a) all three lists receiving events for at least 24 hours with no missed firings, (b) custom event firing correctly tested against 5 sample scenarios, (c) Sam provides a Loom walkthrough.

Time spent so far: **~40 minutes.**

---

## 1:45pm — Post-call summary

Sam pastes the call notes into Claude:

```
/sow

Convert these scoping-call notes into a tight SOW per my standard template.

Notes:
[pastes notes]

Pricing decision: $600 fixed, 50/50 milestones via Upwork. 1 round of revisions included.
```

Claude generates the SOW. Sam reviews — adjusts one bullet for clarity — sends to the client on Upwork:

> Confirmed scope below. If this matches, I'll send the contract via Upwork and start tomorrow morning.
>
> # Statement of Work: Shopify → Klaviyo migration
>
> **What this is:** Replace Bloom Skincare's Shopify→Zapier→Klaviyo workflow with a hosted Node webhook on Vercel. Preserves the existing 3 Klaviyo lists and the custom cart-abandon-after-discount-code event.
>
> **Deliverables:**
> 1. Vercel-hosted webhook receiving Shopify events.
> 2. Direct Klaviyo API integration (no Zapier).
> 3. Custom event re-implemented and verified across 5 test cases.
> 4. README documenting how to update the webhook and rotate credentials.
> 5. Loom walkthrough (~90s) on delivery.
>
> **Out of scope:** redesign of Klaviyo templates; new email flows; copy changes.
>
> **Timeline:**
> - Day 0 (tomorrow): contract signed, kickoff.
> - Day 2: first preview — webhook live in staging, events firing.
> - Day 3: revision round (if needed).
> - Day 4 (by Friday): final delivery, Loom, README.
>
> **Acceptance criteria:**
> - All 3 Klaviyo lists receiving events for ≥ 24 hours with no missed firings.
> - Custom cart-abandon-after-discount-code event verified across 5 test scenarios.
> - Loom walkthrough delivered.
>
> **Pricing:** $600 fixed via Upwork. 50% on contract acceptance, 50% on delivery.
>
> **Change requests:** scope changes after SOW signing require a written addendum and adjusted pricing. 1 round of revisions included.
>
> Reply "looks good" and I'll send the contract.

Client replies "looks good" at 2:10pm. Contract goes out. Funded by 3pm.

---

## Wednesday — Day 1, the build

Sam opens a fresh terminal.

```
mkdir -p ~/claude-projects/clients/2026-05-bloom-klaviyo
cd ~/claude-projects/clients/2026-05-bloom-klaviyo
git init
```

Drops the SOW into `CLAUDE.md` with the tech stack and conventions section added. Starts Claude Code.

**Phase 1 — Brief (10 min):** Sam pastes the SOW conversation, the architecture notes, and the custom event's Zapier JS into Claude. Confirms Claude understood. Commits.

**Phase 2 — Generate (45 min):** Switches to Accept Edits mode (`Shift+Tab`). Asks Claude:

```
Read CLAUDE.md and the notes file. Build:
1. api/shopify-webhook.js — receives Shopify webhooks, validates HMAC signature with SHOPIFY_WEBHOOK_SECRET, parses event.
2. lib/klaviyo.js — wraps Klaviyo's Track API with retry on rate limits.
3. lib/custom-event.js — implements the cart-abandon-after-discount-code logic from the Zapier JS I pasted, refactored cleanly.
4. vercel.json with the webhook route.
5. .env.example listing required env vars.

Use /verify (CoVe) before finalizing the Shopify HMAC signature code — that's the kind of detail that silently fails. Same for the Klaviyo Track API event shape — pull from their current docs.

Output the files, don't run anything yet.
```

Claude generates. CoVe catches that the Shopify HMAC verification needs to compare against `X-Shopify-Hmac-Sha256` header (Sam confirms via the live Shopify docs Claude reads). The Klaviyo Track API needed a specific `properties` shape that Claude pulled from Klaviyo's current docs.

Sam commits.

**Phase 3 — Iterate (60 min):**

- "Add explicit logging for every event received, including the validation outcome."
- "Add a `/health` endpoint that returns 200 OK so I can confirm the deployment is up."
- "The custom-event logic should fail loudly if a required field is missing — don't silently skip."
- "Add unit-style tests for the custom-event logic in tests/. Five scenarios, matching the SOW."

Each iteration: 30-60 seconds of generation, 30 seconds of review, commit. Total: ~10 commits.

**Phase 4 — Polish + deploy (30 min):**

```
/qa
```

The QA skill produces a checklist. Sam fixes two small issues: a typo in a log message, and the README missing the "rotate credentials" step.

Deploy:

```
vercel --prod
```

Vercel gives a URL. Sam sets the 5 env vars in Vercel's dashboard. Hits `/health` — 200. Sets up the Shopify webhook to point at the Vercel URL (in Shopify admin, "Notifications" section). Fires a test order. Watches Vercel logs — event received, validated, custom event computed, sent to Klaviyo. Sam checks the Klaviyo dashboard — event landed.

**Total day 1: ~2.5 hours.**

Sam messages the client:

> Day 1 update: webhook is live in production, three test events fired successfully end to end. Tomorrow I'll let it run against your live traffic for 24h and tune anything that surfaces. You shouldn't see any change in user experience — the events should just keep flowing.

---

## Thursday — Day 2, soak test

Sam lets it run overnight. At 9am Thursday, checks the logs:

- 437 webhook events received over 24h.
- 0 signature-validation failures.
- 4 Klaviyo API rate-limit retries (handled by the retry logic, no losses).
- All 3 lists receiving events correctly.
- Custom event firing on 12 cart-abandon-after-discount-code instances. Sam manually verifies 3 of them against the Klaviyo event log — match.

Sam shoots the client a one-liner:

> 24h soak test clean — 437 events, 0 misses, 12 custom events all firing correctly. Disabling the old Zapier flow today (so we don't double-fire). I'll do final polish + Loom for Friday delivery.

Client replies: "perfect, do it."

Sam disables the Zapier flow at noon. Re-checks at 5pm — still clean.

**Total day 2: ~30 min of monitoring + 5 minutes of comms.**

---

## Friday — Day 3, delivery

Sam pastes the project folder into the Loom-script skill:

```
/loom-script

Project: Bloom Skincare Shopify→Klaviyo migration.
Client context: founder Lina, non-technical, was ghosted by previous freelancer, just wants reliability + minor revenue lift.
Walkthrough should: show the new webhook running, explain the custom event in 30 seconds, point out where credentials live for rotation, end with "here's how to reach me if anything ever breaks."
```

Claude generates the script. Sam reads it, edits one line, records on Loom. Two takes — second is clean. 90 seconds.

Delivery message to the client:

> Delivery is in! Recap of what's done:
>
> ✅ Hosted webhook live at `bloom-klaviyo.vercel.app`
> ✅ All 3 Klaviyo lists receiving events for 48+ hours
> ✅ Custom cart-abandon-after-discount-code event verified across 5 test cases
> ✅ Old Zapier flow disabled
> ✅ README in the repo (link in shared folder) — covers how to rotate credentials, where to find logs, what to do if events stop
>
> 90-second walkthrough: [Loom URL]
>
> If everything checks out, just release the final milestone on Upwork. And if it was a good experience, a quick review on the contract page would mean a lot — and if it wasn't a 5-star experience, tell me what would have made it one.
>
> Last thing — happy to keep an eye on the webhook with a small monthly retainer if useful. $50/mo gets you: monthly health check, fixes for anything that breaks, plus up to 30 min of small changes a month. No pressure. Let me know either way. Thanks for the project, Lina.

---

## Friday evening — Client closes contract

Lina releases the milestone at 6:34pm. Leaves a 5-star review:

> Sam delivered exactly what was promised, on time, with a clarity I didn't get from the last freelancer I worked with. The Loom walkthrough was a nice touch — I'm not technical and I now understand how the integration works. Will work with again.

Sam now has 4 reviews.

At 7pm Lina messages: "Yes please on the retainer. Send the proposal."

Sam sends a $50/mo retainer contract on Upwork. Lina accepts.

---

## The numbers

- **Time spent total:** ~5 hours across 3 days (mostly day 1).
- **Revenue:** $600 (gross) - $60 (Upwork's 10% freelancer fee) = $540 net.
- **Effective rate:** ~$108/hour.
- **Plus:** $50/mo retainer ($45/mo net) for monthly health checks. Expected effort: 30 min/month. Effective rate on retainer: ~$90/hr.
- **Plus:** one more 5-star review. Visibility on Upwork compounds.
- **Plus:** referral potential — Sam asked, Lina said she'd think about who else might need this.

---

## What this example illustrates

Things this engagement deliberately did *not* do (because they don't work in reality):

- No 20-message back-and-forth before quoting. Sam quoted on the proposal because the post was specific enough.
- No undercharging "to be safe." $600 was the fair number for the scope and got accepted.
- No skipping the SOW. The written summary in the chat is what would have protected Sam if Lina had tried to add scope later.
- No skipping the Loom. The Loom turned "thanks, looks good" into "will work with again" and "send the retainer proposal." It's the single highest-ROI 90 seconds in the entire engagement.
- No skipping the review ask. Most reviews come from asks, not unprompted.

Things the *scout* did that made the day work:

- Surfaced the right job at the right time (before competing freelancers).
- Pre-drafted a proposal that was 80% there.
- Filtered out 5 jobs Sam would otherwise have wasted Connects on.

Things *Claude Code* did:

- Built the webhook with verified signature handling (CoVe caught a hallucination).
- Iterated quickly on small fixes.
- Generated the QA checklist and the Loom script.

Things *Sam* did that AI didn't:

- Judged the client's sophistication on the call.
- Made the SOW match Lina's actual concerns (the "ghosted by previous freelancer" framing).
- Negotiated the retainer pitch into the delivery message at the right moment.
- Wrote in their own voice in real-time messaging.

This is what the EPOCH framework (Module 5.3) means in practice — the human handles judgment, presence, and trust; Claude handles execution. Together, you get a delivery that an old-school freelancer charging the same $600 would have spent 12-15 hours on. Sam spent 5. Margin captured.

That's the whole game.
