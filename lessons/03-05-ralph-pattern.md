# 3.5 — The Ralph pattern: autonomous loops that work while you sleep

## Why this matters

Most Claude usage is "ask, answer, ask, answer" — interactive. The Ralph pattern is the opposite: you give Claude a goal and let it loop on its own, fresh context every iteration, until the goal is done. People have used this to build entire programming languages, replace $50,000 contracts with $300 of API spend, and ship overnight work that would have taken weeks. It's powerful and a little dangerous — this lesson teaches the safe version.

## What you'll learn

What the Ralph pattern is and where the name comes from. The three ingredients you need to run a loop safely. When to reach for Ralph vs. when to stay interactive. And a practical example you'll run — a poker game built by an agent while you watch.

## The lesson

### The pattern

Named after a blog post by Geoffrey Huntley titled "Ralph Wiggum as a software engineer" (Simpsons reference — Ralph being naive but persistent). The core idea:

1. You write a goal in a file (e.g., `prompt.md`).
2. A script runs Claude with that prompt.
3. When Claude exits — done or stuck — the script restarts Claude with a fresh context window and the same prompt.
4. Claude reads the state of the project (the files Ralph last left), figures out what's next, and continues.
5. Loop until the goal is done or you stop it.

The trick is that **state lives in files, not in conversation history**. So every loop iteration is "fresh brain, but same project on disk." No context rot. No drift. Infinite stamina.

### The three required ingredients

Three things make a Ralph loop work.

First, **a clear goal file**. Specific and verifiable. "Build me an app" is too vague — Claude will wander. "Build a CLI tool that takes a CSV of leads and outputs an enriched CSV with each company's LinkedIn URL, using the Apollo API, and writes tests" is much better. The more concrete, the less drift.

Second, **a way to relaunch Claude on exit**. This is a small shell script — watches for Claude's exit, restarts it. Or just a `while` loop. We'll write one in a minute.

Third, **a way to know when to stop**. Either a max-iterations counter (we'll use this), a "STOP" marker file the agent writes when it's done, or your finger on `Ctrl+C` when you check on it. Without this, the loop runs forever or until you run out of API credits.

### The safety rules

Ralph loops use `--dangerously-skip-permissions` (remember lesson 2.5). That means full yolo — Claude can write, delete, run anything. So you need guardrails.

Run only inside a git repo where every iteration's diff is reviewable and you can always `git reset --hard` if it goes sideways. Commit before you start the loop — that's your "known good" state. Run in a folder you can afford to lose, not your client production code.

Set a max iteration count. 50 is a reasonable cap for most tasks; 20 is plenty for experiments. And don't actually leave it overnight on iteration 1 — watch a few iterations live first, then walk away for an hour. You want to see it handle a mistake or two before you trust it unsupervised.

For serious runs — anything that touches real APIs or costs more than $10 — use a sandboxed environment like Vercel Sandbox, Docker, or a VM. That's module-level work, not this lesson, but you'll see it in practice when we build the scout agent in Module 6.

### A minimal Ralph script

A pure-bash version (Mac / WSL):

```bash
#!/bin/bash
# ralph.sh

MAX_ITERS=20
COUNT=0

while [ $COUNT -lt $MAX_ITERS ]; do
  COUNT=$((COUNT + 1))
  echo "=== Iteration $COUNT ==="

  # Check for a STOP marker
  if [ -f ./STOP ]; then
    echo "Found STOP file. Exiting."
    break
  fi

  # Run Claude with the prompt
  claude --dangerously-skip-permissions < prompt.md

  # Optional: commit after each iteration so progress is preserved
  git add -A
  git commit -m "ralph iter $COUNT" || true

  sleep 5
done

echo "Ralph stopped after $COUNT iterations."
```

The prompt file (`prompt.md`) might look like:

```
You are working on [goal]. Read the project state from CLAUDE.md and any progress files. Continue from where the previous iteration left off. If the goal is fully met, write 'STOP' to a file named ./STOP and exit. Otherwise, make as much progress as possible this iteration, then exit cleanly.
```

You launch with `bash ralph.sh` and walk away (briefly).

### When to use Ralph

Reach for Ralph when the task is well-defined and verifiable, with clear sub-tasks that can be tackled incrementally. The kind of work where interactive iteration would be too slow — a huge codebase, 30 similar files that all need the same change, a tedious migration. You know what done looks like; you just don't want to babysit every step.

Don't use Ralph when the task requires constant creative direction (like subtle UX polish), or when you haven't tested it interactively first to see if your prompt actually works. And definitely not on production code, at least not until you've run Ralph on a dozen experiments and trust your instincts on when it's safe. Cost is the other check — if the loop could balloon to $100 without a clear stopping condition, rein it in first.

A quick note on cost. Ralph loops consume Claude usage. On Claude Max 5x ($100/mo), you can run modest loops occasionally without worry. On the API ($5–$15 per million tokens, varies by model), a long Ralph run can hit $20–$100 quickly if you're not watching. Set a max iteration count, check the output every few iterations, and watch `/cost` if you're using Claude Code interactively.

For the scout agent you'll build in Module 6, we'll use very short Claude invocations on a cron schedule — not a full Ralph loop — so costs stay in the $1–$5/month range. Ralph is powerful, but you don't need it for everything.

### Variant: short loops with checkpoints

Instead of one giant Ralph run, most people do **short loops with manual checkpoints**. Run 5 iterations, then stop. Review what's been built, commit, update the prompt with any course corrections, then run 5 more iterations. Repeat until done.

This is what actually happens in practice. Pure-autonomous overnight runs make great demos, but hybrid is the norm. You get the speed of automation with the steering of interactive work.

## The build step

Set up a small Ralph loop on something you don't care about. Here's a safe, fast example:

```
Build a static HTML poker game where I can play heads-up against the computer. Goal: it runs in the browser, has a deck, deals cards, lets me bet, decides who wins. No persistence, no backend, plain HTML/CSS/JS only.
```

New folder: `~/claude-projects/learning/ralph-experiment/`. Run `git init`. Create `prompt.md` with the goal above plus the Ralph instructions from the minimal script section. Create `ralph.sh` with the script above and make it executable: `chmod +x ralph.sh`. Double-check you have nothing important in the folder, then run: `bash ralph.sh`.

Watch the first 3–5 iterations live. If it's going well, let it run another 5–10 with occasional check-ins. Stop when there's a working poker game or the iterations cap out.

Then `git log --oneline` to see how many commits Ralph made. Open `index.html` in your browser to see the result. This experiment teaches you one thing: yes, this actually works.

## Common traps

**"Ralph went off the rails and ate $40 of API credits."** Set a max iteration count. Watch the first few iterations before walking away. Use the Max subscription for early experiments, not the API — you want a fixed monthly cap while you're learning this.

**"Ralph keeps making the same mistake."** It probably can't see why. Update the prompt with explicit guidance, or add a verification step that surfaces the error.

**"Ralph 'finished' but nothing works."** Add a verification step to the prompt: "Before declaring done, open the file in a browser, take a screenshot, confirm the poker game runs without errors." Make "done" concrete, not vibe-based.

**"I want to run Ralph on a client project."** Don't, yet. Use it for experiments and your own internal tools first. Once you trust it — after a dozen successful runs — you can use it cautiously on client work. Always in a branch, always with frequent commits, always reviewable.

## Check yourself

1. Why is "state lives in files, not conversation" the key to the Ralph pattern?
2. What are the 3 required ingredients for a Ralph loop?
3. What's the difference between pure-autonomous Ralph and "short loops with checkpoints"?

## Next lesson

→ [3.6 — Chain-of-Verification (CoVe): how to make Claude double-check itself](03-06-cove.md)
