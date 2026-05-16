# 1.4 — The 10 prompt patterns you'll use 90% of the time

## Why this matters

Most of your prompting will be variations on the same 10 patterns. Memorize them and you stop spending mental energy on *how* to ask, and you spend it all on *what* you want. Think of them as your conversational muscle memory — the repertoire you reach for without thinking. These patterns work across coding, writing, planning, and analysis.

## What you'll learn

- 10 reusable prompt patterns, each with a name and an example.
- When to combine them.
- Which ones you'll use most as an Upwork freelancer.

## The lesson

### 1. The Specification

> "Build X that does Y and Z, using A, avoiding B. Output as C."

The default for any "make me a thing" request. CRTF from Lesson 1.2 in one line.

> *Build a Python script that scrapes Hacker News front page and saves titles + URLs to a CSV, using only the requests and BeautifulSoup libraries, avoiding Selenium. Output the file as hn-top.csv.*

### 2. The Critique

> "Read this and tell me 3 things that could break, ranked by likelihood."

For any artifact — code, copy, plan, proposal — before shipping it. Claude's default is to be helpful and agreeable. This pattern forces it into reviewer mode. You want the flaws surfaced now, not after the client sees them.

> *Read this landing page HTML and tell me 3 things that will make potential customers bounce, ranked by impact.*

### 3. The Devil's Advocate

> "Argue against this idea. Be harsh."

The flip side of The Critique. Use this when you suspect you're being optimistic and need a reality check. Claude won't volunteer pushback — you have to ask for it.

> *Argue against my plan to specialize in Shopify automations. What's the strongest case that this niche is a bad bet in 2026?*

### 4. The Cleanup

> "Take this messy [X] and clean it up. Keep [Y] intact, remove [Z], reorganize for [readability/skim/etc]."

For drafts, transcripts, notes, code. Often the fastest way to a "done" artifact.

> *Take this draft proposal and tighten it. Keep the technical accuracy, remove the clichés ("results-driven," "passionate"), reorganize so the value to the client is in the first 2 lines.*

### 5. The Walk-Through

> "Explain how X works, as if to a smart non-expert. Use one analogy."

For learning, for prepping client conversations, for writing docs. This is how you turn technical understanding into client-facing explanations that don't condescend.

> *Explain what a webhook is, to a small-business owner. One analogy. 3 sentences max.*

### 6. The Plan

> "Make a step-by-step plan to do X. Numbered steps. Each step has a clear deliverable."

Use this before committing to a big task. Plans are cheap to iterate on; finished work isn't. Catch the edge cases in the plan stage, not after you've built the wrong thing.

> *Make a 5-step plan to migrate this client's CSV product data into Shopify, including data validation and rollback. Each step: deliverable + time estimate.*

### 7. The Schema

> "Convert this messy input into a structured output. Format: [list / table / JSON]."

The best technique for getting tidy data out of unstructured text. Clients send messy email threads; you turn them into clean scope docs. This pattern does the work.

> *Read this email thread. Output a JSON object with keys: client_name, project_scope, deadline, budget, open_questions. If a value isn't stated, use null.*

### 8. The Translator

> "Translate from [domain A] to [domain B]."

For when you need to explain code to a non-technical client, or technical jargon to your mom, or a marketing brief to engineering. Code fluency is one skill; translation is another. This pattern handles the second.

> *Translate this technical scope into a 4-bullet summary I can send to the client. Use plain English. No jargon.*

### 9. The Estimator

> "Estimate how long this would take a competent freelancer. Show your reasoning."

For pricing. For triage. For deciding whether to apply for a job. You'll use this one before every proposal — it's how you avoid underbidding on a job that looked simple until you broke it down.

> *Estimate how long it would take to build this scope. Break it into: setup, build, test, polish. Use hours. Assume a competent Claude Code user.*

### 10. The Iterator

> "That's close. Change [X] to [Y]. Keep everything else."

The default reply to a 90%-there answer. Specific surgical edits beat "do it again differently."

> *That's close. Change the headline to be more direct — "Stop losing customers" instead of "Maximize your conversion." Keep the rest.*

### Combining patterns

The real workflow chains these. You won't use the patterns in isolation — you'll string them together in sequences that match the work you're doing.

Here's a typical client build from start to ship:

1. Start with **The Specification** (make a thing).
2. Apply **The Iterator** 2-3 times (refine).
3. Run **The Critique** (find flaws).
4. Apply **The Iterator** again (fix flaws).
5. Use **The Walk-Through** to write the Loom script for delivery.

That sequence is a complete deliverable. You'll repeat it dozens of times per project.

### Which ones you'll use most on Upwork

Not all patterns get equal airtime. These five will be your daily reach-for:

- **#1 (Specification)** — every build job starts here.
- **#9 (Estimator)** — before every proposal. No exceptions.
- **#7 (Schema)** — for processing the messy client data dumps you'll get constantly.
- **#10 (Iterator)** — during every iteration with the client. Most clients can't articulate what they want in one shot.
- **#5 (Walk-Through)** — for explaining what you built to non-technical clients who need to understand without needing to read code.

The other five are the supporting cast — you'll reach for them when you need them, but these five are the backbone of the work.

## The build step

Pick one real task you've been thinking about — a portfolio page, a side-hustle idea, a piece of writing. Apply four patterns in this order and save each output:

1. **The Specification** to lock the brief.
2. **The Estimator** to scope effort.
3. **The Critique** to stress-test the result.
4. **The Iterator** to polish it.

Those four cover the loop you'll use on real client work. This isn't busywork — it's the prompt equivalent of a kettlebell workout. You're building muscle memory so you reach for the right pattern without thinking.

## Common traps

- **"I always use Specification, I don't need the others."** You're missing 80% of what Claude can do. The other patterns are where the real leverage is — especially Critique and Devil's Advocate, which the AI won't volunteer if you don't explicitly ask.
- **"I tried Critique and Claude said everything was great."** Push harder. Try: "I don't believe you. Find 3 weaknesses. If you can't, find the weakest version of each strength." Claude will comply. The default politeness is learned behavior; you can override it.
- **"My patterns blur together."** Fine. The names are scaffolding, not sacred categories. What matters is having multiple modes available — make, critique, plan, refine — and knowing which mode fits the moment you're in.

## Check yourself

1. Name 3 of the 10 patterns from memory.
2. Which pattern do you use to push back against your own confirmation bias?
3. What's a typical chain of patterns for a full Upwork deliverable?

## Next lesson

→ [1.5 — Common beginner mistakes that make Claude look dumb](01-05-beginner-mistakes.md)
