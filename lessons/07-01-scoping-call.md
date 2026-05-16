# 7.1 — The first call: scoping a job before you ever quote a number

## Why this matters

A client says yes to your proposal. Now what? The next 30-60 minutes — the scoping call — determine whether this contract goes smoothly or becomes a nightmare. Most freelancers skip scoping or do it badly. The 30 minutes you spend here are the cheapest insurance you'll ever buy against revision hell, scope creep, and an unhappy review.

## What you'll learn

- Why a scoping call (or chat) is non-negotiable.
- The 7 questions you must answer before quoting.
- How to handle the "I want a quote right now" client.
- A reusable scoping template.
- When to walk away after the call.

## The lesson

### Why scope before quoting

When the client posts a $400 job for "a landing page," they have a picture in their head. So do you. They are almost never the same picture.

Without scoping, you quote based on your picture. You deliver. They reject. They wanted X; you built Y. Now you're in dispute territory, the contract is at risk, and the review is in jeopardy.

With scoping, you align pictures. You quote based on the *actual* job. You deliver what was agreed. The contract closes cleanly.

This is the single biggest controllable factor in client satisfaction.

### The 7 questions to answer

Before you quote on any non-trivial fixed-price job:

1. **What's the goal?** Not the deliverable — the goal. "A landing page" is a deliverable. "Get 2x more book-a-call submissions" is a goal. You need the goal to design the deliverable.

2. **What's the existing state?** Do they have a site? A brand? Content? Domain? Hosting? You're building for context.

3. **What's the scope-of-content?** Word count for copy. Number of sections. Number of pages. Pictures provided or generated? Whose copy?

4. **What's the timeline?** Real deadline or aspirational? What's blocking on what?

5. **Who decides?** One person or a committee? Who signs off? What's the review process?

6. **What's the budget?** Confirm in writing. Beyond the headline number — milestones, payment terms.

7. **What does "done" look like?** A specific, verifiable acceptance criterion. "Looks good" is not done. "Live at example.com, passes Lighthouse 90+, mobile-responsive, contact form working to client's email" is done.

If you can't answer all 7, you can't quote responsibly.

### How to get the answers

Three formats, in order of preference:

**1. A 20-30 minute video call.** Best signal. You see their tone, urgency, vibe. They feel served.

**2. A structured chat exchange.** Send all 7 questions in one message. They answer one block. Faster but lower-bandwidth.

**3. A pre-call questionnaire** (Google Form / Typeform). For repeat services where you know the questions don't change. Most efficient at volume.

For your first 10-20 jobs, do calls. You'll learn how clients talk, what they say, what they hide. After that, mix-and-match.

### Sample scoping-call script

When you book the call, send beforehand:

> Hey — looking forward to the call. To make it productive, here are 7 questions I'll be asking. If you want to think about them in advance, even better:
>
> 1. What's the goal of this project? (Not what to build, but what success looks like.)
> 2. What exists today? (Site, brand, content, hosting, domain.)
> 3. What's the scope? (Page count, sections, copy responsibility, images.)
> 4. What's the deadline?
> 5. Who decides? (Sign-off process.)
> 6. Budget — confirm the range.
> 7. What does "done" mean? (One concrete acceptance criterion.)

This alone sets a professional tone. Many clients send their answers in writing before the call, saving you both time.

### "Can you just give me a quote?"

Some clients are impatient. They want a number before any conversation. Common reasons:

- They're shopping (comparing 3-4 freelancers fast).
- They've been burned before and don't trust the process.
- They genuinely have a simple, well-defined ask.

Your response:

> I can give you a quote — but to give you a useful one, I need 5 quick answers. Will take you 3-5 minutes. Without them I'd be guessing.
>
> [list the most essential 5 of the 7]

If they refuse to answer even those: walk. They'll be a difficult client.

### When to walk after the call

The scoping call is also a vetting call. Red flags during it:

- They keep adding scope as you talk. "Also could you do X, and oh — what about Y?"
- They speak about previous freelancers with contempt. Almost guarantees they'll speak about you the same way later.
- They can't articulate the goal. After 10 minutes of "I just want it to feel modern," you don't have a goal.
- They negotiate the price down hard during the call. You haven't even started — and they're already extracting concessions.
- The vibe is off. Trust it. You've been on enough calls in your life to know.

When you walk, do it cleanly: "After hearing more about it, I don't think I'm the right fit for this one. I'd suggest [alternative if you have one]. Best of luck with it."

### After the call

Within 1 hour, send a written summary:

> Thanks for the call. Capturing what we discussed:
>
> - Goal: [restate]
> - Scope: [restate]
> - Timeline: [restate]
> - Acceptance: [restate]
> - Budget: $X fixed, half via Upwork escrow, half on delivery.
>
> If everything in there matches, I'll send the contract on Upwork. If anything's off, let me know.

This is your scope document. Once they confirm, you have alignment. Anything outside this scope later is a "change request" — billable separately or politely declined.

### Where Claude helps

After the call, use Claude to:

```
Read this transcript / my notes from a client call. Produce:
1. A clean summary email I can send (4-7 bullets).
2. A list of any ambiguities or follow-up questions I should resolve before quoting.
3. An hour estimate for the full scope.

Notes:
[paste]
```

Use the Estimator pattern from [1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md).

## The build step

Imagine a client just accepted your proposal for the landing page from [4.1 — Build your first landing page](04-01-landing-page-build.md). Before quoting:

1. Draft the 7-question pre-call message.
2. Draft a sample 30-minute call script (your opening, your questions, your closing).
3. Draft the post-call summary template.

Save these as `~/.claude/skills/scope.md` if you want — though this is one of those skills you'll iterate on heavily, so a draft is fine.

The first real call you do, follow the script. Note where it broke down. Refine.

## Common traps

- **"Calls feel intimidating, I'll just do chat."** Calls convert better. Get over it. The first 3 are awkward; the 4th feels normal.
- **"I'll quote first to lock them in, then scope."** No. You'll quote wrong and lose money or fail the contract.
- **"They're a small client, no need to scope."** Small client + bad scoping = same disputes as big client + bad scoping. Always scope.
- **"They want everything I said + more for the same price."** Scope creep. Politely decline or charge separately. Refer back to the post-call summary.

## Check yourself

1. What are the 7 questions to answer before quoting?
2. What's the response to "Can you just give me a quote?"
3. What's the format of the post-call written summary?

**See it in action**: A complete client engagement — scout flag → proposal → scoping call → SOW → build → delivery → retainer pitch — is walked through end-to-end in [`research/worked-example-client-engagement.md`](../research/worked-example-client-engagement.md). Read it before your first real contract.

## Next lesson

→ [7.2 — Writing the SOW and getting it signed in DMs](07-02-sow.md)
