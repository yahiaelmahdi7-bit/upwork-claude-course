# 9.2 — The monthly tune-up: refreshing your skills, MCPs, and profile

## Why this matters

Tools accumulate cruft. Skills go stale. Profiles get out of sync with what you're actually selling. Left unchecked, you're running with worn-down tools. Once a month, an hour of housekeeping keeps the whole system sharp. This lesson is the checklist.

## What you'll learn

- The 7-item monthly tune-up checklist.
- How to prune skills and MCPs that aren't earning their keep.
- The 3 metrics to track and review monthly.
- When to make bigger structural changes.

## The lesson

### The 7-item checklist

Pick a consistent day each month — first Monday works for most people — and run through these:

1. **Review the dashboard** — last month's numbers (income, applications, hires, conversion).
2. **Prune skills** — any that you haven't used in 30 days? Either kill or rewrite.
3. **Audit MCPs** — any still installed but not used? Remove.
4. **Update CLAUDE.md** (global + active projects) — is anything stale?
5. **Refresh the scout rubric** — any drift between the rubric and your actual gut?
6. **Refresh the Upwork profile** — niche still right? Headline tight? Portfolio current?
7. **Check the financial side** — taxes set aside? Expenses tracked? Subscriptions you don't use?

60-90 minutes total. Same day, every month, no skipping. It's maintenance, not a project.

### Item 1 — Last month's numbers

Three metrics. Don't track more — you'll spend the whole hour making a dashboard instead of fixing what's broken.

- **Revenue** — gross and net after platform fees.
- **Application → response → hire conversion** — "I applied to N, got M responses, landed M' hires." This is your funnel. Track each stage.
- **Average project rate** vs. last month — trending up, flat, or down?

If revenue is up: keep doing what's working. Write down what changed so you can repeat it.

If revenue is flat for 2+ months: something needs to shift. Possible levers: niche, pricing, profile, proposal voice, scout rubric.

If revenue is down: don't panic on a single month. Look at the funnel — where's the drop? Fix that point, not the whole system.

### Item 2 — Pruning skills

List your skills:

```
ls ~/.claude/skills/
```

For each one, three questions:

- **When did I last use it?** (`stat` or just open and check.) If 30+ days: it's a candidate for deletion.
- **Did it actually help when I used it?** If meh: rewrite or delete.
- **Has my workflow changed?** Maybe the skill assumes an old habit you've dropped.

Don't be sentimental. Skills you don't use are clutter that crowds the autocomplete menu and slows down the right skill from surfacing. Delete liberally.

Keep around 5-10 well-honed skills max. Quality beats quantity.

### Item 3 — Auditing MCPs

```
/mcp
```

(In Claude Code, this lists installed MCPs.)

Same questions as skills: still used? Earning its keep?

Common cruft: MCPs you installed to try once and forgot about. Especially anything with auth tokens — those are security debt sitting in your config. Remove what you don't use.

### Item 4 — CLAUDE.md updates

Open your global CLAUDE.md (`~/.claude/CLAUDE.md`). Three checks:

- Is the "About me" still accurate? Changed niches? New tools you now use by default?
- Are the defaults still defaults? Maybe you've shifted from Python to Node, or vice versa.
- Anything new you've been re-explaining in chat that should live here instead?

For active project CLAUDE.md files: same questions, narrower scope. Takes 5 minutes. Prevents a month of repeating yourself.

### Item 5 — Scout rubric refresh

Open your scout's `skills/scout-score.md` (whatever path you chose in Module 6 — e.g. `~/claude-projects/scout/skills/scout-score.md`). Look at the last 30 days of digests:

- Did the scout flag jobs you wouldn't actually apply to? Tighten that dimension.
- Did it skip jobs you wanted? Loosen.
- Is your niche evolving? Update the niche-fit dimension to match where you're moving.

10-15 minutes. Don't rewrite the whole rubric — incremental fixes keep it calibrated without overthinking it.

### Item 6 — Upwork profile refresh

Look at your profile through a fresh lens:

- Has your niche tightened? Update the headline to match.
- Have you shipped new portfolio items? Add them. Demote older or weaker ones.
- Any new skills tested or certifications worth showing?
- Is your rate still in the right zone? ([8.4 — Raising rates](08-04-raising-rates.md) — raise quarterly if you're booking solid.)

15-30 minutes, depending on how much there is to update. Your profile drifts faster than you think.

### Item 7 — Finance check

Four questions:

- Tax set-aside transferred for the month?
- Receipts saved for the month's expenses?
- Any subscriptions you stopped using? Cancel them now, not "next month."
- Any tooling spend that's gotten ahead of revenue? Trim it.

This is the boring one. Do it anyway. Future you will be grateful.

### Bigger structural changes

Most months, you'll run the checklist, make a few tweaks, and you're done. Sometimes the tune-up reveals something bigger:

- **Your niche isn't working** — 3 months of flat or declining revenue. Time for a pivot ([5.3 — Niche selection](05-03-niche-selection.md)).
- **You're burned out** — re-set capacity, raise rates, take a slow week. Don't push through.
- **You're under-pricing badly** — big rate jump and rebuild client base ([8.4 — Raising rates](08-04-raising-rates.md)).
- **You're undiversified** — [8.5 — Diversifying](08-05-diversifying.md) — start the off-Upwork channels.

Don't act on these in a single tune-up session. Note them. Sit on the decision for 2 weeks. Then decide with a clear head.

### The annual review

The monthly tune-up is maintenance. Once a year, do strategy. Pick a consistent anchor — December or your birthday works — and run a longer review:

- Chart all 12 months of numbers — revenue, conversion, rate.
- What changed? What worked? What flopped?
- Set 12-month goals for next year. Make them concrete.
- Pick one big experiment for the year (a new niche, a new channel, a new product).

This is the moment to do bigger thinking. Monthly tune-up is maintenance; annual review is strategy.

## The build step

Today (or first Monday this month), run a full tune-up. Use the 7-item checklist above. Time it: 90 minutes max. Block the calendar so you're not interrupted.

Set a recurring monthly reminder. Same day, every month. Don't skip it — skipping once becomes skipping three times.

## Common traps

- **"I'll skip this month, nothing's changed."** Plenty has changed; you're just not seeing it without the checklist. Run it anyway.
- **"My CLAUDE.md is already perfect."** Probably has 2-3 lines that drifted since last month. Look anyway.
- **"My skills are all useful."** Pick one to delete. Force the prune. You'll feel better afterwards.
- **"I don't want to look at finances."** Look anyway. Avoidance compounds faster than interest.

## Check yourself

1. What are the 7 items in the monthly tune-up?
2. What are the 3 key metrics to track monthly?
3. What's the difference between the monthly tune-up and the annual review?

## Next lesson

→ [9.3 — When to switch from freelance to building your own product](09-03-when-to-build-product.md)
