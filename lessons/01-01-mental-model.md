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
