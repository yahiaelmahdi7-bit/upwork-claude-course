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

> **Real-world example:** A client posts a $500 job: "Take a CSV of leads, look up each company's website, find the founder's email, and put it all in a Google Sheet." A ChatGPT user might do this manually — 6 hours of copy-paste. A Claude Code user spends 20 minutes writing a script that does it once. Both collect $500, but the Claude Code user just created a reusable asset they can run for the next 50 clients who post similar jobs.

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
