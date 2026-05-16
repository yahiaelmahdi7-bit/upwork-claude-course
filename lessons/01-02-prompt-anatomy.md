# 1.2 — The four parts of every good prompt

## Why this matters

The "intern model" from 1.1 was the philosophy. This lesson is the recipe. You're going to learn a four-part template you can use for the rest of your career. It's called **CRTF**: Context, Role, Task, Format. Get this into muscle memory and you'll never write a bad prompt again.

## What you'll learn

- The CRTF framework explained piece by piece.
- Three worked examples (landing page, Upwork proposal, debugging session).
- When you can skip parts (yes, you can).
- A reusable prompt template you'll copy and adapt.

## The lesson

### CRTF

Every good prompt has four parts, in roughly this order:

1. **C — Context.** What's the project, what's already happened, what's the situation.
2. **R — Role.** Who is Claude supposed to be in this situation (an expert, a peer, a critic).
3. **T — Task.** What specifically do you want Claude to do or produce.
4. **F — Format.** What does the output look like — length, structure, style, tone.

You don't need every part for every prompt. But for any task longer than "explain X" or "what does Y mean," you'll usually need at least three of these.

### Example 1 — Building a landing page

**Without CRTF:**
> Build me a landing page.

**With CRTF:**
> **Context:** I'm building a landing page for a Dubai swim school targeting parents of kids 4-12.
> **Role:** Act as a senior web designer who specializes in family-service businesses.
> **Task:** Write a single HTML file with inline CSS that includes a hero, three benefits, a coach bio, and a contact form.
> **Format:** Warm, trustworthy tone. Soft blue + sand color palette. About 250 lines of HTML. No JavaScript. No external libraries.

You don't have to label them `Context:` `Role:` etc. — but you can, and it helps when you're learning. Eventually you write all four naturally in one flowing paragraph.

### Example 2 — Writing an Upwork proposal

> **Context:** A client just posted a job titled "Need a Shopify product feed integration with Klaviyo." Their store has 800 SKUs. They're frustrated because their last freelancer ghosted them after taking a deposit. Job budget is $400-$600.
> **Role:** Act as me — an Upwork freelancer who delivers fast, doesn't oversell, and writes in a direct, no-cliches voice.
> **Task:** Draft a proposal that addresses their abandonment fear, proposes a clear three-step approach, and ends with a question that proves I actually read the job.
> **Format:** 150-180 words. No "I am writing to express interest." No emojis. Plain text.

If you include Context and Role, your proposal will read nothing like the generic "I am excited to work on this project" submissions.

### Example 3 — Debugging

> **Context:** I'm running a Python scraper that worked yesterday and now throws `ConnectionError: ('Connection aborted.', RemoteDisconnected('Remote end closed connection without response'))`. The script reads URLs from a CSV and fetches each one with `requests`. Nothing changed about the CSV.
> **Role:** Act as a senior Python engineer doing a 5-minute triage.
> **Task:** Tell me the three most likely causes ranked by probability, and the one-line check I should run for each.
> **Format:** Three bullets. Each bullet: cause, why it's likely, the check command. Nothing else.

Notice how that's not "fix it for me" — it's "help me diagnose." That's often the better first move with Claude on a debug. Faster, less context-eating.

### When you can skip parts

- **Skip Context** when you're in a session where Claude already has it (e.g., you've been working on a project for an hour — Claude knows what it is).
- **Skip Role** when the task is mechanical (e.g., "convert this CSV to JSON" — no role needed).
- **Skip Format** when you genuinely don't care (rare).
- **Never skip Task.** If there's no task, there's no prompt.

Rule of thumb: when in doubt, include all four.

### The reusable template

Copy this into a note app. Use it for the first 50 non-trivial prompts you write:

```
Context:
[1-3 sentences about what's going on]

Role:
[Act as a __________ who __________]

Task:
[Do X. Produce Y.]

Format:
[Length, structure, style, what to avoid]
```

After a few weeks of using this consciously, you stop needing the template. It becomes how you think.

## The build step

Open Claude Code. Write a CRTF prompt for **a task you actually want done.** Suggestions if you can't think of one:

- A cold-outreach email to a small business near you offering to build them a website.
- A study plan to get fluent in Python in 8 weeks at 1 hour per day.
- A grocery shopping list for a week of high-protein, low-budget meals.

Use all four parts. Save the prompt + the response to a file called `crtf-examples.md` in your project. You'll refer back to it.

Then do it a second time — with a different task — and notice how much faster the prompt comes together the second time.

## Common traps

- **"My prompt is too long now."** Good. Length isn't the enemy; vagueness is. A 200-word prompt that returns a 1,500-word usable result is a great trade.
- **"I'm not sure what Role to put."** Default to "a senior expert in [the field]." Or skip Role entirely if the task is purely mechanical.
- **"I keep over-formatting the prompt with bold and headers."** That's fine, Claude reads it. But plain paragraphs work too. Use what helps *you* think clearly.
- **"I want Claude to be creative — won't a strict prompt kill that?"** A creative task has a creative Format ("be playful, surprising, take risks"). The structure doesn't kill creativity — it points it.

## Check yourself

1. What do C, R, T, and F stand for?
2. Which part can you always skip if the context is already in the conversation?
3. Which part can you never skip?

## Next lesson

→ [1.3 — Why "show, don't tell" — examples beat instructions](01-03-examples-over-instructions.md)
