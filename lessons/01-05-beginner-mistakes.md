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
