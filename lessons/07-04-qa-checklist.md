# 7.4 — QA before delivery: the 10-minute checklist

## Why this matters

A 10-minute QA pass before delivery prevents most of the "this is broken" emails that destroy reviews. Most freelancers skip this step. Doing it consistently is what separates 4-star and 5-star averages.

## What you'll learn

- The universal 10-minute pre-delivery checklist.
- Specific add-ons for each project type (landing pages, scrapers, extensions, chatbots).
- How to automate parts of the checklist with Claude + Playwright.
- The "fresh-eyes test" — and why it matters.

## The lesson

### The universal 10-minute checklist

Regardless of what you built:

1. **Does it run from scratch?** Clean folder, follow the README, does it work?
2. **Does it match the SOW?** Open the SOW. Tick off each deliverable.
3. **Spelling and grammar.** Run through any copy.
4. **Console errors.** Open browser DevTools. Any red?
5. **Mobile viewport.** Does it work at 375px wide?
6. **Edge cases.** Empty inputs. Long names. Special characters. Slow connections.
7. **Secrets check.** No API keys in code or repo. `.env` in `.gitignore`.
8. **Personal info check.** No "test@yae.com" or your personal data left in.
9. **README is accurate.** Does it describe what you actually built?
10. **One thing you'd add if you had more time** — note it for the delivery message ("future improvement").

You don't need to be obsessive. Speed through. 10 minutes max.

### Automating with Claude

Make a `/qa` skill. Create `~/.claude/skills/qa.md`:

```markdown
---
name: qa
description: Run the pre-delivery QA checklist against the current project. Outputs a structured report.
---

# QA

Run a 10-minute pre-delivery QA pass. Open relevant files, use Playwright when available, and produce a report covering:

1. Project runs from scratch (yes/no/uncertain — describe the test).
2. Match against SOW (read CLAUDE.md or SOW.md if present; tick each deliverable).
3. Spelling/grammar — list any issues found in user-visible text.
4. Console errors when running locally — paste any errors.
5. Mobile viewport (375px wide) — describe visual issues.
6. Edge cases tested — list which ones and the results.
7. Secrets check — confirm no keys or `.env` content leaks.
8. Personal info check — confirm no leftover test data.
9. README accurate — does it match the actual project? Note discrepancies.
10. One future-improvement note — what would I do with another hour?

Output as a Markdown report with checkboxes. Be honest. Don't say "all good" if you didn't actually check.
```

Run before delivery:

```
/qa
```

Claude produces a checklist. You read it. Fix the failures.

### Specific add-ons by project type

**Landing pages:**

- Lighthouse score: open Chrome DevTools → Lighthouse → Run. Aim for 90+.
- Image weights: any image over 500KB?
- Contact form actually delivers (not just clicks).
- All CTAs go somewhere (no `href="#"`).
- Open Graph tags for social sharing.

**Scrapers / scheduled scripts:**

- Runs end-to-end on actual production input.
- Handles empty input.
- Handles malformed input.
- Logs go somewhere readable.
- Doesn't crash on first error — retries appropriately.
- Cron entry actually fires (run it manually once).

**Chrome extensions:**

- Works in a fresh browser profile.
- Permissions in manifest are minimal.
- No console errors on background or content scripts.
- Icons load (16x16, 48x48, 128x128).
- Works on the 3-5 sites the client cares about most.

**AI chatbots / RAG:**

- Asks 5 representative questions from the client's intended use case.
- Says "I don't know" when the answer isn't in the index.
- Doesn't hallucinate.
- Cites sources (if that's part of scope).
- Embed widget loads on the client's actual site (test the staging build).

**Integrations / webhooks:**

- End-to-end test with real payloads.
- Failure modes: what happens if the destination is down?
- Logging visible to client (or you).
- Test the "100 fast events in a row" scenario.

### A worked QA report (what `/qa` actually produces)

Here's what running `/qa` against a real client project (Sam's Bloom Skincare migration from the worked example) outputs. Read it once so you know what to expect — and what a "passing" report looks like vs. one that flags real issues.

```
## QA Report — Bloom Klaviyo Migration
### Generated: 2026-05-22, end of Day 3

1. **Project runs from scratch**
   ✅ Cloned fresh from GitHub, `npm install`, `vercel dev` — webhook responds 200 on /health.
   Test: sent a sample Shopify order via curl with valid HMAC signature → received in Klaviyo test list within 2 seconds.

2. **Match against SOW**
   ✅ Deliverable 1: Vercel-hosted webhook — live at https://bloom-klaviyo.vercel.app
   ✅ Deliverable 2: Direct Klaviyo Track API — no Zapier in path.
   ✅ Deliverable 3: Custom event re-implementation — verified 5/5 scenarios in tests/custom-event.test.js.
   ⚠️ Deliverable 4: README.md exists but is missing the "rotating Shopify webhook secret" steps. ACTIONABLE.
   ⚠️ Deliverable 5: Loom not yet recorded. Scheduled for tomorrow.

3. **Spelling/grammar**
   ✅ No user-facing text in this project (it's a webhook); only log strings and one error response, both clean.

4. **Console errors when running locally**
   ✅ `vercel dev` logs show 0 errors across 20 test events.
   ⚠️ One warning: "Klaviyo rate limit approaching" fired once during burst testing. Expected behavior, retry logic handles it — but log message could be clearer. NICE-TO-HAVE.

5. **Mobile viewport (375px)**
   ✅ N/A — this project has no UI.

6. **Edge cases tested**
   ✅ Empty cart payload: returns 400 with clear error message.
   ✅ Malformed JSON: returns 400, logs the bad payload for debugging.
   ✅ Klaviyo API 429 (rate limit): retries with backoff, completes within 3 attempts.
   ✅ Klaviyo API 500: retries 3x, then logs failure and returns 500 to Shopify (Shopify will retry).
   ⚠️ Klaviyo API key invalid: currently retries 3 times before failing. Should fail immediately on 401. ACTIONABLE.

7. **Secrets check**
   ✅ `grep -ri "klav-" .` → no matches outside .env (which is .gitignored).
   ✅ `grep -ri "shopify_" .` → no matches outside .env.
   ✅ No Vercel env vars leaked into source files.

8. **Personal info check**
   ✅ No test emails or names of the freelancer left in code.
   ⚠️ README example uses "test@example.com" — could be customized to client domain. COSMETIC.

9. **README accurate**
   ⚠️ See item 2 — missing credential rotation section. Also: README says "supports 3 Klaviyo lists" but technically the code supports any number; only the documented 3 are configured. Should clarify. ACTIONABLE.

10. **Future-improvement note**
    With another hour: would add a Slack notification on webhook failures, plus a basic dashboard endpoint showing event count over the last 24h.

### Summary
- ✅ 6 pass
- ⚠️ 4 items flagged: 3 actionable (~30 min total), 1 cosmetic.
- 🚫 0 hard blockers.

Recommended: fix the 3 actionable items before delivery. Total: ~30 min.
```

Notice the structure. Each item has ✅ / ⚠️ / 🚫. Each ⚠️ has a severity tag (ACTIONABLE / COSMETIC / NICE-TO-HAVE) so you know what's worth fixing before delivery vs. what can ship.

Most QA reports will look like this — a few real issues, mostly fine. The point of `/qa` is to catch the **few real issues**, not produce a clean checklist. If `/qa` ever returns "everything ✅" on a non-trivial project, distrust it — push back with "find 3 issues you missed."

### The "fresh-eyes test"

Sometimes the best QA is **closing the project and opening it tomorrow.** Things you missed at 11pm jump out at 7am.

For client work, build a buffer into your timeline so you can sleep before delivery. Even one night. Massive return on quality.

If the timeline doesn't allow, find a willing eye (a friend, a peer, your partner). 60 seconds of "what's the first thing you notice?" catches a surprising amount.

### "What if the SOW says something Claude didn't build?"

This is the most common QA failure. Don't ship anyway and hope.

Options:

1. **Build the missing piece** if the time exists.
2. **Tell the client** before the deadline: "Realized we missed [X] from the SOW. Two options: deliver tomorrow with it included, or deliver today without and add it in a small follow-up." Most clients pick the delayed-but-complete option.

What you don't do: deliver, hope they don't notice, then deal with their disappointment.

### The "secret leak" check

Run this from your project folder before any commit / delivery:

```
grep -r "sk-ant-" .
grep -r "sk-proj-" .
grep -r "AKIA" .
grep -ri "password" . | grep -v ".gitignore"
```

Any hits? Investigate. Remove. Rotate the leaked secret with the provider.

Most secret leaks happen during the move from local dev to delivery — you forgot to scrub a `.env` file you used for testing. The check above is mechanical and takes 30 seconds.

### Don't skip QA on small projects

Counter-intuitive: small projects are where you skip QA most often, *and* where small bugs hit the client immediately because there's less surface area. A 1-bug 5-file project might have a 100% bug-encounter rate. QA both ways.

## The build step

Take one of your portfolio projects. Run the 10-minute checklist on it. Fix what fails. Run again. Commit the improvements.

Then create the `/qa` skill from above. Save to `~/.claude/skills/qa.md`. Test it on a different project.

By the end of this lesson, you have a one-command QA pass for every future delivery.

## Common traps

- **"I'm sure it's fine, no need to QA."** Famous last words. 10 minutes of QA is the cheapest insurance you'll ever buy.
- **"QA found nothing, so I wasted 10 minutes."** No — you confirmed quality. That's the win, not the bugs found.
- **"I'll QA next time, just need to ship this one."** Habit forms one ship at a time. Skip once and you'll skip forever.
- **"My QA report says 'all good' even when there are issues."** Tighten the skill: tell it to be ruthless and never default to "all good."

## Check yourself

1. What are 3 items on the universal 10-minute checklist?
2. Why is the "fresh-eyes test" so effective?
3. What command checks for leaked API keys in your project?

## Next lesson

→ [7.5 — Loom walkthroughs that turn delivery into upsell](07-05-loom-walkthroughs.md)
