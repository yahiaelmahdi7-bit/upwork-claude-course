# Verified pricing and tooling (as of 2026-05-15)

This file is the source-of-truth for every dollar figure and tool reference in the course. Pull dates are noted. Re-verify quarterly — providers change prices.

## Why this file exists

Generic AI course content fails when applied because the writer cited prices that were already six months out of date. This file is checked against the actual provider pages at the time of course delivery. If something here is wrong, that's a real error to fix.

## Claude Code — install (verified 2026-05-15)

Verified from `code.claude.com/docs/en/quickstart` on 2026-05-15.

**Native installer is now the recommended path** — no Node.js required, auto-updating.

- **macOS / Linux / WSL:** `curl -fsSL https://claude.ai/install.sh | bash`
- **Windows PowerShell:** `irm https://claude.ai/install.ps1 | iex`
- **Windows CMD:** `curl -fsSL https://claude.ai/install.cmd -o install.cmd && install.cmd && del install.cmd`
- **Homebrew (Mac):** `brew install --cask claude-code` (stable channel) or `brew install --cask claude-code@latest` (bleeding edge)
- **WinGet (Windows):** `winget install Anthropic.ClaudeCode`
- **Linux package managers:** apt/dnf/apk also supported

The npm package `@anthropic-ai/claude-code@2.1.142` (verified 2026-05-15 via `npm view`) still works but is no longer the default recommendation.

**Useful CLI flags worth knowing on day 1:**

- `claude` — interactive session.
- `claude -p "query"` — one-off query (used by the scout agent).
- `claude --print "query"` — long form of `-p`; both accept stdin via pipe.
- `claude -c` — continue most recent conversation in current directory.
- `claude -r` — resume a specific past conversation (interactive picker).
- `/login` — log in to a Claude account (or switch).
- `/help` — list commands.
- `Shift+Tab` — cycle permission modes (Ask → Accept Edits → Plan → Ask).

## Claude Code — context windows (verified 2026-05-15)

Per `platform.claude.com/docs` models overview:

- **Opus 4.7:** 1M token context window, 128k max output. Default for Claude Code as of March 2026.
- **Sonnet 4.6:** 1M token context window, 64k max output.
- **Haiku 4.5:** 200k token context window, 64k max output.

Course's earlier "200k+ tokens" framing was outdated. Updated in Lesson 2.4.

## Anthropic — Claude subscriptions

Verified from `claude.com/pricing` on 2026-05-15.

| Plan | Monthly (USD) | Includes Claude Code? |
|---|---|---|
| Free | $0 | No |
| Pro | $17 (annual) / $20 (monthly) | Yes |
| Max 5x | from $100 | Yes (5x Pro usage) |
| Max 20x | from $200 | Yes (20x Pro usage) |
| Team standard | $20/seat (annual) | Yes |
| Enterprise | custom | Yes |

**Course's recommendation (Max 5x at $100/mo) is current and correct.**

## Anthropic — API pricing

Verified from `platform.claude.com/docs` on 2026-05-15.

| Model | API ID | Input ($/MTok) | Output ($/MTok) |
|---|---|---|---|
| Opus 4.7 | `claude-opus-4-7` | $5 | $25 |
| Sonnet 4.6 | `claude-sonnet-4-6` | $3 | $15 |
| Haiku 4.5 | `claude-haiku-4-5-20251001` | $1 | $5 |

Notes:
- Opus 4.7 is the current most-capable model and the default for Claude Code as of March 2026.
- Opus 4.7 uses a new tokenizer (different from earlier Opus generations).
- Sonnet 4 and Opus 4 (the original 2025-05 generation) are deprecated and retiring 2026-06-15.
- For the scout agent's scoring step, **Haiku 4.5 is the right model** — fast and cheap, scoring is a simple-pattern-match task.
- For the scout agent's drafting step, **Sonnet 4.6 is the right model** — the proposal quality matters and Sonnet's quality is meaningfully better than Haiku at modest cost premium.

## Vercel — Hobby (free) tier

Verified from `vercel.com/pricing` on 2026-05-15.

- **Free forever** for personal/hobby projects.
- Static site hosting: included.
- Fast Data Transfer: 100 GB/month included.
- **Serverless Functions**: 4 hours of Active CPU/month, 360 GB-hrs of provisioned memory, 1M invocations/month — all included.
- **Cron Jobs**: included at all tiers, including Hobby, at no additional cost.

### Vercel cron — load-bearing details (verified at `vercel.com/docs/cron-jobs` 2026-05-15)

- Configured in `vercel.json` under the `crons` field.
- Triggered via an HTTP GET to your function endpoint by Vercel's infrastructure.
- User agent is `vercel-cron/1.0` (useful for filtering inside the function).
- **Cron expressions are always in UTC.** No local-time option. Plan your schedule accordingly.
- Standard 5-field cron format only — no `MON`/`SUN`/`JAN`/`DEC` aliases.
- Cannot set both day-of-month and day-of-week simultaneously.
- Supports Vercel Function runtimes; Python (3.13/3.14) is supported as of 2026 via Fluid Compute.

**Important course implication:** the scout agent (Module 6) can run for free on Vercel cron without ever needing a server. This is the recommended path for users who don't want their laptop on overnight.

## Upwork — fees (verification status: PARTIAL)

Upwork actively blocks automated fetches, so I could not verify their current fee page in real time. The course is written based on the structure that has been stable since 2023:

- **Freelancer service fee**: flat 10% of earnings (transitioned from sliding-scale 20%/10%/5% in 2023).
- **Connects**: ~$0.15 each; ~10 free Connects/month on the free plan; jobs cost 2-16 Connects to apply depending on category and boost.
- **Boosted proposals**: extra Connects per proposal; multiplier varies.
- **Plus subscription**: $14.99/month, includes more Connects and analytics.
- **Marketplace take rate** (aggregate across freelancer + client fees): per the research the user provided, this hit 18.5% in Q2 2025, up from 13.6% in 2020.

**Action item for your friend:** before relying on these numbers for their own pricing math, verify the current Upwork freelancer fee page at the time they sign up. Upwork's terms shift. The course's *strategy* (e.g., quote net of fees, expect 10-20% platform deduction) holds across reasonable variants.

## Platform stability signal (May 2026)

A real data point worth knowing: **Upwork had a >24-hour payout outage in early May 2026** (referenced on Hacker News on 2026-05-13, two days before this course was written). Freelancers couldn't withdraw money. This is exactly the kind of single-platform risk Module 8.5 talks about. Not catastrophic, but reinforces "don't bet your livelihood on one platform."

## Upwork's own AI productivity research

Upwork published research (within the last 12 months) claiming **up to a 70% boost in work completion** when human freelancers combine with AI tools. This is *their* number, so consider it directionally bullish, but it's still a real published claim from the platform itself — meaning Upwork is now openly courting AI-enabled freelancers as their growth segment. That has practical implications: your friend's positioning as "AI-Enabled Freelancer" is now aligned with Upwork's own marketing narrative, not against it.

## Alternative platforms (alive and credible as of 2026)

For Module 8.5's diversification argument, these platforms exist with active US/global presence:

- **Contra** — commission-free for freelancers; client pays a small markup. Growing fast in the design + dev categories.
- **Toptal** — high-end, screened freelancers; commands premium rates but the screening process is brutal (3-5% acceptance rate).
- **Arc.dev** — developer-focused, remote-only, US/EU clients dominant.
- **Communo** — creative/marketing focus.
- **Lemon.io** — developer focus, EU-centric.
- **Braintrust** — token-incentive model, lower fees than Upwork.
- **MarkUp / G2i / Codementor** — specialized for narrow niches.

None of these should replace Upwork in your friend's first year, but they're real options for the diversification phase.

## MCP servers — verified package names and commands

Verified from `code.claude.com/docs/en/mcp` on 2026-05-15.

The current install pattern is the `claude mcp add` CLI:

```
claude mcp add --transport http <name> <url>    # remote HTTP servers
claude mcp add --transport stdio <name> -- <cmd>  # local stdio servers
```

Three transport types: HTTP (recommended for remote), stdio (local processes), SSE (deprecated).

Config files: `.mcp.json` (project-scoped), `~/.claude.json` (user-scoped).

In-Claude status: `/mcp`. Outside Claude: `claude mcp list`.

**Anthropic Directory** at `claude.ai/directory` is the curated registry — start there.

### Real, verified MCP servers (course-relevant)

| MCP | Package / URL | Install command |
|---|---|---|
| **Playwright** (browser automation, Microsoft-maintained) | `@playwright/mcp@latest` | `claude mcp add playwright -- npx @playwright/mcp@latest` |
| **Notion** (remote, OAuth) | `https://mcp.notion.com/mcp` | `claude mcp add --transport http notion https://mcp.notion.com/mcp` |
| **Asana** (remote, OAuth) | `https://mcp.asana.com/sse` | `claude mcp add --transport sse asana https://mcp.asana.com/sse` (SSE; will migrate to HTTP) |

For everything else: browse `claude.ai/directory`.

## Claude Maxxing skills — verified install

Verified from `claudemaxxing.org` + `github.com/aaarnv/claude-skills` on 2026-05-15.

Real install command (per skill, not bulk):

```
npx skills add aaarnv/claude-skills@rnv
npx skills add aaarnv/claude-skills@steve
npx skills add aaarnv/claude-skills@steve2
npx skills add aaarnv/claude-skills@spidey
npx skills add aaarnv/claude-skills@wavybaby
npx skills add aaarnv/claude-skills@herobrine
```

Each skill ends up as a markdown file in `~/.claude/skills/`. Read it before relying on it; skills are prompt instructions and can ask Claude to do anything.

## Pinecone — verified free-tier capability

Verified from `pinecone.io/pricing` on 2026-05-15.

**Starter (free) tier as of 2026 now includes embedding inference and reranking via Pinecone's bundled models**, not just vector storage:

- 2 GB storage, up to 5 indexes.
- 2M write units/month, 1M read units/month.
- **5M embedding tokens/month** via `llama-text-embed-v2`, `multilingual-e5-large`, or `sparse-english-v0`.
- **500 rerank requests/month** via Pinecone's rerank model.

Course implication for Module 4.5 (RAG chatbot): for small client projects, you can run end-to-end on Pinecone alone — no separate embedding provider needed. This is materially better than the architecture I originally described (which assumed a separate Voyage AI / OpenAI provider for embeddings).

Next tier (`Builder`): $20/mo flat, 10 indexes, 10 GB storage.

## Off-platform tooling (verified or stable as of 2026)

For receiving direct payments and managing direct clients:

- **Stripe** — 2.9% + $0.30 per transaction for cards. Stable, well-known, US/EU mature.
- **Wise (formerly TransferWise)** — best for international bank transfers; recommend over PayPal for non-US recipients.
- **Payoneer** — common alternative for freelancers in Asia, Africa, Latin America.

For contracts:

- **PandaDoc** / **DocuSign** — established e-signing tools.
- **Tally** + manual countersign — free option if you only do 1-2 contracts/month.

For client communication:

- **Loom** — the standard for delivery walkthroughs (Module 7.5). Free tier covers most freelancer needs.
- **CleanShot X** — Mac-only screen recording, $30 one-time, higher quality output than Loom.

## What's most likely to be outdated in 6 months

- Anthropic model IDs (Opus 4.7 will likely be superseded by Opus 5.x). The course's strategy doesn't depend on the specific model — just on having access to Claude Code with a Max subscription.
- Vercel free-tier limits (these have been generous and stable, but providers tighten free tiers periodically).
- Upwork's fee structure (Upwork shifts fees regularly; verify before each pricing decision).
- Alternative platform list — some will consolidate or fold.

**Refresh cadence:** if your friend reads the course more than 6 months after 2026-05-15, they should glance at this file's pull dates and re-check the load-bearing prices before relying on them.

## What's NOT going to change much

- The economic logic of the cost arbitrage (Module 0.3).
- The mental model of Claude Code as an operator's tool (Modules 1-2).
- The scout agent's architecture (RSS → score → draft → email is durable).
- The delivery patterns (scope → SOW → build → QA → Loom).
- The freelancer-to-operator progression (Module 8).

These are conceptual, not price-anchored. They survive provider changes.
