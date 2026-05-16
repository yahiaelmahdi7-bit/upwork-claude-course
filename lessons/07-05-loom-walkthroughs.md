# 7.5 — Loom walkthroughs that turn delivery into upsell

## Why this matters

A Loom video sent with delivery is the single highest-ROI thing you can do as a freelancer. It takes 5 minutes to record, costs nothing, and converts a "thanks, looks good" review into a "this person is amazing, here's another project" message. Almost no one on Upwork does it. That's the gap you exploit.

## What you'll learn

- The 5-part structure of a delivery Loom.
- The technical setup (free tools, no expensive gear).
- How to record one in under 5 minutes.
- The "upsell-by-accident" technique.
- When NOT to send a Loom.

## The lesson

### Why Looms convert

When a client opens your delivery in writing — "Here's the link, README inside, ping me with questions" — they have to do the work of evaluating it. Open the link. Read the README. Test it. Decide if it's good. That's effort. They might do it later. They might miss what's good. They might find an issue and assume it's a bug instead of by design.

When you send a Loom, you walk them through it. You point out what to look at. You show the working result. You demonstrate edge cases. You explain trade-offs in your voice. They are *along for the ride*. They feel served.

It's the difference between handing someone a package and meeting them at the door with it.

### The 5-part structure

A great delivery Loom is 60-120 seconds. Structure:

**Part 1 (0-10s) — Frame it.**

"Hey [client name], wrapping up the [project]. Quick walkthrough so you can hit the ground running."

Calm tone. Don't apologize. Don't oversell.

**Part 2 (10-30s) — Show the result first.**

Open the live URL / run the script / load the extension. Let them see it work before they hear how it works.

**Part 3 (30-70s) — Walk through the value.**

What does the client care about? Show that. Not the code. Not the architecture. The outcome.

For a landing page: "Here's the hero — straight to the CTA. Scroll down: three benefits. Contact form, sends to your email at hello@acme.com. Mobile..." [shift to phone view] "...everything stacks cleanly."

**Part 4 (70-90s) — Cover the gotchas.**

What might trip them up? Address it before they hit it.

"One thing to know — if you edit the headline, it's in `index.html` line 24. I dropped a comment so it's easy to find. If anything ever breaks, send me a message on Upwork and I'll fix within 24 hours."

**Part 5 (90-120s) — Close with a soft ask.**

"That's it. If everything checks out, just confirm the milestone in Upwork. And if you'd be up for a quick review of the work, would mean a lot. Thanks for the project."

Done. Stop recording.

### Technical setup

**Tool:** Loom (free tier). loom.com.

Or alternatives:

- **CleanShot X** (Mac, paid, $30 once) — beautiful videos, no watermark, easy trimming.
- **QuickTime** (Mac, free) — screen recording, can edit basic trims in Finder.
- **OBS Studio** (free, cross-platform) — overkill for this but rock-solid.

**Webcam:** Optional. Many freelancers do screen-only with voiceover. If you do face-cam: small bubble bottom-right, not full-screen.

**Microphone:** Whatever you have. AirPods or built-in laptop mic is fine. Don't waste money on a fancy mic for 90-second videos.

**Lighting (if face-cam):** Sit facing a window. That's the entire setup. No ring light needed.

### The 5-minute record

Don't script word-for-word. Use a `/loom-script` skill from Lesson 6.6 to generate **bullet points** of what to cover. Read them once. Press record.

If you stumble, don't stop — Loom lets you trim. Get to the end. Then trim 1-2 awkward moments at the start and end. 90% of Looms are usable in the first take if you don't aim for perfect.

If you really stumble: re-record. Total time for the second take is 2 minutes (you know what you're saying).

### A complete 90-second script (use as a starting frame)

Here's an actual Loom script for a delivered project — the Bloom Skincare Shopify→Klaviyo migration from `research/worked-example-client-engagement.md`. Read it out loud. Time yourself. You should land around 80-95 seconds.

> *[0:00, opening on the Vercel project dashboard]*
>
> "Hey Lina, Sam here. Wrapping up the Klaviyo migration — quick walkthrough so you can hit the ground running.
>
> *[clicks to the live deploy URL, then to Klaviyo events tab]*
>
> Here's what changed. Before: Shopify → Zapier → Klaviyo, breaks twice a month. Now: Shopify webhook hits this Vercel function directly, validates the signature, forwards to Klaviyo. No Zapier in the middle. I've been watching it for 48 hours — 437 events, zero misses.
>
> *[switches to Klaviyo, points at the custom event]*
>
> The thing your last freelancer never got working — the cart-abandon-after-discount-code event — is firing here. I tested it against the five scenarios we agreed on, you can see them in the README. All clean.
>
> *[back to the GitHub repo, opens README]*
>
> Two things to know. One: credentials are in Vercel's environment variables — when you rotate the Klaviyo key in six months, the README has the exact steps. Two: if anything ever stops, message me on Upwork and I'll be in there within 24 hours.
>
> If everything checks out, release the final milestone whenever you're ready. And if it was a good experience, a quick review on the contract page would mean a lot. Thanks for the project, Lina."
>
> *[stop recording]*

The structure breakdown:

- 0:00–0:10 — Frame (who, what).
- 0:10–0:30 — Show the result. *Result before code*. The Klaviyo events tab IS the result the client cares about.
- 0:30–1:05 — Walk through value. Names the specific failure mode the client wanted fixed (custom event), shows it works.
- 1:05–1:20 — Cover the gotcha. Where credentials live, how to reach you. *Pre-empts the panic message at 11pm in six months.*
- 1:20–1:35 — Soft ask. Release milestone + review.

You don't have to follow this script word-for-word. Generate yours with the `/loom-script` skill (Lesson 6.6), tweak in your voice, record. Aim for the same shape.

### Where to attach

In your delivery message on Upwork, paste the Loom share URL. Or download the MP4 and attach. Both work.

Don't make the client click 4 layers deep. The Loom should open in the message.

### The "upsell-by-accident" technique

In Part 4 (gotchas), mention an adjacent thing you noticed but didn't include:

> "While building this, noticed your old site doesn't have analytics set up. Wasn't in scope, but if you ever want to wire that up, takes me about an hour."

Or:

> "Saw your contact form on the old site has a typo in the success message. Want me to fix that as a freebie?"

Half of clients will say yes. The yes might be a freebie that costs you 10 min and earns you a stronger relationship. Or it might be a $200 follow-up.

Don't oversell. One mention. Casual. The Loom is about the delivery, not the pitch.

### When NOT to send a Loom

- **Very simple deliverables.** A 2-line copy edit doesn't need a Loom. Just deliver.
- **Repeat clients on rote work.** If you've been doing X for them weekly, they don't need a walkthrough each time.
- **The client has explicitly said "just send the files."** Respect that.

For most first-time deliverables on Upwork? Always Loom.

### A Loom checklist before sending

- [ ] Under 2 minutes? (Cut if not.)
- [ ] Showed the working result first?
- [ ] Walked through the value, not the code?
- [ ] Mentioned at least one gotcha?
- [ ] Closed with a clear next step?
- [ ] No coughing / dog barking / kid yelling in the audio?
- [ ] Loom URL works (test it in incognito tab)?

If yes to all, send.

## The build step

For your most polished portfolio project (Module 4), record a 60-90 second Loom following the structure above. Be your real self — that's the point.

Upload to Loom. Get the share URL. Add it to that project's portfolio page (Lesson 4.6).

You now have a public reference of what a great Loom looks like. Use the same structure for client deliveries.

## Common traps

- **"My voice sounds weird on recording."** Everyone's voice sounds weird to them. Clients don't care. Send anyway.
- **"I'm not articulate enough."** First three Looms feel awkward. The 10th feels natural. Push through.
- **"What if I make a mistake in the recording?"** Loom has trim. Use it. Or just narrate over: "Whoops, let me show that again." Clients love when you're human.
- **"Looms feel salesy."** They don't, when they're brief and useful. Bad Looms (long, full of plugs, scripted) feel salesy. Yours won't be.

## Check yourself

1. What's the 5-part structure of a delivery Loom?
2. What goes in Part 4 (gotchas)?
3. When would you skip the Loom?

## Next lesson

→ [7.6 — Asking for the review, the referral, and the next job](07-06-review-and-referral.md)
