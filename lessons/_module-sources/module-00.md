# 0.1 — Why this course exists & what AI actually is

## Why this matters

You probably think you already get AI. You've used ChatGPT. Maybe you've asked it to write an email, summarize a PDF, or help with homework. That experience is going to actively hurt you in this course unless we reset it first, because **the way 99% of people use ChatGPT is the equivalent of buying a Ferrari and using it as a coffee table.**

Here's the gap: most people use AI as a **search engine you can talk to**. The people making real money from AI use it as a **machine that does work for them while they sleep**. Those are not the same thing. This course is going to drag you from the first one to the second one.

## What you'll learn in this lesson

- What an LLM (Large Language Model) actually is, in one paragraph.
- Why ChatGPT-style usage hits a ceiling fast.
- The three levels of AI users — and which one earns income.
- Why we're using Claude, not ChatGPT, for this course.
- Why Upwork specifically is the right starting point.

## The lesson

### What is an LLM, really?

A Large Language Model is a giant statistical prediction machine. You give it text, and it predicts what text should come next, one piece (called a "token") at a time. That's it. There's no magic. There's no consciousness. There's no understanding in the way you and I understand things.

But here's the thing: when you train this prediction machine on basically the entire internet, all the books ever written, all the code ever pushed to GitHub, and millions of conversations — it gets *really* good at predicting what a knowledgeable human would say next. Good enough that it can write code, summarize legal documents, design websites, debug your scripts, and explain quantum mechanics. Not because it "knows" any of this, but because it has seen so many patterns that it can produce convincing, useful, and often correct output.

**Why this matters for you:** because the model has no idea what you actually want, the quality of its output is entirely determined by **what you put in.** Garbage in, garbage out is the iron law of working with these things. The whole game is about learning how to put excellent stuff in.

### The three levels of AI users

**Level 1 — The Asker.** Types questions into ChatGPT like Google. Gets useful answers sometimes. Hits a ceiling at about $0/year in extra income. This is where 95% of people live.

**Level 2 — The Prompter.** Has learned a few prompt tricks ("act as a...", "step by step...", "you are an expert..."). Uses AI to write emails faster, polish their resume, brainstorm ideas. Saves an hour a week. Maybe makes a few hundred dollars on a side hustle. This is where 4% of people live.

**Level 3 — The Operator.** Treats AI as a junior employee that runs on their computer 24/7. Gives it tools (files, the internet, APIs). Builds reusable workflows (skills). Schedules autonomous loops. Ships actual software for clients. Charges $50-$500/hr for the result. This is where the money is. This is where you're going.

The distance from Level 1 to Level 3 is not technical talent. It's mostly knowing **what is even possible.** That's what this course gives you.

### Why Claude, not ChatGPT?

ChatGPT is excellent at conversation. Claude is excellent at **getting work done.** The Claude Code tool — which we install in Lesson 0.5 — is a terminal app that lets Claude read your files, edit your files, run commands on your computer, and check its own work. There is no equivalent ChatGPT experience that is as deeply integrated with actually building things.

There are also practical reasons: Claude tends to push back when you're wrong (instead of agreeing with everything you say), it writes cleaner code, it follows instructions more carefully, and the Anthropic team has shipped tools specifically aimed at the use case we care about: shipping real software in a real terminal.

Could you do some of this with ChatGPT? Yes. Will you ship faster, cleaner, and with fewer headaches on Claude? Also yes. We're going to use the right tool for the job.

### What the data says (briefly)

You're not joining a dying market. You're joining a specific cohort inside it.

- **31% of skilled freelancers now identify as "AI-Enabled"** — they market themselves explicitly as human-plus-AI. This segment is *growing* even as old-school freelance income contracts.
- **54% of skilled freelancers report advanced AI proficiency**, vs. 38% of full-time employees. Freelancers are pulling ahead of corporate workers on tool fluency.
- **~90% of freelancers using AI report it as a net positive** for their work. Compare to corporate AI adopters, where 88% of top users report burnout. Same tools, different relationship — autonomy seems to matter.
- **The "utility threshold" for AI tooling crossed in 2026.** Studies showed AI causing a 19% *slowdown* for experienced developers in early 2025, then flipping to a 4–18% *speedup* by early 2026. For beginners, the tools were already net-positive earlier — but the timing window for sophisticated work is opening now.

The full source notes are in [`research/module-0-sources.md`](../research/module-0-sources.md). You can skip them. But if you ever wonder "is this hype or real," that file has the receipts.

### Why Upwork?

Three reasons:

1. **It's a search engine for clients.** Every minute of every day, real businesses are typing "I need someone to build X" into Upwork. You don't have to find them. You just have to be there when they search.
2. **The bar is set by old-world freelancers.** Most people on Upwork are still building things by hand. A Claude-powered freelancer can deliver in a day what a non-AI freelancer delivers in a week. You will look like a wizard. You will charge accordingly.
3. **No portfolio? No problem.** Upwork rewards activity and reviews. Five small jobs at $50 each gets you a profile that bigger clients trust. We're going to use that to your advantage.

We're not stopping at Upwork forever — Module 8 covers what comes after — but it's the fastest path from $0 to "I'm making real money from AI" that exists today.

## The build step

No code yet. Two things:

1. **Open a fresh document** (Notes, Word, Google Docs — doesn't matter) and write down, in your own words, what an LLM is. One paragraph. The act of saying it back is how it sticks. You will refer back to this in Lesson 1.1.
2. **Make a list of 10 things you've used ChatGPT for in the past month.** Be honest. Don't curate it. The goal is to see your current usage pattern. By Lesson 1.4 you'll look at this list and see how primitive it was.

## Common traps

- **"I already know AI."** Almost guaranteed you don't, in the way this course defines it. The first three modules feel slow if you're confident. Do them anyway.
- **"I'm not technical."** This course assumes you're not. The "code" you'll see is mostly text files, configuration, and short scripts that Claude writes for you. You are the operator, not the developer.
- **"ChatGPT can do all of this."** No. It really can't. Especially the agent and Upwork-scouting parts. Trust the process.

## Check yourself

1. In one sentence, what is an LLM?
2. What's the difference between a Level 2 Prompter and a Level 3 Operator?
3. Why does the quality of an LLM's output depend so heavily on what you put in?

If you can't answer all three, re-read this lesson. Don't move on. This is the foundation.

## Next lesson

→ [0.2 — ChatGPT vs Claude vs Claude Code: three different products, three different jobs](00-02-chatgpt-vs-claude-vs-claude-code.md)
# 0.2 — ChatGPT vs Claude vs Claude Code: three different products, three different jobs

## Why this matters

If you don't get the distinction between these three things, you'll spend the next year using Claude.ai (the website) and wondering why people on Twitter are building entire startups overnight. They're not using the website. They're using **Claude Code**, which is a totally different beast. By the end of this lesson you'll never confuse these three again — and that confusion is the single biggest reason most beginners stay stuck at "AI for emails."

## What you'll learn

- What Claude.ai (the website) is good for.
- What ChatGPT is good for — and where it loses.
- What Claude Code is and why it's the real income tool.
- A simple rule for picking which one to use.

## The lesson

### ChatGPT (chat.openai.com)

This is the OpenAI chatbot. You type, it answers. It can write emails, summarize text, generate ideas, write basic code, look at images, and search the web. It's a great consumer product.

**Strengths:** broad knowledge, friendly UI, good for casual research and writing.

**Weaknesses for income work:** it cannot reliably edit your computer's files, it cannot run a workflow that you set up once and forget, and it tends to hallucinate confidently when it doesn't know something (it agrees with you too much). When you ask it to build something complex, it produces a long answer in chat and then you're stuck copy-pasting code out of it like an animal. That's not a workflow. That's a chore.

**Use it for:** quick lookups, casual writing, brainstorming. We're not going to use ChatGPT in this course.

### Claude.ai (the website)

This is Anthropic's chatbot. It's similar in feel to ChatGPT, but with different strengths:

- It's noticeably better at following long, detailed instructions.
- It pushes back when you're wrong instead of just agreeing with you.
- It writes cleaner code and longer outputs without losing the plot.
- It has a feature called **Projects** (folders of conversations + reference files) and **Artifacts** (a side panel that renders code, documents, and websites live).

**Use it for:** writing, planning, designing in the browser, conversations where you don't want to install anything. Good for when you're on your phone or someone else's computer.

**Weaknesses:** still a chatbot. Can't touch your files. Can't run commands. Can't loop. Can't be scheduled. You're still copy-pasting at the end of the day.

### Claude Code (the terminal tool)

Here's where the game actually changes.

**Claude Code is Claude installed as a program on your computer.** You open your terminal, type `claude`, and you get a chat interface — but this Claude can:

- Read and edit any file on your computer.
- Run terminal commands (like installing software, starting servers, running scripts).
- Use a web browser through automation.
- Connect to external services like Gmail, Notion, Figma, Stripe, your database — through something called MCP (we cover this in Module 3).
- Run autonomous loops while you sleep.
- Be customized with **skills** (reusable prompt templates you trigger with slash commands).

In other words: Claude Code is not a chatbot. **Claude Code is a junior engineer who lives on your laptop.**

This is the tool we're going to use for 95% of this course. It's also the tool that almost no one on Upwork is using yet, which is exactly why this is a window of opportunity.

> **Real-world example:** A client posts a $500 job: "Take a CSV of leads, look up each company's website, find the founder's email, and put it all in a Google Sheet." A ChatGPT user might do this manually — 6 hours of copy-paste, $83/hour effective rate. A Claude Code user spends 20 minutes writing a script that does it once, then runs it for the next 50 clients who post similar jobs.

### The rule for picking which to use

- **Quick chat, idea, or question?** → Claude.ai website (or ChatGPT if you already have a subscription).
- **Need to build, edit files, run something, or automate?** → Claude Code.
- **Building a portfolio piece or doing a client job?** → Claude Code, always.

That's it. From this point on in the course, assume "Claude" means Claude Code unless we say otherwise.

## The build step

No install yet (that's 0.5). Two things:

1. **Go look at Claude Code's official page** at `https://claude.com/claude-code` and skim it. Just get a sense that it exists.
2. **Open your terminal once.** On Mac: press `Cmd+Space`, type "Terminal", press Enter. On Windows: press the Windows key, type "PowerShell", press Enter. On Linux: press `Ctrl+Alt+T` (or find "Terminal" in your app menu). Look at the window. Type the word `whoami` and press Enter. It prints your username. **Close the window.** Congratulations, you've used the terminal. It's no longer a mystery.

## Common traps

- **"I'll just use the website, it's easier."** It's not. The website is fine for chat, but as soon as you try to do real work, you'll be spending more time copy-pasting than thinking. Claude Code removes that friction entirely.
- **"Aren't these the same model under the hood?"** Roughly yes — but the tool around the model is what makes the difference. A great chef with a steak knife is impressive. A great chef with a full kitchen ships restaurants.
- **"I don't want to install things."** Module 0.5 walks you through it. It takes 10 minutes. Get over it.

## Check yourself

1. What can Claude Code do that Claude.ai cannot?
2. When would you use Claude.ai instead of Claude Code?
3. Why is Claude Code the right tool for Upwork work?

## Next lesson

→ [0.3 — The money math: what Upwork freelancers using Claude actually earn](00-03-the-money-math.md)
# 0.3 — The money math: what Upwork freelancers using Claude actually earn

## Why this matters

You need to know what you're aiming at and what's realistic. Most "make money with AI" content is either delusional ("$10k/month month one!") or pessimistic ("AI is taking your job, doomer doomer"). Both are noise. The actual range: a competent Claude operator on Upwork can clear $2k-$8k/month within 3-6 months of disciplined work, and the ceiling is much higher than that if you're willing to keep leveling up. Let's break it down.

## What you'll learn

- The 3 stages every Upwork freelancer goes through, with realistic income ranges.
- How Upwork takes its cut (and why this affects your pricing).
- What "1 hour of Claude time" actually delivers vs. an hour of manual work.
- Why your first few jobs will be underpaid — and why that's correct strategy.
- The math of one $300 contract a week vs. one $3,000 contract a month.

## The lesson

### The three stages

**Stage 1 — Cold start (months 0-2).** You have no profile, no reviews, no portfolio. Goal: land your first 5 jobs at any reasonable rate, even if it feels low. Realistic income: **$300-$1,500 total over 2 months.** The point is not the money. The point is the 5 five-star reviews.

**Stage 2 — Momentum (months 2-6).** You have 5+ reviews. Upwork's algorithm starts showing your profile to better clients. You can start charging real rates. You're delivering Claude-built work that would have taken a non-AI freelancer 3x longer. Realistic income: **$2,000-$6,000/month** if you're treating it like a part-time job (15-20 hours/week of actual focused effort).

**Stage 3 — Established (months 6+).** You have 20+ reviews, a clear niche, repeat clients, possibly retainers. You're picking jobs, not begging for them. Realistic income: **$5,000-$15,000/month** if you keep at it. The top 1% goes much higher — but that involves productizing, hiring help, or going independent, which is Module 8 territory.

**The honest disclaimer:** these are realistic ranges for someone who treats this seriously. Someone who logs in twice a week and sends three lazy proposals will make $0. The course teaches the work; the discipline is on you.

### How Upwork takes its cut

Upwork charges a flat **10% service fee** on freelancer earnings (this was 20% on small contracts as of 2023, then reduced; it changes periodically — check Upwork's pricing page when you read this). They also charge for **Connects**, which are tokens you spend to apply to jobs. We cover Connects in detail in Lesson 5.7.

**Practical implication:** when you quote $500, you net $450 before any other costs. Don't forget this when pricing. We bake it into the pricing lesson (5.5).

### The cost-arbitrage you're sitting in (this is the whole game)

The research on AI's labor-market impact found something specific and important: **companies most exposed to AI have substituted at a rate of roughly $1 in reduced freelance spend for every $0.03–$0.30 spent on AI.** That's a 3x to 25x cost arbitrage between what the client *used to* pay and what AI now costs to deliver the same outcome.

The naive read of that statistic is "AI is killing freelancers." The actual read is that the dollars in the middle — between client savings and raw AI cost — are up for grabs. Whoever can convert AI capability into a delivered client outcome captures that margin.

So the price spectrum on a typical job looks like:

- **What an old-school freelancer charged (2023):** $400.
- **What pure AI costs to actually do the work (2026):** $15–$130.
- **What an AI-enabled freelancer can charge (2026):** $200–$400. Client still saves vs. the old freelancer. You collect margin. AI does the work. Three winners.

This is the entire economic basis of the course. The client doesn't know or care that Claude did 70% of it. They care that you delivered a great result for the price and timeline you promised, faster than the old-school alternative would have.

### The shift is already happening — at scale

Between Q4 2021 and Q3 2025, business spend allocation moved dramatically:

- **Freelance marketplaces** (Upwork, Fiverr, etc.): share of total business spend fell from **0.66% to 0.14%**.
- **AI model providers** (Anthropic, OpenAI, etc.): rose to **nearly 3%** — roughly 20x the freelance line.
- **Over half of businesses** that used freelancers in 2022 have stopped entirely.
- The firms that *used to spend the most on freelance work* have moved to AI the *fastest*.

The people losing in this shift are old-school freelancers who never picked up the tools. The people winning are the AI-enabled cohort positioned in the middle of the arbitrage. The course is designed to put you in that cohort.

### The skill-compression effect (why beginners catch up fast)

The single most important finding for a beginner: **AI delivers disproportionately larger productivity gains to less-experienced workers.**

Across studies:

- Customer support: 14% gain overall, **35% for new hires**, near-zero for veterans.
- Consulting (BCG): **35–43% improvement for junior consultants** with AI.
- Software development, writing, support combined: 15–50% reduction in task time, with the larger gains landing on the less-experienced workers.

Translation: AI compresses the skill gap. A junior freelancer with AI can deliver work that previously required 5–10 years of experience to produce. The old "ten years to be hireable" moat shrinks dramatically.

This is the reason a complete beginner can be earning real money in 6 months. Without AI, that timeline isn't realistic. With AI, it's the baseline expectation if you do the work in this course.

### Why your first jobs will be underpaid (and why that's right)

Your first 5 jobs exist to do one thing: get 5 five-star reviews. That's it. Take jobs at $50-$150 if you have to. Deliver them at $500 quality. Over-deliver. Send a screen recording walking through what you built. Ask politely for a review.

Why? Because Upwork's algorithm is a flywheel. No reviews = no visibility. 5 great reviews = the algorithm starts showing your profile to clients who post $500 jobs. 20 great reviews = clients who post $2,000 jobs see you in their search results. Each review compounds.

The dollar value of the first 5 jobs is irrelevant. The reputation they buy you is everything.

### The math: small jobs vs. big jobs

Let's compare two paths.

**Path A: Volume.** One $300 job per week. 4 jobs/month. **$1,200/month gross, $1,080 after Upwork fees.** Plus: many reviews, many touchpoints, many chances to land a recurring client.

**Path B: Single big.** One $3,000 job per month. **$2,700 after fees.** Plus: only one review per month, all eggs in one basket.

In Stage 1 and early Stage 2, **Path A wins for reputation building** even though Path B looks more lucrative. Once you're established, you'll mix them — but knowing this math up front means you won't reject small jobs in the wrong stage.

### The actual ceiling

Top Upwork freelancers in technical niches clear **$200-$400/hr** and book $20k-$50k/month. They got there by:

1. Specializing into a narrow niche.
2. Productizing 2-3 services with fixed pricing.
3. Building a referral network outside Upwork.
4. Working on retainers, not one-off projects.

This is all covered in Module 8. The point is: the ceiling is higher than your day-job salary. By a lot.

## The build step

1. **Open Upwork's freelancer pricing page** (search "Upwork freelancer service fees") and screenshot it. Save it. You're going to refer to it when pricing your first jobs.
2. **Set a realistic income goal for month 1, month 3, and month 6.** Write it down. We'll revisit it. Don't write "$10k/month month one." Write something achievable like "$500 by end of month 1, $2,000 by end of month 3, $5,000 by end of month 6." Aim slightly above what feels comfortable.

## Common traps

- **The "$10k/month overnight" trap.** Anyone promising this is selling a course (a worse one than this). Realistic ramp is 3-6 months of consistent effort.
- **The "race to the bottom" trap.** Don't try to underbid the $5/hr offshore freelancers. You can't win that game and you don't want to. Win on *speed of delivery* and *quality of result*.
- **The "I need to charge $200/hr from day one" trap.** Your reputation is worth more than your first month's rate. Build the reputation, then the rates follow.

## Check yourself

1. What's the realistic income range in Stage 2 (months 2-6)?
2. Why does Upwork's algorithm reward your first 5 reviews so heavily?
3. What's your edge over a non-AI freelancer competing for the same job?

## Next lesson

→ [0.4 — Accounts and money you need before starting](00-04-accounts-and-costs.md)
# 0.4 — Accounts and money you need before starting

## Why this matters

Nobody wants to do homework in lesson four, but here we are. Set these accounts up now or you'll hit friction at install (Lesson 0.5) and again when you build your Upwork profile (5.2). Five accounts total. Four are free. The fifth — Claude Max 5x — costs $100/month and pays for itself with one small job.

## What you'll learn

- The exact accounts to create and why each one matters.
- What it costs to run as a Claude-powered Upwork freelancer.
- Why we recommend Claude Max 5x as the baseline.
- What you absolutely don't need yet (resist the urge to over-tool).

## The lesson

### The 5 accounts you need

**1. Anthropic account → Claude Max 5x subscription.** This is the only one that costs real money. Sign up at `claude.com`, then upgrade to **Claude Max 5x** (~$100/month). 

Why Max 5x specifically? It includes generous Claude Code usage on top of web Claude — "5x" means roughly 5x the usage limits of the entry Pro tier, which is what you need for daily building. One small Upwork job pays for the whole month. You can downgrade or cancel any time.

Pro tier ($20/mo) works as a stop-gap if Max is genuinely out of budget, but you'll hit limits often. This course is designed around Max 5x, so if you start on Pro, plan to upgrade in week two when you see what you're missing.

**2. Upwork freelancer account.** Free to create. Go to `upwork.com`, choose "Apply as a freelancer." You'll need a phone number, email, and ID for verification. Don't fill out the profile yet — Module 5 walks you through doing it right so you don't tank your visibility before you've even started. Just create the bare account.

**3. GitHub account.** Free. Sign up at `github.com`. You'll use this to store the code Claude writes (so you don't lose it), receive the scout-agent repo we'll hand you in Module 6, and show clients a tidy portfolio link. Even if you've never touched git, you'll learn the basics in 2.6.

**4. Stripe account (or Payoneer / Wise) for receiving Upwork payouts.** Upwork pays out through several methods. The simplest in most countries is direct bank transfer; in some you'll want Payoneer or Wise. Don't worry about this until you've landed your first job — Upwork walks you through it then. Note this exists. Don't set it up yet.

**5. Google account.** Free, and you probably already have one. You'll use Gmail for client communication and Google Drive for delivering files. We'll also use Google Sheets in some projects. Check you have the password before moving on.

### What it costs to run

**Minimum viable monthly cost:**

- Claude Max 5x — $100
- Upwork Connects (job application credits) — $0-$30/month depending on activity
- Domain for your portfolio site — $1/month (annual $12 domain)
- **Total: ~$100-$130/month.**

**When you scale up (months 3+):**

- Claude Max 5x stays at $100, or upgrade to Max 20x ($200) if you're running parallel agents heavily.
- Anthropic API credits — $20-$50/month for the scout agent's autonomous runs (Module 6).
- Optional: Cursor, Lovable, or other AI tools — $20-$50 each. You don't need any of these. Claude Code does the same things.
- Optional: Notion ($10), Linear ($10), 1Password ($3) — productivity stack. Not required.
- **Realistic ongoing: $150-$250/month.**

This is a profitable business with a tiny operating budget. A single $400 Upwork job covers two to three months of tooling. Compare that to the capital you'd need for almost any other side business.

### Why we say Max 5x, not Pro or Max 20x

Pro ($20/mo) is fine for casual chat, but it'll frustrate you the first time you run a Claude Code session for an hour and hit the wall. Max 5x ($100/mo) is the sweet spot for a serious solo freelancer — plenty of headroom for daily building, the scout agent, and overnight loops. Max 20x ($200/mo) makes sense once you're running multiple projects in parallel or hammering Ralph loops, but save that upgrade for month three or later when income is flowing.

If money is genuinely tight, start on Pro and plan to upgrade in week two once you see what you're missing. Just know the course assumes Max 5x.

### What you don't need yet

Resist the urge to buy:

- **Cursor / Windsurf / other AI IDEs.** Claude Code is enough. Adding another tool fragments your workflow and doesn't make you faster.
- **A new laptop.** Whatever you have works. If it runs a browser and a terminal, you're fine.
- **A course bundle from a Twitter influencer.** You're already in one. Don't dilute your focus.
- **Multiple LLM subscriptions (ChatGPT Plus + Claude + Gemini).** Pick one. We're picking Claude. Splitting attention across three chat interfaces doesn't make you three times smarter.
- **Paid "Upwork bidding bot" services.** We're building our own scout in Module 6. Free, better, yours.

## The build step

Spend the next 30 minutes creating these accounts. Just the bare account — don't fill anything out yet. You're setting up infrastructure, not branding yourself.

- [ ] Anthropic — Claude Max 5x subscription active.
- [ ] Upwork — account created, email + phone verified.
- [ ] GitHub — account created.
- [ ] Google — confirm you have one and know the password.
- [ ] Stripe / Payoneer / Wise — skip for now, just know it'll be needed later.

When the first four are done (payment processor comes later), you're ready for Lesson 0.5.

## Common traps

**"I'll save money by skipping Claude Max."** False economy. The course's productivity assumptions break on the free tier. Spend the $100; make $400 back in your first Upwork job. Penny-wise, pound-foolish.

**"I'll start the Upwork profile now while I'm here."** Don't. You'll do it wrong without Lesson 5.2, and a half-finished profile will tank your visibility for weeks. Upwork's algorithm treats incomplete profiles like spam. Wait.

**"I don't have a phone for Upwork verification."** You can use a Google Voice number or a cheap prepaid SIM. Don't let this block you — the entire rest of the course depends on clearing this step.

## Check yourself

1. What's the only paid account you need to start?
2. Why are we waiting on the Upwork profile?
3. What's the realistic monthly cost in your first month?

## Next lesson

→ [0.5 — Installing Claude Code on Mac or Windows](00-05-install-claude-code.md)
# 0.5 — Installing Claude Code on Mac or Windows

## Why this matters

This is the lesson where it stops being theory. By the end of this lesson, you have Claude Code running on your computer, logged into your Anthropic account, ready to build things. Take it slow. Read each step before you do it. There's no rush.

## What you'll learn

- The 2026 install paths for Claude Code (native installer is now the recommended default — no Node.js required).
- Mac, Windows (3 options), and Linux paths.
- How to log in and confirm it works.
- The CLI flags worth knowing on day 1.
- What to do if something breaks.

## The lesson

As of 2026, Anthropic ships a **native installer** for Claude Code — no Node.js required, auto-updates in the background. The old npm-package path still works, but you don't want it unless you have a specific reason.

The authoritative source is `code.claude.com/docs/en/quickstart`. If anything below drifts, that page wins.

---

### Path A: macOS

**Open Terminal.** `Cmd+Space`, type "Terminal", press Enter.

**Option A1 — Native installer (recommended).** One command:

```
curl -fsSL https://claude.ai/install.sh | bash
```

This installs the `claude` binary and sets it up to auto-update. No Homebrew or Node.js needed.

**Option A2 — Homebrew (if you already use Homebrew).**

```
brew install --cask claude-code
```

Two casks exist: `claude-code` (stable channel, ~week behind, skips releases with major regressions) and `claude-code@latest` (latest channel, ships immediately). For most users, `claude-code` is right. Homebrew installs do NOT auto-update — run `brew upgrade claude-code` periodically.

**First run:**

```
claude
```

It will ask you to log in. Type `/login` if not prompted automatically. A browser opens; you approve with the same Anthropic account that has your Max subscription. Back in the terminal, you'll see the Claude Code welcome screen.

---

### Path B: Windows

You now have three options, and WSL is no longer required. Pick whichever feels most natural.

**Option B1 — Native installer in PowerShell (recommended).**

Open PowerShell. Run:

```
irm https://claude.ai/install.ps1 | iex
```

That's it. The installer sets up `claude` and auto-updates it. **Recommended:** also install [Git for Windows](https://git-scm.com/downloads/win) so Claude Code can use Bash for shell operations. If Git for Windows isn't installed, Claude Code falls back to PowerShell as the shell.

**Option B2 — WinGet.**

```
winget install Anthropic.ClaudeCode
```

(WinGet installs don't auto-update; run `winget upgrade Anthropic.ClaudeCode` periodically.)

**Option B3 — WSL2 (the old recommended path, still works).**

If you already use WSL2 or you want a fully Linux-style dev environment:

```
wsl --install
```

Then inside Ubuntu:

```
curl -fsSL https://claude.ai/install.sh | bash
```

WSL is still a great choice if you'll be doing a lot of Linux-shell work (which most of the scout/scraper projects in this course assume). Native Windows works fine too — pick what suits you.

**First run** (any path):

```
claude
```

Log in via `/login` when prompted. Browser opens, approve, you're in.

---

### Path C: Linux

If you're on Linux you probably already know what you're doing. Native installer:

```
curl -fsSL https://claude.ai/install.sh | bash
```

Or with `apt`, `dnf`, or `apk` (Debian, Fedora, RHEL, Alpine) — see the [setup docs](https://code.claude.com/docs/en/setup) for the specific package manager commands.

---

### What you should see

After login, your terminal shows the Claude Code welcome screen with your session info and recent conversations. Type `/help` to see all commands. Type `hi` and press Enter to get a first response. That's it — you're running Claude Code locally.

A few CLI flags worth knowing now (you don't need to memorize these):

- `claude -p "your question"` — one-off query, prints the answer, exits. Useful in scripts (the scout agent uses this).
- `claude -c` — continue the most recent conversation in the current directory.
- `claude -r` — resume a specific past conversation (interactive picker).
- `/exit` or `Ctrl+C` twice to leave Claude Code.

## The build step

Get Claude Code installed and running. Confirm by typing `hi` and getting a response. Then type `/exit` to leave. That's the whole build step.

You don't need to do anything else with it yet — Lesson 0.6 is your first real conversation.

## Common traps

- **"`claude` command not found" after install.** Close and reopen your terminal so the shell picks up the new `PATH` entry.
- **Native installer asks for permissions you don't want to grant.** Read the script first: `curl -fsSL https://claude.ai/install.sh -o install.sh`, open `install.sh`, review, then run `bash install.sh`. The maintainer's reputation for safety is solid but verifying yourself is free.
- **PowerShell vs. CMD confusion on Windows.** If you see `'irm' is not recognized`, you're in CMD, not PowerShell — switch. If you see `The token '&&' is not a valid statement separator`, you're in PowerShell when CMD was expected — switch the other way. Your prompt shows `PS C:\` for PowerShell, plain `C:\` for CMD.
- **Login won't complete in the browser.** Make sure you're logged into the right Anthropic account in your browser (the one with the Max 5x subscription). Log out of any other AI accounts in that browser if there's confusion.
- **"I want to use Cursor / VS Code instead."** Claude Code is also available as a VS Code or JetBrains extension. Both use the same underlying tool. For this course we teach the terminal CLI because it's the most flexible and the scout-agent code uses it directly. You can add IDE integration later if you want both.
- **"My company blocks `curl | bash`."** Use Homebrew (Mac), WinGet (Windows), or apt/dnf/apk (Linux) instead.

## Check yourself

1. What's the command to start Claude Code?
2. What's the command to exit it?
3. What's the difference between the native installer (auto-updating) and a package-manager install (manual updates)?

## Next lesson

→ [0.6 — Your first conversation with Claude Code](00-06-first-conversation.md)
# 0.6 — Your first conversation with Claude Code

## Why this matters

You've installed it. Now you need the muscle memory of *using* it. This lesson is short and 100% hands-on — by the end, you'll have created a project folder, had a real conversation, and watched Claude write its first file on your computer. This is the moment "AI" stops being a thing you read about and becomes a thing you use to build stuff.

## What you'll learn

- How to create a project folder and start Claude Code inside it.
- The two most important UI conventions of Claude Code.
- How to give Claude permission to do things.
- What it feels like when Claude writes its first file for you.

## The lesson

### Step 1 — Make a project folder

Every Claude Code session lives inside a folder on your computer. That folder is the "project." Claude will only see and edit files inside that folder (unless you give it broader access). This is a safety boundary — Claude can't accidentally mess with your Documents folder or system files.

Open your terminal and run:

**Mac:**
```
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
```

**Windows (WSL Ubuntu):**
```
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
```

**Windows (PowerShell, native install):**
```
mkdir $HOME\claude-projects\first-project
cd $HOME\claude-projects\first-project
```

(Once you're inside WSL Ubuntu, Mac and WSL commands are basically the same. PowerShell uses Windows-style paths but the idea is identical.)

`mkdir -p` creates the folder. `cd` "changes directory" into it. Your terminal prompt should now show `first-project` somewhere in it — that's how you know you're inside.

### Step 2 — Start Claude Code in this folder

```
claude
```

That's it. One word, press Enter. Claude Code starts and treats the folder you're in as the project root. Everything Claude reads, writes, or edits in this session lives inside this folder.

### Step 3 — Have your first real conversation

Type this into the Claude Code prompt and press Enter:

```
Hi Claude. I'm doing a course on Claude Code. Can you create a file called hello.txt in this folder, with a one-paragraph message welcoming me to my new freelance career? Make it warm and a little funny.
```

Claude will respond, then propose to create the file. It'll show you exactly what it's about to write. Press Enter (or "y") to approve.

The file is now on your computer. Not in the cloud, not in a chat history — on your actual machine.

To check: open a new terminal tab, type `cat hello.txt` (Mac/WSL) or open the folder in your file manager. The file exists. Claude put it there.

**This is the entire game.** From now on, you're going to be giving Claude tasks like "build me a landing page" or "write a Python script that scrapes this site" — and Claude will create, edit, and run real files. Same mechanic, way bigger ambitions.

### Step 4 — Two UI things to know

**Permission prompts.** Whenever Claude wants to do something potentially impactful (create/edit a file, run a command, fetch a URL), it asks you first. You'll see prompts like:

- "Create file `hello.txt`?" — press Enter to approve.
- "Run command `npm install`?" — press Enter to approve.

There's also a mode that auto-approves stuff so you don't have to keep pressing Enter. We cover that in Lesson 2.5 (Permission Modes). For now, the manual approval is good — it's training you to actually *read* what Claude wants to do before it does it.

**Slash commands.** Anything you type starting with `/` is a command, not a message. The big ones:

- `/help` — shows you all available commands.
- `/exit` — exits Claude Code.
- `/clear` — clears the conversation and starts fresh (more on this in 1.4).
- `/init` — creates a CLAUDE.md file (more on this in 2.4).

Try `/help` now. Skim what's there. Don't memorize — you'll learn them by use.

### Step 5 — Exit cleanly

When you're done playing around:

```
/exit
```

Or `Ctrl+C` twice. That's it.

## The build step

Do exactly what's described above. Create the folder. Run Claude. Ask it to create `hello.txt`. Approve. Confirm the file exists. That's the baseline.

Then, for bonus practice, try this:

```
Now create a second file called myself.md. Inside, write a profile of me based on what you know so far: I'm taking a course to start freelancing on Upwork using Claude. I'm new to AI and coding. Make a few guesses about what I want to learn and what I'm afraid of. Don't be too generic.
```

Read what it writes. Edit the prompt if it misses the mark. **This is your first taste of how Claude treats you like a collaborator, not a search engine.** It's making inferences about you based on context — that's what makes it useful for client work later.

## Common traps

- **"Claude can't see files I created outside this folder."** Correct. By design. The folder is the project root. If you want it to see something else, copy that file into the folder or start Claude from the parent folder next time. Don't fight the boundary — use it.
- **"I approved a command and now something weird is happening."** `Ctrl+C` interrupts whatever Claude is doing. You can always stop it mid-stream. Claude doesn't run away from you.
- **"It's slow."** Sometimes the first response in a session takes 5-10 seconds while Claude loads the project. Subsequent responses are faster. If it's *really* slow every time, your internet might be the bottleneck, not Claude.
- **"I want to be on Mac/Windows but I keep mixing up the terminals."** Pick one terminal app and stick with it. Confusion comes from switching between PowerShell, CMD, and WSL randomly. Pick WSL Ubuntu on Windows; pick the default Terminal on Mac. Stop switching.

## Check yourself

1. How does Claude Code know which folder is "your project"?
2. What's the difference between a slash command and a regular message?
3. What did you ask Claude to create in this lesson, and where did it save it?

## Next lesson

→ Module 1 begins: [1.1 — Mental model: Claude is not Google](01-01-mental-model.md)
