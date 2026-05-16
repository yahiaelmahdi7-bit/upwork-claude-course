# 6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric

## Why this matters

The scout is only as good as its rubric. Plug in a vague rubric and it surfaces noise. Plug in a sharp one and the morning digest is gold. This lesson is where you write yours. The actual installation (Lesson 6.4) just plugs your rubric into the prebuilt pipeline.

## What you'll learn

- The difference between hard filters and soft scores.
- The 8-dimension rubric template.
- How to weight dimensions for your situation.
- How to test the rubric on a handful of real jobs.
- When to update it.

## The scout pipeline at a glance

Before we go deep on the rubric, here's the whole pipeline this rubric plugs into. Keep this diagram in your head — every other piece of Module 6 is one of these boxes.

```text
   ┌──────────────────┐
   │  Upwork RSS      │   pull every N minutes (Lesson 6.2)
   │  + saved feeds   │
   └────────┬─────────┘
            │  raw job posts
            ▼
   ┌──────────────────┐
   │  fetch_jobs.py   │   dedupe by URL, store in jobs.jsonl
   └────────┬─────────┘
            │  candidates
            ▼
   ┌──────────────────┐
   │  HARD FILTERS    │   pass/fail — "budget < $100? gone"
   │  (this lesson)   │
   └────────┬─────────┘
            │  survivors
            ▼
   ┌──────────────────┐
   │  score_jobs.py   │   8-dim rubric, 0–100 fit score
   │  + your rubric   │   (this lesson — the part you write)
   └────────┬─────────┘
            │  scored jobs
            ▼
   ┌──────────────────┐
   │ draft_proposals  │   Claude drafts a tailored proposal
   │ .py              │   per top-N scored job (Lesson 6.6)
   └────────┬─────────┘
            │  drafts
            ▼
   ┌──────────────────┐
   │  send_digest.py  │   one email at 8am: top jobs +
   │  → your inbox    │   drafts you can paste-and-send
   └──────────────────┘
```

The rubric you write below sits in the SCORE box. It decides what gets to the drafts box, and from there to your inbox. Everything upstream is mechanical (already built for you). Everything downstream is decision-light (auto-draft, auto-send). The rubric is where your judgment goes — so spend the time here.

## The lesson

### Hard filters vs. soft scores

**Hard filters** are pass/fail. If the job fails, it's gone. Examples:

- "Client must have verified payment." (Not in RSS — checked at review time.)
- "Budget under $100 → skip." (Verifiable from feed if budget stated.)
- "Job posted more than 7 days ago → skip." (Week-old jobs get 50+ applicants; you're competing against the herd, not the early birds.)
- "Job contains 'WordPress' in description → skip." (If you've decided you don't take WP jobs.)

**Soft scores** are degrees. The scout gives a 0-10 number on each dimension, then averages or weights them.

Hard filters cut volume fast — often by 70-80% before you even start scoring. Soft scores rank what's left.

### The 8-dimension rubric template

Score each on 0-10. Higher = better fit. Think of this as your personal scoring card — you'll tune it to match your gut, then let Claude apply it consistently across hundreds of posts so you don't have to.

1. **Niche fit** — how close is this to your declared niche?
2. **Tool/stack match** — does the job mention tools you've used (Claude, Python, Vercel, etc.)?
3. **Scope clarity** — is the post specific or vague?
4. **Budget signal** — does the budget look fair for the scope?
5. **Timeline realism** — is the deadline plausible?
6. **Client signals** — does the post read like the client is sophisticated?
7. **Differentiator** — is this a job where Claude gives you a 5x advantage?
8. **Personal interest** — would you actually enjoy the work?

Add them. /80 score. Above 56 (70%) = strong candidate. 40-55 = maybe. Below 40 = skip.

You can weight dimensions if some matter more to you. Niche fit at 2x, for instance, pulls jobs closer to your sweet spot. Budget signal at 0.5x if you're optimizing for experience over income. The scout doesn't care; it just does the math.

### Worked example

Job post: "Need a Chrome extension that adds a 'price tracker' feature to Amazon. When user views a product, the extension queries our backend API and shows the price history. We've been using a clunky setup with Selenium scripts; want to upgrade."

Scoring:

- Niche fit (Chrome extensions): 10.
- Tool match (Claude, JS — yes): 8.
- Scope clarity (specific, with a "currently doing X" anecdote): 9.
- Budget signal (not stated → 5).
- Timeline realism (not stated → 6 default).
- Client signals (sophisticated wording, mentions their current tooling): 8.
- Differentiator (Chrome ext is a Claude strength): 9.
- Personal interest (sounds fun): 8.

Sum: 63/80 → apply. Boost if early.

### Writing your rubric as a prompt

Your rubric becomes the body of a skill the scout invokes. This is where the 8 dimensions above turn into instructions Claude can actually run. The skill prompt looks like:

```markdown
You are scoring an Upwork job post for fit. Score 0-10 on each dimension and total.

Dimensions:
1. Niche fit (10 if Chrome extensions / AI chatbots / scrapers; 0 if outside).
2. Tool/stack match (10 if mentions Python, JS, Claude, Vercel; 0 if mentions PHP, WordPress, .NET).
3. Scope clarity (10 if scope is crisp; 3 if vague).
4. Budget signal (10 if stated and >$300; 5 if "open to fair quotes"; 0 if "looking for cheap").
5. Timeline realism (10 if realistic; 2 if "ASAP urgent").
6. Client sophistication (10 if reads sharp; 3 if reads templated).
7. Claude advantage (10 if I can use Claude for 80%+ of the work; 0 if not).
8. Personal interest (10 if this excites me; 5 if neutral).

Output JSON:
{
  "scores": { ... },
  "total": N,
  "verdict": "apply" / "skip",
  "one_line_reason": "..."
}

Be honest. Don't inflate.
```

The scout reads each job and calls Claude with this prompt + the job's title and description. Claude returns the JSON. The scout filters and sorts.

### Testing the rubric

Before you trust the scout for daily ops, calibrate the rubric. You're teaching Claude your taste — this is where you check it learned correctly.

1. Hand-pick 10 jobs from yesterday's Upwork browsing (5 you'd apply to, 5 you'd skip).
2. Run them through your rubric prompt manually in Claude Code.
3. Did the scores match your gut?

If the scout is scoring "skip" jobs as 7/10, your rubric isn't strict enough. Tighten.

If it's scoring "apply" jobs as 4/10, you're being too harsh. Loosen.

Do this for two days before trusting the scout to deliver your digest unsupervised. Two calibration rounds beats two weeks of wondering why you're applying to the wrong jobs.

### When to update

Your rubric isn't set in stone. Update it when:

- Your niche shifts (post Module 8).
- A pattern of bad scores keeps showing up (e.g., scout keeps flagging WordPress jobs as "apply" when you don't want them — add a hard filter).
- You realize you're not interested in a category you originally said yes to.

A monthly review during the tune-up (Lesson 9.2) keeps it sharp. Most people touch the rubric 3-4 times in the first month, then leave it alone for months once it's dialed in.

### Things to be honest about in the rubric

The rubric is for you, not for show. Be honest about:

- **Personal interest.** Jobs that bore you take 3x longer because you avoid opening the file. Don't pretend otherwise.
- **Hard nos.** If WordPress is "skip," make it skip. No "maybe if the budget is high enough" exceptions — those turn into regrets.
- **Your actual bandwidth.** Part-time vs. full-time, solo vs. team, deadline-sensitive vs. flexible. A 60-hour project doesn't fit a 10-hour-week schedule no matter how much you want the income.

## The build step

Write your rubric today. Open a notes file:

1. List your hard filters (3-5 bullets).
2. Write your 8-dimension scoring template (adapt the one above to your niche).
3. Calibrate: run it on 5 real jobs manually. Adjust until the scores match your gut.

Save as `rubric.md` somewhere you can find. You'll paste it into `~/upwork-claude-course/scout-agent/skills/scout-score.md` in Lesson 6.4.

## Common traps

- **"I'll just let Claude judge — no rubric needed."** Inconsistent. Claude's judgments vary run-to-run. A rubric makes them stable.
- **"My rubric is 30 dimensions long."** Too many. Stick to 6-10. Each one should genuinely separate good from bad.
- **"I scored every dimension 10 because I want to apply to a lot of jobs."** That's not scoring; that's wanting. Be honest. Volume is not the goal.
- **"My rubric matches my gut but I'm getting fewer applies than expected."** That's working as intended. You're applying to fewer, better jobs.

## Check yourself

1. What's the difference between a hard filter and a soft score?
2. Why must you calibrate the rubric before trusting it?
3. What's one dimension to weight 2x if your niche is "Chrome extensions"?

## Next lesson

→ [6.4 — Building the scout with Claude Code](06-04-building-the-scout.md)
