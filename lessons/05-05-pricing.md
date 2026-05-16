# 5.5 — Pricing: hourly vs fixed, when to use what

## Why this matters

Pricing is the single biggest lever on your income. Get it wrong and you work hard for $15/hr. Get it right and the same projects pay $80-$150/hr effective. Upwork lets you bid hourly or fixed — knowing which to use, and how much, is a skill. This lesson teaches it.

## What you'll learn

- The case for hourly. The case for fixed.
- Why fixed is the default for Claude-powered freelancers.
- The 4-step pricing process for any project.
- The 3 numbers you keep in your head: floor, fair, fishing.
- How to talk about price with a client.

## The lesson

### Hourly vs fixed

**Hourly.** Client pays you per tracked hour. Upwork has a desktop app that takes screenshots while tracking — this is the protected "Upwork Hours" arrangement. Hourly is good for open-ended work where scope evolves, long-term retainers, and jobs where even the client doesn't know how long something will take.

Hourly is terrible for anyone using Claude. You ship 5x faster than the old-school freelancer reading Stack Overflow. Hourly pricing means you earn 5x less for the same deliverable.

**Fixed.** You agree on a deliverable and a price. Client deposits to escrow. You ship. Money releases. Fixed is good for 80% of the jobs you'll see (most Upwork work is "build this thing"), for maximizing your Claude-powered speed advantage, and for any project with clear scope and clear deliverables.

Fixed is bad for true open-ended exploration and long-term retainers — use hourly for ongoing work after the initial fixed engagement proves the relationship.

**Default to fixed.** Most important pricing rule in the course.

### Why fixed makes Claude users rich

If you can build in 2 hours what an old-school freelancer builds in 12 hours, hourly pricing makes you 6x cheaper for the same deliverable.

Fixed pricing means you price the deliverable. The client doesn't care that you used Claude. They care that the result works. You keep all the speed gains.

A $400 fixed project that takes you 4 hours = $100/hr effective. The same project hourly at $30/hr = $120 total. Same work. 3x difference.

### The 4-step pricing process

Here's the process for any job you're about to quote:

**Step 1 — Scope.** What's actually being asked for? Read the post twice. Write down the deliverables.

**Step 2 — Estimate with Claude.** Use the Estimator pattern from Lesson 1.4:

```
Estimate how long this scope would take a competent Claude Code user to deliver:

[paste job]

Break into: setup, build, test, polish. Use hours. Be realistic, not optimistic.
```

You'll get a range, e.g., "5-9 hours."

**Step 3 — Apply the pricing rule.** Multiply by your hourly target (the rate you'd be happy earning effectively). Pre-5 reviews: target $60/hr. Post-5: $100/hr. Post-15: $150/hr.

A 5-9 hour project at $60/hr effective = **$300-$540**. Quote $400-$500.

Quick note on platform fees: Upwork's freelancer service fee was a flat **10%** as of late 2025 (down from the old 20%/10%/5% sliding scale). The targets above are your effective rate *after* fees. Always re-verify the current rate at `upwork.com/legal/pricing` before quoting — Upwork has changed fees twice in three years. The strategy (price the value, not the hours) holds regardless.

**Step 4 — Sanity check against the market.** Is the client's budget signal in that range? Is the platform's typical price for similar work in range?

If yes: bid. If you're far above the post's stated budget: either lower (only slightly, to land), or skip.

### The 3 numbers in your head

For every potential job, you keep three numbers:

**Floor** — the minimum you'd take and not regret it. Walk away below this.

**Fair** — what the project is genuinely worth, given your speed advantage. Quote close to this most of the time.

**Fishing** — the higher number you'd love to land. Quote this only when the client signals they have budget and you've earned the right (post-5 reviews, ideally).

Landing page example: floor $250, fair $450, fishing $700.

For your first few jobs, you'll occasionally take floor-level work to build reviews. After 5 reviews, you bid fair-or-above by default.

### Worked example: pricing the Bloom Skincare job

Let's walk through the 4-step process with real numbers from the worked-example file (`research/worked-example-client-engagement.md`).

**Job:** Shopify → Klaviyo migration. Replace Zapier setup that broke twice. Custom cart-abandon-after-discount-code event to preserve. Stated budget range: $500-$700.

**Step 1 — Scope.** Deliverables: hosted webhook, Klaviyo Track API integration, custom event re-implementation, README, Loom. Excluded: template redesign, new flows, copy changes. (Documented in the SOW, Lesson 7.2.)

**Step 2 — Estimate.** Asking Claude:

> *Estimate how long this scope would take a competent Claude Code user to deliver: [paste scope]. Break into: setup, build, test, polish. Use hours. Be realistic, not optimistic.*

Claude returns: 1h setup, 2.5h build, 1.5h test/soak, 1h polish/Loom = **6 hours total**.

**Step 3 — Apply the rule.**

Sam is between 3 and 5 reviews — call it "pre-5 reviews" tier, target $60/hr effective.

> 6 hours × $60/hr = $360. Round to $400.

But Sam has *done this exact migration before* (cosmetics client last week — see worked-example). The skill premium for "I've done this twice" is real. Adjust target to $90/hr effective.

> 6 hours × $90/hr = $540. Round to $600.

**Step 4 — Sanity check against the market.** Client's stated budget is $500-$700. $600 lands square in the middle. Plenty of room for negotiation if needed.

**Final quote: $600 fixed.**

That's the math. After the fact, the actual delivery took ~5 hours (slightly faster than estimated — the norm when you've done a similar build recently). Net effective rate: ~$108/hr after Upwork's 10%. Quoted at the right number — not the cheapest, not the maximum — and landed cleanly.

### How to talk about price with a client

In your proposal, always state a number. Not a range, not "let's discuss," not "my rate is competitive."

Bad: "My rate is competitive, happy to discuss."
Good: "$450 fixed, delivered in 4 days. Half upfront via Upwork escrow, half on delivery."

If you genuinely need scope info before quoting, ask specifically:

> "Quick clarifier — is the data source X or Y? Pricing differs because [reason]. Once I know, I'll send a fixed quote within an hour."

Confident and specific. Never waffling.

### The "anchor" technique

If the client engages but wants to negotiate, anchor slightly higher than your fair number:

> "For this scope, I usually charge $700-$900. Given what you described, I'd put this at $750."

Now you have room to negotiate down to your fair number without hitting your floor.

Don't anchor too aggressively — clients smell it. Go 10-30% above fair, not double.

### Things to never do

Never quote per-hour for fixed-scope work — always quote project totals. Never promise revisions or scope additions for free beyond a small written allowance ("2 rounds of revisions included"). If they want it cheaper, cut scope — don't just discount. Never accept "I'll pay more on the next project, just do this one cheap" (almost always a lie). Never negotiate against yourself: "Maybe $400... or actually $350 if that helps." Hold your number.

### What if the client wants hourly?

Some clients only do hourly. Two options:

**Refuse politely:** "I work fixed-price for predictability. Here's my quote: $X for the scope you described."

**Accept but bake in your speed:** quote $80-$150/hr (your actual effective rate), not the $30 on your profile. Most clients accept this when you explain the value.

Hourly contracts are fine for recurring retainers with established trust. For new clients on new scope, push hard for fixed.

## The build step

For each of the 5 portfolio projects from Module 4, write down the hours it took you, your floor/fair/fishing prices, and the hourly equivalent of each.

Now go look at 10 real Upwork posts in the same category. For each, write your quote based on the 4-step process.

Then check Upwork's typical proposals (if visible). Did you over- or under-price? Adjust your sense of the market.

This calibration exercise — done across 30-50 jobs — turns pricing from anxious guesswork into reflex. First 5 jobs you'll over-think every number. By job 20, the quote arrives in your head before you finish reading the post.

## Common traps

**"I'm afraid to quote high — they'll go with someone cheaper."** Sometimes they will. That's fine. Cheap clients are usually bad clients. Quote your fair number; the right clients will hire you.

**"I'll discount this one to get the contract."** First contract: maybe, as a deliberate cold-start strategy. After that: rare. Price is a filter.

**"They asked my hourly rate — I should say my profile rate."** No. Tell them your project rate or the effective hourly for the specific scope. Your profile rate is a placeholder, not a promise.

**"They have a $200 budget and the project is worth $800. Should I match their budget?"** Three options: offer a $200 scope (cut 75% of the features), counter with $800 explaining why it's worth it, or skip. Don't do $800 of work for $200.

## Check yourself

1. Why is fixed pricing better than hourly for Claude-powered freelancers?
2. What are "floor," "fair," and "fishing"?
3. What's the response to a client who demands hourly?

## Next lesson

→ [5.6 — The "first 5 jobs" problem and the cold-start playbook](05-06-first-five-jobs.md)
