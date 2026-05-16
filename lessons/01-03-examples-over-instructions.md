# 1.3 — Why "show, don't tell" — examples beat instructions

## Why this matters

There's a single technique that produces a bigger quality jump than any prompt template: **giving Claude examples of what you want.** It works because LLMs are pattern-matchers — show them three good examples and they'll produce a fourth that fits the pattern. Most people write 200 words describing what they want. You'll paste two examples and get better output in half the time.

## What you'll learn

- Why examples are more effective than rules.
- How to choose good examples (and avoid bad ones).
- The "show-don't-tell" prompt structure.
- Where this technique pays off most — and where it doesn't.

## The lesson

### The principle

If you describe a tone of voice in 200 words, Claude does an okay job matching it. If you paste **two paragraphs in that tone of voice**, Claude nails it.

Why? Describing a style abstractly leaves room for interpretation. Showing the style is unambiguous — the model just pattern-matches what you gave it.

### Example — Upwork proposals

**Telling:**

> Write a proposal in my voice. My voice is direct, no fluff, conversational but professional, never starts with "I am writing to express interest." I write short sentences. I don't oversell.

Output: passable, generic.

**Showing:**

> Here are three Upwork proposals I've sent before. Match this voice exactly.
>
> **Proposal 1:** "Hey — saw your job. You need a CSV-to-Shopify migration, with custom fields. I've done this 4x. Quick question: are your existing product images on a CDN or in Shopify already? Answer changes the approach. If you want, I can scope this in a 15-minute call today."
>
> **Proposal 2:** "Read your post twice to make sure. You're not just looking for someone to set up Klaviyo — you want abandoned cart + product feed + welcome series, all wired up. 5 days, $600 fixed. Happy to send a Loom showing my process."
>
> **Proposal 3:** "Your last freelancer ghosted. Sucks. Here's how I work: daily updates, even short ones. Payment in two halves so you're never out more than 50%. Three-day turnaround on the spec. Sound fair?"
>
> Now write a new proposal for this job: [paste job]

Output: stunning. Reads like a fourth proposal you wrote yourself. This works because three examples is enough for Claude to learn your rhythm, your sentence length, your willingness to push back, your phrasing.

### How many examples?

- **1 example:** sometimes enough for simple patterns (one-line classifications, one-paragraph rewrites).
- **3 examples:** the sweet spot for most use cases.
- **5+ examples:** for nuanced voice or style work, or when the categories are subtle.
- **0 examples:** fine if the task is highly procedural (like "convert this CSV to JSON" — no style to copy).

### Choosing good examples

Bad examples ruin everything. If you paste three mediocre proposals, Claude will perfect the mediocrity. Rules:

1. **Use examples that already represent what you want.** If your existing proposals are meh, fix one or two first. Claude isn't going to make them better than you did — it'll just make more of them.
2. **Cover the range.** If you want short proposals AND long proposals, give one of each. Three short examples won't teach Claude how to write long ones.
3. **Don't contradict yourself.** If example 1 ends with a question and example 2 ends with a pitch, Claude won't know which pattern to follow. Pick one.
4. **Annotate when useful.** Add a line like "This one worked because it pushed back early." Claude reads the annotation and learns the *why*, not just the *what*.

### Where this pays off

- Writing emails, proposals, and DMs in your voice.
- Generating consistent-tone marketing copy.
- Classifying things ("is this Upwork job worth applying to? Here are 10 examples of jobs I'd apply to and 10 I'd skip.").
- Producing structured outputs (Markdown tables, JSON, custom formats) — show one, get a thousand.

### Where it doesn't matter as much

- Pure coding tasks ("write a Python script that does X"). Code already has tight conventions — Claude knows them. Examples don't help.
- One-off creative work where you want surprise, not pattern-matching.
- Quick lookups ("what does this error mean?"). Just ask.

### The "Reverse Examples" trick

You can also show Claude what you *don't* want:

> Here are two proposals I'd consider terrible. Don't write anything that resembles these:
>
> **Bad 1:** "Dear Sir/Madam, I am writing to express my interest in your project..."
> **Bad 2:** "Hello! I'm a passionate full-stack developer with 10 years of experience..."

Use this when Claude keeps drifting toward a specific failure mode you want to block. Negative examples work because they narrow the pattern space.

## The build step

Try this experiment to feel the difference.

**Step 1 — Tell prompt:**

In Claude Code, run:

```
Write me a 100-word LinkedIn headline. I'm a freelance designer who specializes in landing pages for SaaS startups. My voice should be confident but not cocky, slightly playful, and avoid clichés like "passionate" or "results-driven."
```

Read the output. Save it.

**Step 2 — `/clear`. Show prompt:**

```
Here are three LinkedIn headlines I love (from designers I admire):

1. "Turning bored homepages into 'shut up and take my money' landing pages — for SaaS founders who can't afford to be ignored."
2. "Designer who treats your landing page like a salesperson, not an art piece. SaaS, mostly."
3. "I make landing pages that convert. The interesting kind, not the corporate kind."

Now write three new headlines for me. I'm a freelance designer who specializes in landing pages for SaaS startups. Match the spirit of the examples — confident, playful, conversion-focused, no clichés.
```

Read this output. Save it.

**Compare.** The "show" version will be markedly closer to what you actually want.

## Common traps

- **"My examples aren't perfect, so I'll skip them."** Imperfect examples still beat no examples. Use what you have — Claude will match the pattern, and you can edit the output.
- **"I gave 8 examples and the output got weird."** Too many examples over-constrain. Stick to 3-5. More than that, you want a CLAUDE.md file or a custom skill (Module 3) instead.
- **"This doesn't work for code."** It does, for stylistic things — naming conventions, file structure, comment style. For pure logic ("parse this JSON"), examples don't add much.

## Check yourself

1. Why are examples more effective than abstract rules?
2. How many examples is the sweet spot for most tasks?
3. What's a "negative example" and when would you use one?

## Next lesson

→ [1.4 — The 10 prompt patterns you'll use 90% of the time](01-04-ten-prompt-patterns.md)
