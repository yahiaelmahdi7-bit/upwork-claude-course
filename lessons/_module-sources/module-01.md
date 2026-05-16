# 1.1 — Mental model: Claude is not Google. It's a smart, eager intern with amnesia.

## Why this matters

If you treat Claude like Google ("just answer the question"), you'll get mediocre output and blame the AI. If you treat Claude like a smart intern — who needs context, examples, and clear deliverables — you'll get $200/hr work. The mental model determines everything that happens next. We're going to make this one stick.

## What you'll learn

- The mental model that separates good Claude users from great ones.
- The three things Claude needs before it can do good work.
- Why "amnesia" is the most important word in this lesson.
- A simple test you'll run on yourself before every prompt.

## The lesson

### The intern model

Imagine you've hired a smart intern from a top university. They are brilliant. They have read every book and every blog post on the planet. They can write code, draft emails, summarize PDFs, and design websites.

But:

- They have **no idea what you're working on** unless you tell them.
- They have **no memory** of yesterday's conversations. Every morning they wake up fresh.
- They will **happily make stuff up** if they don't know something — and they sound confident either way.
- They will **do exactly what you ask**, even if what you asked is dumb, unless you tell them to push back.

That intern is Claude.

This is not a metaphor. It's how the underlying system actually behaves. When you internalize this, your prompting changes overnight.

### The three things Claude needs

For any non-trivial task, Claude needs:

1. **Context** — what is the project, what is the goal, what's already been done, what should it avoid.
2. **The task** — what specifically do you want it to produce or do.
3. **The shape of the output** — what should the result look like (length, format, style, tone).

If you give it just the task (the way most ChatGPT users do), you get the average of every possible interpretation of that task — which is usually mediocre.

If you give it all three, you get something specific and useful.

**Example — bad:**

> Write a proposal for an Upwork job.

This is hopeless. Whose proposal? For what job? In what voice? How long?

**Example — good:**

> I'm an Upwork freelancer specializing in landing pages and automation. A client just posted this job: [paste job description]. Write a proposal in my voice (direct, no fluff, no "I am writing to express interest" cliches), 150-200 words, that addresses their specific pain point and proposes a clear next step. End with one question that shows I've actually read their post.

Same task. Wildly different output quality. This pattern is so common it has a name (CRTF: Context, Role, Task, Format) and we'll formalize it in Lesson 1.2.

### Amnesia, and why it matters

Claude has no long-term memory across sessions. None.

When you start a new Claude Code conversation, Claude does not remember anything from yesterday. Or this morning. Or the conversation you had two hours ago. It only sees:

- The current conversation history (the "context window" — Lesson 2.4).
- Files in your project folder.
- Anything in `CLAUDE.md` (Lesson 2.4) — your way of giving it long-term memory artificially.

This means: **every time you start a new session, you have to brief Claude on the project again.** If that sounds annoying, it is — which is why we use `CLAUDE.md` files to automate the brief.

It also means: **if you forget what Claude already knows in this session, scroll up.** The conversation history is everything Claude remembers. Don't be afraid to remind it of things you already said — sometimes earlier context got pushed out by other things.

### The test you run on yourself

Before sending any prompt longer than one sentence, ask yourself:

1. **Does Claude have the context to do this well?** If you started a fresh session — would Claude know what project this is, what's been done, and what the constraints are?
2. **Have I told it exactly what to produce?** Not "help me with..." but "write me a Y that does X."
3. **Have I shaped the output?** Short or long? Code or prose? Formal or casual? A list or a paragraph?

If you can answer yes to all three, send the prompt. If not, rewrite it.

### Stop apologizing, start instructing

Beginner prompts are often phrased as questions or apologies:

- "Could you maybe help me figure out…"
- "I'm not sure if this is possible but…"
- "Sorry to ask but…"

Claude doesn't care about politeness. It's not a human you're imposing on. **Direct instructions work better.** Say what you want.

- "Build a Python script that..."
- "Refactor this file to..."
- "Review this and tell me three things that could break."

This isn't being rude. It's being clear.

## The build step

Open Claude Code in the project you created in Lesson 0.6. Run this experiment.

**Prompt A (bad):**
```
Help me with a landing page.
```

Look at what you get back. Probably questions, or a generic skeleton.

**Now `/clear` to reset the conversation.** Then:

**Prompt B (good):**
```
I'm building a landing page for a swim school that teaches kids ages 4-12 in Dubai. The vibe should be warm, trustworthy, slightly playful. The page needs: hero section with a "Book a free trial" CTA, three benefits, a coach bio, and a contact form. Output one HTML file with inline CSS, no JS, no external dependencies. Make the colors a soft blue + sand. Keep the copy in clear, simple English. Length: about 250 lines of HTML.
```

Look at what you get back. Notice how much closer to "done" it is.

**The takeaway:** Same Claude, same model. Different mental model on your side, different output.

## Common traps

- **"But I want Claude to ask me questions to clarify."** Sometimes that's fine. But it's a worse default than just giving it what it needs up front. You save time and get better output.
- **"This feels like more typing."** Yes. It is. But it replaces 5 mediocre back-and-forths with 1 good one. Net time saved.
- **"I can't remember all this every time."** You don't have to. Once you have a CLAUDE.md (Lesson 2.4) and skills (Module 3), the context lives in those files and you stop typing the same things over and over.

## Check yourself

1. What are the three things Claude needs before doing a non-trivial task?
2. Why does Claude have "amnesia" — and what's the practical implication?
3. Why don't you need to be polite when prompting Claude?

## Next lesson

→ [1.2 — The four parts of every good prompt](01-02-prompt-anatomy.md)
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
# 1.5 — Common beginner mistakes that make Claude look dumb

## Why this matters

Every time you think "Claude is dumb," it's almost always one of these mistakes. Knowing them in advance saves you weeks of frustration and hundreds of dollars in wasted API calls. Most "AI is useless" complaints trace back to vague tasks, missing examples, or accepting the first output without iteration.

## What you'll learn

- 10 specific mistakes beginners make.
- Why each one hurts output quality.
- The fix for each.

## The lesson

### Mistake 1 — Vague tasks

> "Help me with my website."

Claude has nothing to grip. You'll get either a round of clarifying questions back (wasting a turn) or generic advice that doesn't fit your actual situation.

**Fix:** Use CRTF from 1.2. Give context, role, task, format.

### Mistake 2 — No examples for stylistic work

> "Write this in my voice." (without ever showing what your voice is)

Claude has no way to know what your voice sounds like.

**Fix:** Paste 2-3 examples of your existing voice. (Lesson 1.3.)

### Mistake 3 — Burying the instruction at the bottom of a wall of text

A 600-word context paragraph followed by "what do you think?" at the end. Claude's attention weighs the first and last parts of your prompt most heavily, so buried instructions in the middle get interpreted loosely or missed entirely.

**Fix:** Put the task front and center, or repeat it at the end. "I want X. Here's the context: [...]. Again, deliver X as a [format]."

### Mistake 4 — Asking yes/no questions when you want a recommendation

> "Should I use React or Vue?"

You'll often get a balanced "it depends" answer.

**Fix:** Ask for a recommendation, not a comparison. "I'm building a landing page for a small business. Recommend one of React or Vue and tell me why. Don't list pros and cons of both."

### Mistake 5 — Not pushing back on the first answer

Claude's first response is usually fine, not great. Many beginners take it and move on.

**Fix:** Use the Iterator pattern (Lesson 1.4, pattern #10). "That's close. Tighten the second paragraph. Cut the bullet list. Re-do." Iteration is where quality lives.

### Mistake 6 — Asking Claude to "do better"

> "Make it better."

Better how? Shorter? Punchier? More technical?

**Fix:** Specify the dimension. "Make it shorter — half the length." "Make it punchier — start with the verb." "Make it more technical — assume the reader is a developer."

### Mistake 7 — Treating Claude as a single source of truth

For factual stuff (especially recent events, exact API specs, library versions, prices), Claude can be wrong. Confidently wrong. Its training data has a cutoff (January 2025 for Sonnet 4.5), and even within that window it can hallucinate function names or misremember version numbers.

**Fix:** Verify anything that matters. If Claude says "the X library has a function called Y," and you're about to use it in client work, look it up. Use the Critique pattern: "What's the most likely thing about this answer that's wrong?"

### Mistake 8 — Letting context overload kill your session

Two hours into a session, Claude starts forgetting your conventions. Beginners keep pushing through.

**Fix:** Notice the symptoms (Lesson 2.4). `/clear`. Re-brief from CLAUDE.md.

### Mistake 9 — Not reading what Claude wrote

This sounds dumb but it's the #1 mistake. Beginners paste Claude's output into a client deliverable without reading it carefully. Hallucinated function names, off-tone language, subtle factual errors — all things you'd catch if you read it.

**Fix:** Read every word before it leaves your fingertips toward a client. You're the editor. Claude is the writer.

### Mistake 10 — Ignoring the "tool" half of Claude Code

Some people use Claude Code as if it were Claude.ai — just typing chat messages, copy-pasting responses, never letting Claude actually edit files or run commands.

**Fix:** Let Claude *do* things, not just *say* things. "Edit landing.html and add a CTA button." "Run the test script and show me what fails." That's where Claude Code earns its keep.

### Bonus mistake — Apologizing for the question

> "Sorry to bother you with this, I'm sure it's a simple thing, but..."

Wastes tokens. Doesn't change the answer.

**Fix:** Just ask. No preamble.

## The build step

Pick a recent prompt you sent Claude that disappointed you. Open it. Read it through the lens of the 10 mistakes above. Identify which mistakes are in there.

Then rewrite the prompt fixing those mistakes. Run both versions. Compare outputs side by side.

This single exercise — done on 5 of your past prompts — will retrain your prompting style permanently.

## Common traps about this lesson

- **"I'm overwhelmed, there are too many rules."** The rules collapse into one principle: be specific, show examples, iterate. Everything else is variations on that.
- **"I'll never remember all this."** You don't have to. After a week of conscious practice, the right way starts feeling natural. After a month, you can't prompt the wrong way anymore.

## Check yourself

1. Name 3 of the 10 mistakes from memory.
2. What's the difference between "make it better" and a useful refinement instruction?
3. Why is "read what Claude wrote" the #1 most-violated rule?

## Next lesson

→ Module 2 begins: [2.1 — What Claude Code is and why it changes the freelance game](02-01-what-is-claude-code.md)
