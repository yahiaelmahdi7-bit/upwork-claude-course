const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Module-CzOoMviC.js","assets/markdown-BnuBSmm9.js","assets/react-wPf_asOs.js","assets/progress-DufYVvO2.js","assets/lessonVideos-BANzuVFC.js","assets/search-DigTKvvb.js","assets/Lesson--_kqoi6k.js","assets/Watch-BETvEwW6.js","assets/FlashcardsPage-Bqel-Uoz.js","assets/Examples-DFNwLP4h.js","assets/ModulesIndex-DGFrN9pp.js","assets/NotFound-OTQXqTyF.js","assets/Progress-NFwJiXGW.js"])))=>i.map(i=>d[i]);
import{j as n}from"./markdown-BnuBSmm9.js";import{r as X,d,e as Z,L as v,u as F,N as ee,b as ne,a as f,R as te,B as oe}from"./react-wPf_asOs.js";import{M as se}from"./search-DigTKvvb.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))l(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&l(s)}).observe(document,{childList:!0,subtree:!0});function i(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function l(a){if(a.ep)return;a.ep=!0;const r=i(a);fetch(a.href,r)}})();var P={},O=X;P.createRoot=O.createRoot,P.hydrateRoot=O.hydrateRoot;const ae="modulepreload",ie=function(e){return"/upwork-claude-course/"+e},Y={},b=function(t,i,l){let a=Promise.resolve();if(i&&i.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),h=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=Promise.allSettled(i.map(o=>{if(o=ie(o),o in Y)return;Y[o]=!0;const p=o.endsWith(".css"),c=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${o}"]${c}`))return;const u=document.createElement("link");if(u.rel=p?"stylesheet":ae,p||(u.as="script"),u.crossOrigin="",u.href=o,h&&u.setAttribute("nonce",h),document.head.appendChild(u),p)return new Promise((m,k)=>{u.addEventListener("load",m),u.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${o}`)))})}))}function r(s){const h=new Event("vite:preloadError",{cancelable:!0});if(h.payload=s,window.dispatchEvent(h),!h.defaultPrevented)throw s}return a.then(s=>{for(const h of s||[])h.status==="rejected"&&r(h.reason);return t().catch(r)})},B="upwork-course:progress:v1",G="upwork-course:prefs:v1",A={lessons:{}};function j(){try{const e=localStorage.getItem(B);if(!e)return A;const t=JSON.parse(e);return typeof t!="object"||t===null?A:!t.lessons||typeof t.lessons!="object"?{lessons:{}}:t}catch{return A}}function z(e){localStorage.setItem(B,JSON.stringify(e))}function st(e){const t=j();t.lessons[e]?t.lessons[e].completedAt=new Date().toISOString():t.lessons[e]={completedAt:new Date().toISOString()},z(t)}function at(e){const t=j();t.lessons[e]?t.lessons[e].quizPassedAt=new Date().toISOString():t.lessons[e]={completedAt:new Date().toISOString(),quizPassedAt:new Date().toISOString()},z(t)}function it(e){var t;return!!((t=j().lessons[e])!=null&&t.completedAt)}function rt(e){var t;return!!((t=j().lessons[e])!=null&&t.quizPassedAt)}function re(){const e=j();return Object.keys(e.lessons).filter(t=>{var i;return(i=e.lessons[t])==null?void 0:i.completedAt})}const w={theme:"system",spacing:"comfortable",fontSize:"md",lineLength:"narrow",focusMode:!1};function U(){try{const e=localStorage.getItem(G);if(!e)return w;const t=JSON.parse(e);return typeof t!="object"||t===null?w:{theme:he(t.theme)?t.theme:w.theme,spacing:ce(t.spacing)?t.spacing:w.spacing,fontSize:ue(t.fontSize)?t.fontSize:w.fontSize,lineLength:de(t.lineLength)?t.lineLength:w.lineLength,focusMode:typeof t.focusMode=="boolean"?t.focusMode:w.focusMode}}catch{return w}}function le(e){localStorage.setItem(G,JSON.stringify(e))}function he(e){return e==="light"||e==="dark"||e==="system"}function ce(e){return e==="cozy"||e==="comfortable"||e==="spacious"}function ue(e){return e==="sm"||e==="md"||e==="lg"||e==="xl"}function de(e){return e==="narrow"||e==="wide"}const L=new Set;let C=null;function pe(e){return L.add(e),()=>{L.delete(e)}}function _(){return C===null&&(C=U()),C}function me(e){C=e,L.forEach(t=>t())}function $(e){const t=document.documentElement;t.setAttribute("data-theme",e.theme),t.setAttribute("data-spacing",e.spacing),t.setAttribute("data-font-size",e.fontSize),t.setAttribute("data-line-length",e.lineLength)}function ye(){const e=d.useSyncExternalStore(pe,_,_);d.useEffect(()=>{$(e)},[e]);const t=d.useCallback((o,p)=>{const u={...C??U(),[o]:p};le(u),$(u),me(u)},[]),i=d.useCallback(o=>t("theme",o),[t]),l=d.useCallback(o=>t("spacing",o),[t]),a=d.useCallback(o=>t("fontSize",o),[t]),r=d.useCallback(o=>t("lineLength",o),[t]),s=d.useCallback(o=>t("focusMode",o),[t]),h=d.useCallback(()=>{const o=C??U();t("focusMode",!o.focusMode)},[t]);return{prefs:e,setPref:t,setTheme:i,setSpacing:l,setFontSize:a,setLineLength:r,setFocusMode:s,toggleFocusMode:h}}function H(){const[e,t]=d.useState(!1),i=d.useRef(null),{prefs:l,setTheme:a,setFontSize:r,setLineLength:s,setSpacing:h}=ye();return d.useEffect(()=>{function o(c){i.current&&!i.current.contains(c.target)&&t(!1)}function p(c){c.key==="Escape"&&t(!1)}return e&&(document.addEventListener("mousedown",o),document.addEventListener("keydown",p)),()=>{document.removeEventListener("mousedown",o),document.removeEventListener("keydown",p)}},[e]),n.jsxs("div",{ref:i,className:"relative",children:[n.jsxs("button",{onClick:()=>t(o=>!o),"aria-expanded":e,"aria-haspopup":"true",className:"rounded-md border px-3 py-2.5 min-h-[44px] min-w-[44px] text-sm transition-colors hover:bg-[var(--secondary)] flex items-center justify-center",style:{border:"1px solid var(--border)",color:"var(--muted-foreground)"},children:[n.jsx("span",{className:"sr-only",children:"Reading preferences"}),n.jsxs("svg",{xmlns:"http://www.w3.org/2000/svg",width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[n.jsx("path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"}),n.jsx("circle",{cx:"12",cy:"12",r:"3"})]})]}),e&&n.jsxs("div",{className:"absolute right-0 top-full mt-2 w-64 rounded-xl p-4 shadow-lg",style:{background:"var(--card)",border:"1px solid var(--border)",zIndex:50},children:[n.jsx("div",{className:"label-mono mb-3",children:"Reading Preferences"}),n.jsxs("div",{className:"space-y-4",children:[n.jsxs("div",{children:[n.jsx("label",{className:"block text-xs font-medium mb-1.5",style:{color:"var(--muted-foreground)"},children:"Theme"}),n.jsx("div",{className:"flex gap-1",children:["light","dark","system"].map(o=>n.jsx("button",{onClick:()=>a(o),className:"flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors",style:{background:l.theme===o?"var(--primary)":"var(--surface)",color:l.theme===o?"var(--primary-foreground)":"var(--foreground)",border:l.theme===o?"none":"1px solid var(--border)"},children:o},o))})]}),n.jsxs("div",{children:[n.jsx("label",{className:"block text-xs font-medium mb-1.5",style:{color:"var(--muted-foreground)"},children:"Font size"}),n.jsx("div",{className:"flex gap-1",children:["sm","md","lg","xl"].map(o=>n.jsx("button",{onClick:()=>r(o),className:"flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium uppercase transition-colors",style:{background:l.fontSize===o?"var(--primary)":"var(--surface)",color:l.fontSize===o?"var(--primary-foreground)":"var(--foreground)",border:l.fontSize===o?"none":"1px solid var(--border)"},children:o},o))})]}),n.jsxs("div",{children:[n.jsx("label",{className:"block text-xs font-medium mb-1.5",style:{color:"var(--muted-foreground)"},children:"Line length"}),n.jsx("div",{className:"flex gap-1",children:["narrow","wide"].map(o=>n.jsx("button",{onClick:()=>s(o),className:"flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors",style:{background:l.lineLength===o?"var(--primary)":"var(--surface)",color:l.lineLength===o?"var(--primary-foreground)":"var(--foreground)",border:l.lineLength===o?"none":"1px solid var(--border)"},children:o},o))})]}),n.jsxs("div",{children:[n.jsx("label",{className:"block text-xs font-medium mb-1.5",style:{color:"var(--muted-foreground)"},children:"Spacing"}),n.jsx("div",{className:"flex gap-1",children:["cozy","comfortable","spacious"].map(o=>n.jsx("button",{onClick:()=>h(o),className:"flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors",style:{background:l.spacing===o?"var(--primary)":"var(--surface)",color:l.spacing===o?"var(--primary-foreground)":"var(--foreground)",border:l.spacing===o?"none":"1px solid var(--border)"},children:o},o))})]})]}),n.jsx("div",{className:"mt-4 pt-3 text-xs",style:{borderTop:"1px solid var(--border)",color:"var(--muted-foreground)"},children:"Saved to your browser"})]})]})}const fe=`# 0.1 — Why this course exists & what AI actually is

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

The full source notes are in [\`research/module-0-sources.md\`](../research/module-0-sources.md). You can skip them. But if you ever wonder "is this hype or real," that file has the receipts.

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
`,ge=`# 0.2 — ChatGPT vs Claude vs Claude Code: three different products, three different jobs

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

**Claude Code is Claude installed as a program on your computer.** You open your terminal, type \`claude\`, and you get a chat interface — but this Claude can:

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

1. **Go look at Claude Code's official page** at \`https://claude.com/claude-code\` and skim it. Just get a sense that it exists.
2. **Open your terminal once.** On Mac: press \`Cmd+Space\`, type "Terminal", press Enter. On Windows: press the Windows key, type "PowerShell", press Enter. On Linux: press \`Ctrl+Alt+T\` (or find "Terminal" in your app menu). Look at the window. Type the word \`whoami\` and press Enter. It prints your username. **Close the window.** Congratulations, you've used the terminal. It's no longer a mystery.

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
`,we=`# 0.3 — The money math: what Upwork freelancers using Claude actually earn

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

Upwork's fee structure is tiered by how much you've billed with each client: **20% on your first $500 with a client, 10% from $500-$10k, 5% above $10k.** Most of your early jobs will be at the 20% rate until you build client relationships. They also charge for **Connects**, which are tokens you spend to apply to jobs. We cover Connects in detail in Lesson 5.7.

**Practical implication:** on a $300 first job with a new client, you net $240 (20% fee). On a $1,000 job with someone you've already billed $500+, you net $900 (10% fee). The tiers reward repeat clients — another reason referrals matter. We bake this into the pricing lesson (5.5).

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
`,be=`# 0.4 — Accounts and money you need before starting

## Why this matters

Nobody wants to do homework in lesson four, but here we are. Set these accounts up now or you'll hit friction at install (Lesson 0.5) and again when you build your Upwork profile (5.2). Five accounts total. Four are free. The fifth — Claude Max 5x — costs $100/month and pays for itself with one small job.

## What you'll learn

- The exact accounts to create and why each one matters.
- What it costs to run as a Claude-powered Upwork freelancer.
- Why we recommend Claude Max 5x as the baseline.
- What you absolutely don't need yet (resist the urge to over-tool).

## The lesson

### The 5 accounts you need

**1. Anthropic account → Claude Max 5x subscription.** This is the only one that costs real money. Sign up at \`claude.com\`, then upgrade to **Claude Max 5x** (~$100/month). 

Why Max 5x specifically? It includes generous Claude Code usage on top of web Claude — "5x" means roughly 5x the usage limits of the entry Pro tier, which is what you need for daily building. One small Upwork job pays for the whole month. You can downgrade or cancel any time.

Pro tier ($20/mo) works as a stop-gap if Max is genuinely out of budget, but you'll hit limits often. This course is designed around Max 5x, so if you start on Pro, plan to upgrade in week two when you see what you're missing.

**2. Upwork freelancer account.** Free to create. Go to \`upwork.com\`, choose "Apply as a freelancer." You'll need a phone number, email, and ID for verification. Don't fill out the profile yet — Module 5 walks you through doing it right so you don't tank your visibility before you've even started. Just create the bare account.

**3. GitHub account.** Free. Sign up at \`github.com\`. You'll use this to store the code Claude writes (so you don't lose it), receive the scout-agent repo we'll hand you in Module 6, and show clients a tidy portfolio link. Even if you've never touched git, you'll learn the basics in 2.6.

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
`,ke=`# 0.5 — Installing Claude Code on Mac or Windows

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

The authoritative source is \`code.claude.com/docs/en/quickstart\`. If anything below drifts, that page wins.

---

### Path A: macOS

**Open Terminal.** \`Cmd+Space\`, type "Terminal", press Enter.

**Option A1 — Native installer (recommended).** One command:

\`\`\`
curl -fsSL https://claude.ai/install.sh | bash
\`\`\`

This installs the \`claude\` binary and sets it up to auto-update. No Homebrew or Node.js needed.

**Option A2 — Homebrew (if you already use Homebrew).**

\`\`\`
brew install --cask claude-code
\`\`\`

Two casks exist: \`claude-code\` (stable channel, ~week behind, skips releases with major regressions) and \`claude-code@latest\` (latest channel, ships immediately). For most users, \`claude-code\` is right. Homebrew installs do NOT auto-update — run \`brew upgrade claude-code\` periodically.

**First run:**

\`\`\`
claude
\`\`\`

It will ask you to log in. Type \`/login\` if not prompted automatically. A browser opens; you approve with the same Anthropic account that has your Max subscription. Back in the terminal, you'll see the Claude Code welcome screen.

---

### Path B: Windows

You now have three options, and WSL is no longer required. Pick whichever feels most natural.

**Option B1 — Native installer in PowerShell (recommended).**

Open PowerShell. Run:

\`\`\`
irm https://claude.ai/install.ps1 | iex
\`\`\`

That's it. The installer sets up \`claude\` and auto-updates it. **Recommended:** also install [Git for Windows](https://git-scm.com/downloads/win) so Claude Code can use Bash for shell operations. If Git for Windows isn't installed, Claude Code falls back to PowerShell as the shell.

**Option B2 — WinGet.**

\`\`\`
winget install Anthropic.ClaudeCode
\`\`\`

(WinGet installs don't auto-update; run \`winget upgrade Anthropic.ClaudeCode\` periodically.)

**Option B3 — WSL2 (the old recommended path, still works).**

If you already use WSL2 or you want a fully Linux-style dev environment:

\`\`\`
wsl --install
\`\`\`

Then inside Ubuntu:

\`\`\`
curl -fsSL https://claude.ai/install.sh | bash
\`\`\`

WSL is still a great choice if you'll be doing a lot of Linux-shell work (which most of the scout/scraper projects in this course assume). Native Windows works fine too — pick what suits you.

**First run** (any path):

\`\`\`
claude
\`\`\`

Log in via \`/login\` when prompted. Browser opens, approve, you're in.

---

### Path C: Linux

If you're on Linux you probably already know what you're doing. Native installer:

\`\`\`
curl -fsSL https://claude.ai/install.sh | bash
\`\`\`

Or with \`apt\`, \`dnf\`, or \`apk\` (Debian, Fedora, RHEL, Alpine) — see the [setup docs](https://code.claude.com/docs/en/setup) for the specific package manager commands.

---

### What you should see

After login, your terminal shows the Claude Code welcome screen with your session info and recent conversations. Type \`/help\` to see all commands. Type \`hi\` and press Enter to get a first response. That's it — you're running Claude Code locally.

A few CLI flags worth knowing now (you don't need to memorize these):

- \`claude -p "your question"\` — one-off query, prints the answer, exits. Useful in scripts (the scout agent uses this).
- \`claude -c\` — continue the most recent conversation in the current directory.
- \`claude -r\` — resume a specific past conversation (interactive picker).
- \`/exit\` or \`Ctrl+C\` twice to leave Claude Code.

## The build step

Get Claude Code installed and running. Confirm by typing \`hi\` and getting a response. Then type \`/exit\` to leave. That's the whole build step.

You don't need to do anything else with it yet — Lesson 0.6 is your first real conversation.

## Common traps

- **"\`claude\` command not found" after install.** Close and reopen your terminal so the shell picks up the new \`PATH\` entry.
- **Native installer asks for permissions you don't want to grant.** Read the script first: \`curl -fsSL https://claude.ai/install.sh -o install.sh\`, open \`install.sh\`, review, then run \`bash install.sh\`. The maintainer's reputation for safety is solid but verifying yourself is free.
- **PowerShell vs. CMD confusion on Windows.** If you see \`'irm' is not recognized\`, you're in CMD, not PowerShell — switch. If you see \`The token '&&' is not a valid statement separator\`, you're in PowerShell when CMD was expected — switch the other way. Your prompt shows \`PS C:\\\` for PowerShell, plain \`C:\\\` for CMD.
- **Login won't complete in the browser.** Make sure you're logged into the right Anthropic account in your browser (the one with the Max 5x subscription). Log out of any other AI accounts in that browser if there's confusion.
- **"I want to use Cursor / VS Code instead."** Claude Code is also available as a VS Code or JetBrains extension. Both use the same underlying tool. For this course we teach the terminal CLI because it's the most flexible and the scout-agent code uses it directly. You can add IDE integration later if you want both.
- **"My company blocks \`curl | bash\`."** Use Homebrew (Mac), WinGet (Windows), or apt/dnf/apk (Linux) instead.

## Check yourself

1. What's the command to start Claude Code?
2. What's the command to exit it?
3. What's the difference between the native installer (auto-updating) and a package-manager install (manual updates)?

## Next lesson

→ [0.6 — Your first conversation with Claude Code](00-06-first-conversation.md)
`,ve=`# 0.6 — Your first conversation with Claude Code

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
\`\`\`
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
\`\`\`

**Windows (WSL Ubuntu):**
\`\`\`
mkdir -p ~/claude-projects/first-project
cd ~/claude-projects/first-project
\`\`\`

**Windows (PowerShell, native install):**
\`\`\`
mkdir $HOME\\claude-projects\\first-project
cd $HOME\\claude-projects\\first-project
\`\`\`

(Once you're inside WSL Ubuntu, Mac and WSL commands are basically the same. PowerShell uses Windows-style paths but the idea is identical.)

\`mkdir -p\` creates the folder. \`cd\` "changes directory" into it. Your terminal prompt should now show \`first-project\` somewhere in it — that's how you know you're inside.

### Step 2 — Start Claude Code in this folder

\`\`\`
claude
\`\`\`

That's it. One word, press Enter. Claude Code starts and treats the folder you're in as the project root. Everything Claude reads, writes, or edits in this session lives inside this folder.

### Step 3 — Have your first real conversation

Type this into the Claude Code prompt and press Enter:

\`\`\`
Hi Claude. I'm doing a course on Claude Code. Can you create a file called hello.txt in this folder, with a one-paragraph message welcoming me to my new freelance career? Make it warm and a little funny.
\`\`\`

Claude will respond, then propose to create the file. It'll show you exactly what it's about to write. Press Enter (or "y") to approve.

The file is now on your computer. Not in the cloud, not in a chat history — on your actual machine.

To check: open a new terminal tab, type \`cat hello.txt\` (Mac/WSL) or open the folder in your file manager. The file exists. Claude put it there.

**This is the entire game.** From now on, you're going to be giving Claude tasks like "build me a landing page" or "write a Python script that scrapes this site" — and Claude will create, edit, and run real files. Same mechanic, way bigger ambitions.

### Step 4 — Two UI things to know

**Permission prompts.** Whenever Claude wants to do something potentially impactful (create/edit a file, run a command, fetch a URL), it asks you first. You'll see prompts like:

- "Create file \`hello.txt\`?" — press Enter to approve.
- "Run command \`npm install\`?" — press Enter to approve.

There's also a mode that auto-approves stuff so you don't have to keep pressing Enter. We cover that in Lesson 2.5 (Permission Modes). For now, the manual approval is good — it's training you to actually *read* what Claude wants to do before it does it.

**Slash commands.** Anything you type starting with \`/\` is a command, not a message. The big ones:

- \`/help\` — shows you all available commands.
- \`/exit\` — exits Claude Code.
- \`/clear\` — clears the conversation and starts fresh (more on this in 1.4).
- \`/init\` — creates a CLAUDE.md file (more on this in 2.4).

Try \`/help\` now. Skim what's there. Don't memorize — you'll learn them by use.

### Step 5 — Exit cleanly

When you're done playing around:

\`\`\`
/exit
\`\`\`

Or \`Ctrl+C\` twice. That's it.

## The build step

Do exactly what's described above. Create the folder. Run Claude. Ask it to create \`hello.txt\`. Approve. Confirm the file exists. That's the baseline.

Then, for bonus practice, try this:

\`\`\`
Now create a second file called myself.md. Inside, write a profile of me based on what you know so far: I'm taking a course to start freelancing on Upwork using Claude. I'm new to AI and coding. Make a few guesses about what I want to learn and what I'm afraid of. Don't be too generic.
\`\`\`

Read what it writes. Edit the prompt if it misses the mark. **This is your first taste of how Claude treats you like a collaborator, not a search engine.** It's making inferences about you based on context — that's what makes it useful for client work later.

## Common traps

- **"Claude can't see files I created outside this folder."** Correct. By design. The folder is the project root. If you want it to see something else, copy that file into the folder or start Claude from the parent folder next time. Don't fight the boundary — use it.
- **"I approved a command and now something weird is happening."** \`Ctrl+C\` interrupts whatever Claude is doing. You can always stop it mid-stream. Claude doesn't run away from you.
- **"It's slow."** Sometimes the first response in a session takes 5-10 seconds while Claude loads the project. Subsequent responses are faster. If it's *really* slow every time, your internet might be the bottleneck, not Claude.
- **"I want to be on Mac/Windows but I keep mixing up the terminals."** Pick one terminal app and stick with it. Confusion comes from switching between PowerShell, CMD, and WSL randomly. Pick WSL Ubuntu on Windows; pick the default Terminal on Mac. Stop switching.

## Check yourself

1. How does Claude Code know which folder is "your project"?
2. What's the difference between a slash command and a regular message?
3. What did you ask Claude to create in this lesson, and where did it save it?

## Next lesson

→ Module 1 begins: [1.1 — Mental model: Claude is not Google](01-01-mental-model.md)
`,Te=`# 1.1 — Mental model: Claude is not Google. It's a smart, eager intern with amnesia.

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
- Anything in \`CLAUDE.md\` (Lesson 2.4) — your way of giving it long-term memory artificially.

This means: **every time you start a new session, you have to brief Claude on the project again.** If that sounds annoying, it is — which is why we use \`CLAUDE.md\` files to automate the brief.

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
\`\`\`
Help me with a landing page.
\`\`\`

Look at what you get back. Probably questions, or a generic skeleton.

**Now \`/clear\` to reset the conversation.** Then:

**Prompt B (good):**
\`\`\`
I'm building a landing page for a swim school that teaches kids ages 4-12 in Dubai. The vibe should be warm, trustworthy, slightly playful. The page needs: hero section with a "Book a free trial" CTA, three benefits, a coach bio, and a contact form. Output one HTML file with inline CSS, no JS, no external dependencies. Make the colors a soft blue + sand. Keep the copy in clear, simple English. Length: about 250 lines of HTML.
\`\`\`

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
`,Ce=`# 1.2 — The four parts of every good prompt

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

You don't have to label them \`Context:\` \`Role:\` etc. — but you can, and it helps when you're learning. Eventually you write all four naturally in one flowing paragraph.

### Example 2 — Writing an Upwork proposal

> **Context:** A client just posted a job titled "Need a Shopify product feed integration with Klaviyo." Their store has 800 SKUs. They're frustrated because their last freelancer ghosted them after taking a deposit. Job budget is $400-$600.
> **Role:** Act as me — an Upwork freelancer who delivers fast, doesn't oversell, and writes in a direct, no-cliches voice.
> **Task:** Draft a proposal that addresses their abandonment fear, proposes a clear three-step approach, and ends with a question that proves I actually read the job.
> **Format:** 150-180 words. No "I am writing to express interest." No emojis. Plain text.

If you include Context and Role, your proposal will read nothing like the generic "I am excited to work on this project" submissions.

### Example 3 — Debugging

> **Context:** I'm running a Python scraper that worked yesterday and now throws \`ConnectionError: ('Connection aborted.', RemoteDisconnected('Remote end closed connection without response'))\`. The script reads URLs from a CSV and fetches each one with \`requests\`. Nothing changed about the CSV.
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

\`\`\`
Context:
[1-3 sentences about what's going on]

Role:
[Act as a __________ who __________]

Task:
[Do X. Produce Y.]

Format:
[Length, structure, style, what to avoid]
\`\`\`

After a few weeks of using this consciously, you stop needing the template. It becomes how you think.

## The build step

Open Claude Code. Write a CRTF prompt for **a task you actually want done.** Suggestions if you can't think of one:

- A cold-outreach email to a small business near you offering to build them a website.
- A study plan to get fluent in Python in 8 weeks at 1 hour per day.
- A grocery shopping list for a week of high-protein, low-budget meals.

Use all four parts. Save the prompt + the response to a file called \`crtf-examples.md\` in your project. You'll refer back to it.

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
`,xe=`# 1.3 — Why "show, don't tell" — examples beat instructions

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

\`\`\`
Write me a 100-word LinkedIn headline. I'm a freelance designer who specializes in landing pages for SaaS startups. My voice should be confident but not cocky, slightly playful, and avoid clichés like "passionate" or "results-driven."
\`\`\`

Read the output. Save it.

**Step 2 — \`/clear\`. Show prompt:**

\`\`\`
Here are three LinkedIn headlines I love (from designers I admire):

1. "Turning bored homepages into 'shut up and take my money' landing pages — for SaaS founders who can't afford to be ignored."
2. "Designer who treats your landing page like a salesperson, not an art piece. SaaS, mostly."
3. "I make landing pages that convert. The interesting kind, not the corporate kind."

Now write three new headlines for me. I'm a freelance designer who specializes in landing pages for SaaS startups. Match the spirit of the examples — confident, playful, conversion-focused, no clichés.
\`\`\`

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
`,Se=`# 1.4 — The 10 prompt patterns you'll use 90% of the time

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
`,je=`# 1.5 — Common beginner mistakes that make Claude look dumb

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

**Fix:** Notice the symptoms (Lesson 2.4). \`/clear\`. Re-brief from CLAUDE.md.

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
`,Ie=`# 2.1 — What Claude Code is and why it changes the freelance game

## Why this matters

You've installed Claude Code (Lesson 0.5) and had a first conversation (0.6). Now we go one level deeper. This lesson explains the *mental model* of what Claude Code is — what it can do, what it can't, where it lives in your computer, and what makes it different from every other AI tool. Freelancers who misread Claude Code as a smarter chatbot spend their first three jobs manually fixing things it should have done automatically. Get the mental model right today and you skip that month of pain.

## What you'll learn

- What Claude Code actually is, at the level of "what's it doing to my computer."
- The 5 capabilities that make it different from a chatbot.
- Why this specific tool is the freelance unfair advantage.
- A practical model for what you should and shouldn't expect from it.

## The lesson

### What Claude Code is

Claude Code is a **command-line program** that runs on your computer. When you type \`claude\` in your terminal, that program starts. It opens a chat interface — but unlike a chatbot, it's plugged into your computer's filesystem and your shell.

When you give Claude Code a task like "build a landing page," here's what it actually does behind the scenes:

1. **Plans** what files it needs to create.
2. **Asks your permission** to create or edit those files.
3. **Reads** any relevant existing files in the project folder.
4. **Writes** new files or **edits** existing ones.
5. **Runs** terminal commands if needed (installing dependencies, starting servers).
6. **Reports back** with what it did.

You watch the whole thing happen in your terminal. You can interrupt at any time with \`Ctrl+C\`. Nothing happens that you didn't approve.

This is not a chatbot with extra steps. It's a structured agent that has your computer as its workspace.

### The 5 capabilities that make it different

**1. Reading any file in your project.**
You don't paste files into chat. Claude opens them. It can read code, CSVs, markdown, PDFs, screenshots. This alone changes the workflow.

**2. Editing files in place.**
Surgical changes. "Add error handling to the login function" doesn't mean "rewrite the whole file" — Claude makes the specific edit and shows you the diff.

**3. Running terminal commands.**
"Install the requests library." "Run the tests." "Start the dev server." Claude proposes the command, you approve, it runs. Output comes back into the conversation so Claude can see what happened.

**4. Web search and browsing (when enabled).**
Claude Code can look things up on the web for you — current library versions, API docs, recent changes.

**5. MCP servers (covered in Module 3).**
External tools — like Playwright (controls a real browser), Notion, Figma, GitHub, your database — can plug into Claude as extensions. Once installed, Claude can use them like its own hands.

Combine these and you have a junior developer with a laptop, an internet connection, and unlimited patience. That's the unfair advantage.

### Why this changes Upwork

Most freelancers on Upwork in 2026 still work like it's 2018. They open VS Code, manually write code, manually debug, manually test, manually deploy. Claude Code users compress that entire workflow.

A real example pattern:

| Task | Old-school freelancer | Claude Code freelancer |
|---|---|---|
| Scrape 500 product pages | 4-8 hours of careful code | 30 min — generate, run, ship |
| Build a 5-page marketing site | 1-2 days | 2-3 hours |
| Migrate data between two SaaS tools | 1 day | 1-2 hours |
| Debug a broken integration | 2-4 hours | 20-40 min |

Every one of these jobs is being posted on Upwork *today*. The clients don't know there's a tool that does this 5x faster. They will pay you the same as the slow freelancer would have charged. The margin is yours.

This window will close eventually. Every quarter more freelancers learn this. But right now — in 2026 — the gap is huge. You're getting in early. Use the head start.

### What to expect (and what not to)

**Realistic expectations:**

- Claude Code will handle the execution work on most projects — writing code, creating files, running commands, installing dependencies.
- You'll spend your time directing, reviewing, testing, and delivering. That's where judgment comes in.
- You'll get faster as you build muscle memory for the patterns.

**Unrealistic expectations:**

- "I'll just say 'build me an Uber clone' and walk away." No. You need to scope, guide, review.
- "Claude won't make mistakes." It does. Often. That's why you read every output and run the Critique pattern.
- "I don't need to learn anything technical." You don't need to be a developer, but you do need to learn what files are, how to run commands, how to read errors. This module teaches that.

### Where Claude Code lives on your computer

The program itself lives wherever \`npm\` installed it (you don't need to know where — you just type \`claude\`).

Each project you work on lives in its own folder, somewhere like \`~/claude-projects/[project-name]\`. Inside the folder:

- Your project files (HTML, code, configs, whatever).
- A \`CLAUDE.md\` file (you'll create one in Lesson 2.4) — Claude's brief on the project.
- A \`.git\` folder (once you set up Git in Lesson 2.6) — version history.

That's the entire universe of one project. Claude operates inside that folder.

## The build step

Open Claude Code in your \`first-project\` folder from Lesson 0.6. Run this:

\`\`\`
Show me what's in this folder. Then explain to me what you can and can't do in this folder.
\`\`\`

Claude will list the files (hello.txt, maybe myself.md) and describe its capabilities in plain English. **Read what it says.** It's effectively telling you the boundaries of this session.

Then ask:

\`\`\`
What's one thing you'd love to build in this folder if I gave you 30 minutes?
\`\`\`

Don't take its suggestion yet — but read what it proposes. You'll see the shape of what Claude Code is actually good at.

## Common traps

- **"I want Claude to do something outside this folder."** You'll have to either start it from a different folder, or symlink/move files in. Don't fight the boundary — it's a safety feature.
- **"I'm not going to be a developer though."** Right. And you don't need to be. You're an operator. You direct, review, ship. Claude is your developer.
- **"What if Claude breaks something?"** It can't break much in an isolated project folder. Once you're working in real client code, you use Git (Lesson 2.6) so every change is reversible.

## Check yourself

1. What's the difference between Claude.ai (website) and Claude Code (in your terminal)?
2. Name 3 of the 5 capabilities that make Claude Code different from a chatbot.
3. What does the "unfair advantage" on Upwork actually consist of, in practical terms?

## Next lesson

→ [2.2 — The terminal for non-developers — the only 12 commands you need](02-02-terminal-survival.md)
`,Ae=`# 2.2 — The terminal for non-developers: the only 12 commands you need

## Why this matters

The terminal looks scary because developers gatekept it for decades, not because it's actually hard. You need maybe twelve commands to do real work with Claude Code. Everything else is cosplay. This lesson teaches the twelve. After it, the terminal becomes boring in the best way — a tool you reach for without thinking.

## What you'll learn

- The 12 commands that cover 95% of Claude Code-adjacent work.
- How to navigate folders without a file manager.
- How to copy, move, and delete files from the command line.
- The 3 keyboard shortcuts that save the most time.

## The lesson

### The mental model

The terminal is a way to talk to your computer with text instead of clicks. That's it. You're always standing "in" some folder — your **current working directory**. Most commands touch the folder you're standing in, or files inside it.

Your current folder shows up in the prompt (the text before the cursor). Forgot where you are? Run \`pwd\` to print it.

### The 12 commands

These work on Mac and WSL Ubuntu (Windows). The command-line conventions are nearly identical across both, which is one of the few times Microsoft and Apple agreed on something.

**1. \`pwd\`** — "print working directory." Where am I right now?

**2. \`ls\`** — "list" the files in the current folder.
  - \`ls -la\` shows hidden files (anything starting with \`.\`) plus details.

**3. \`cd\`** — "change directory." Move into another folder.
  - \`cd ~\` goes home (your user folder).
  - \`cd ..\` goes up one level.
  - \`cd ~/claude-projects/first-project\` jumps directly there.

**4. \`mkdir\`** — make a new folder.
  - \`mkdir -p ~/projects/new-thing\` (the \`-p\` makes parent folders if they don't exist).

**5. \`touch\`** — create an empty file.
  - \`touch notes.md\`

**6. \`cat\`** — print a file's contents to the terminal.
  - \`cat hello.txt\`

**7. \`cp\`** — copy a file.
  - \`cp source.txt destination.txt\`
  - \`cp -r folder1 folder2\` (the \`-r\` copies a whole folder).

**8. \`mv\`** — move OR rename a file.
  - \`mv old-name.txt new-name.txt\` renames.
  - \`mv file.txt ../other-folder/\` moves.

**9. \`rm\`** — remove a file.
  - \`rm file.txt\` (no trash bin, no undo — gone).
  - \`rm -rf folder/\` deletes a folder and everything inside it, recursively. This is the "oops I just deleted three months of work" command. Respect it.

**10. \`code .\`** — open the current folder in VS Code (if installed).
  Optional, but useful when you want to see all the files Claude is editing in a side panel. You're not writing code in VS Code — you're just watching Claude work. It's the difference between listening to someone describe their edits vs. seeing them live.

**11. \`claude\`** — start Claude Code in the current folder.

**12. \`git status\` / \`git add\` / \`git commit\`** — saving versions of your work. Full treatment in Lesson 2.6.

That's it. Twelve commands. Everything else is just flags and combinations. You'll use the first six every single day.

### The 3 keyboard shortcuts that matter

**Tab to autocomplete.** Type the first few letters of a file or folder name and press Tab. The terminal fills the rest in. Saves typing, prevents typos, makes you look like you know what you're doing.

**Up arrow to repeat.** Press Up to cycle through previous commands. Run the same thing again without retyping. You'll use this dozens of times a day.

**Ctrl+R to search history.** Press \`Ctrl+R\`, start typing — the terminal finds the matching command from your history. Press Enter to run, Esc to bail.

Learn these three and the terminal stops feeling like punishment.

### Reading a path

Paths look like \`~/claude-projects/first-project/hello.txt\`. Here's how to read them:

- \`/\` is the separator between folders.
- \`~\` means "my home folder" (e.g., \`/Users/yourname/\` on Mac, \`/home/yourname/\` on WSL).
- \`.\` means "the current folder." Almost never typed explicitly but it appears in errors and configs.
- \`..\` means "one folder up."

So \`~/claude-projects/first-project/hello.txt\` reads as: "starting at my home folder, go into \`claude-projects\`, then \`first-project\`, then the file \`hello.txt\`."

### A cheat sheet you can save

Save this somewhere or print it. Copy-paste into a note:

\`\`\`
WHERE AM I?       pwd
WHAT'S HERE?      ls -la
GO HOME           cd ~
GO UP             cd ..
GO SOMEWHERE      cd <path>
NEW FOLDER        mkdir -p <name>
NEW FILE          touch <name>
READ A FILE       cat <name>
COPY              cp <src> <dst>
MOVE/RENAME       mv <src> <dst>
DELETE FILE       rm <name>
DELETE FOLDER     rm -rf <name>     ⚠️ careful
START CLAUDE      claude
EXIT CLAUDE       /exit
\`\`\`

## The build step

Open your terminal and run these ten commands in order:

1. Go home: \`cd ~\`
2. Make a new folder: \`mkdir -p ~/claude-projects/terminal-practice\`
3. Go into it: \`cd ~/claude-projects/terminal-practice\`
4. Create three files: \`touch a.txt b.txt c.txt\`
5. List them: \`ls\`
6. Rename one: \`mv b.txt renamed.txt\`
7. Make a subfolder: \`mkdir docs\`
8. Move a file into it: \`mv c.txt docs/\`
9. List recursively: \`ls -R\`
10. Delete the whole practice folder: \`cd ~ && rm -rf ~/claude-projects/terminal-practice\`

If you did that without panicking, you're done. The terminal is now demystified. Move on.

## Common traps

- **"I'm scared I'll delete something important."** Stay inside \`~/claude-projects/\` while learning. There's nothing important there. You can't break your computer with \`rm\` if you're only deleting practice files. The danger is real, but only if you're wandering around system directories typing \`rm -rf\` at random.
- **"\`command not found\`."** The program isn't installed, or the terminal can't see it. Close and reopen the terminal. Still broken? Ask Claude in a fresh session.
- **"My prompt is huge and full of color codes." / "My prompt is just \`$\` and looks boring."** Terminal prompt appearance varies wildly. The commands work the same. Customize it later if you care.
- **"I want to use the GUI file manager instead."** Fine for one-off moves when you're not working with Claude. But for real project work, the terminal is faster. You'll notice after three days.

## Check yourself

1. What's the difference between \`cd\` and \`mkdir\`?
2. What does \`rm -rf folder/\` do, and why is it dangerous?
3. What does pressing Tab do mid-command?

## Next lesson

→ [2.3 — Files, folders, and projects — how Claude Code thinks about your computer](02-03-files-and-projects.md)
`,We=`# 2.3 — Files, folders, and projects: how Claude Code thinks about your computer

## Why this matters

Most beginners stuff every project into the same folder, lose track of what's where, and end up with a mess that Claude can't navigate. A 5-minute habit — one project = one folder = one Claude session — saves hundreds of hours over a year. Let's build that habit now.

## What you'll learn

- The "one project, one folder" rule and why it matters.
- How to organize your computer so Claude has a clear view.
- A recommended folder structure you'll use forever.
- Why dot-files matter (\`.git\`, \`.gitignore\`, \`.env\`).

## The lesson

### The rule: one project, one folder

A "project" in Claude-land is anything you're working on as a unit. A client landing page. The scout agent we'll build in Module 6. Your portfolio site. Each of these gets its own folder.

When you \`cd\` into a project folder and start \`claude\`, Claude treats that folder as its entire world. It can read every file in it, write new files, edit existing ones. But it can't see anything outside that boundary.

This containment gives you two things:

1. **Safety.** Claude can't accidentally touch files in some other project.
2. **Context.** Claude sees only what's relevant to this work. No noise from unrelated code.

### Recommended folder structure

Here's the structure I'd put in place today, before you build anything else:

\`\`\`
~/claude-projects/
  ├── 01-portfolio/                ← your own portfolio site
  ├── 02-scout-agent/              ← the Upwork scout (Module 6)
  ├── clients/
  │   ├── 2026-05-acme-landing/    ← one folder per client job
  │   ├── 2026-05-bob-scraper/
  │   └── ...
  ├── learning/                    ← throwaway experiments
  │   ├── 2026-05-15-tried-mcp/
  │   └── ...
  └── templates/                   ← reusable starting points
      ├── landing-page-template/
      └── scraper-template/
\`\`\`

A few principles in there:

- **Top-level numbered for your own projects** (01-, 02-) so they sort.
- **\`clients/\` folder, then date-prefix each job.** You get a chronological timeline you can scan at a glance.
- **\`learning/\` for experiments.** Everything you build to practice goes here. Frees you up to throw things away without guilt.
- **\`templates/\` for reusable starting points.** When you've built three landing pages, save a generalized one as a template. Next job starts at minute zero.

This structure scales from 1 client to 100. You won't outgrow it — I'm still using the same shape I set up in 2019.

### What goes inside a project folder?

A typical project folder for a landing-page job might look like:

\`\`\`
2026-05-acme-landing/
  ├── CLAUDE.md          ← project brief Claude reads automatically
  ├── README.md          ← human-readable summary
  ├── index.html         ← the actual deliverable
  ├── style.css
  ├── assets/
  │   └── logo.png
  ├── notes/
  │   └── client-call-transcript.md
  ├── .gitignore         ← tells git which files to skip
  └── .git/              ← git's version history (invisible normally)
\`\`\`

You don't need every one of these for every project. Start small, grow naturally.

### Dot-files: what they are and why you'll see them

Anything starting with \`.\` is hidden by default. The terminal won't show them with \`ls\` unless you add \`-a\`. Your file manager might hide them too.

Important ones you'll encounter:

- **\`.git/\`** — where git stores all your version history. Don't edit its contents directly. Just know it's there.
- **\`.gitignore\`** — a text file listing things git should ignore (secret keys, build artifacts, etc.).
- **\`.env\`** — environment variables and secrets (API keys, passwords). Should always be in \`.gitignore\` so it never gets pushed to GitHub.
- **\`CLAUDE.md\`** — actually NOT a dot-file (no dot), but functionally similar — a config file Claude reads automatically. Visible by design.

### Where NOT to put your projects

- **Desktop.** Desktops accumulate clutter. You'll lose things.
- **Downloads.** Same problem — it's a dumping ground, not a filing system.
- **iCloud Drive (Mac).** iCloud sync mid-edit can corrupt files, especially \`.git/\` folders. Keep dev work outside iCloud.
- **OneDrive (Windows).** Same corruption risk from background sync.
- **Network drives.** Slow + file-locking issues.

Keep projects in a plain local folder under your home directory (\`~/\`). Fast, safe, no sync weirdness.

## The build step

Set up your folder structure now. Just run:

\`\`\`
mkdir -p ~/claude-projects/{01-portfolio,02-scout-agent,clients,learning,templates}
cd ~/claude-projects
ls
\`\`\`

You should see all 5 folders. Empty, but ready.

Now move your existing \`first-project\` from Lesson 0.6 into \`learning/\`:

\`\`\`
mv ~/claude-projects/first-project ~/claude-projects/learning/2026-05-first-claude-session
\`\`\`

Confirm it's there:

\`\`\`
ls ~/claude-projects/learning/
\`\`\`

You've just done your first folder cleanup. Welcome to organized life.

## Common traps

- **"I'll just keep one big folder for everything."** You'll regret it by month 2. Multiple folders is free — use them.
- **"I want a nested structure six levels deep."** Resist. Three levels deep is the max for anything you want to find without archaeology.
- **"Should I use spaces in folder names?"** No. Use hyphens or underscores. Spaces break some scripts and are annoying to type in the terminal. \`2026-05-acme-landing\` good. \`2026 05 Acme Landing\` bad.

## Check yourself

1. Why is "one project, one folder" a rule worth following?
2. What goes in \`templates/\` vs \`clients/\`?
3. Why shouldn't you put projects in iCloud Drive?

## Next lesson

→ [2.4 — CLAUDE.md — teaching Claude about your project once, forever](02-04-claude-md.md)
`,Pe=`# 2.4 — CLAUDE.md — teaching Claude about your project once, forever

## Why this matters

Claude has amnesia (Lesson 1.1). Every new session starts blank. The fix is CLAUDE.md — a single markdown file in your project that Claude reads automatically when you start a session. It's your project's persistent brief. Without it, you re-explain everything every morning. With it, Claude wakes up already briefed.

## What you'll learn

- What CLAUDE.md is and how Claude uses it.
- What to put in it (and what not to).
- A reusable template you can copy.
- How to use \`/init\` to bootstrap one automatically.
- Project CLAUDE.md vs. global CLAUDE.md.

## The lesson

### What it is

\`CLAUDE.md\` is a plain markdown file you put at the root of your project. When you start Claude Code in that folder, the file is automatically loaded into Claude's context — meaning Claude reads it before doing anything else. It's essentially Claude's job description for this project.

### What to put in it

Good CLAUDE.md content (per project):

1. **What this project is.** One paragraph. The goal, the audience, the deliverable.
2. **The tech stack.** What languages, frameworks, libraries are used or should be used.
3. **Conventions and style.** "All filenames are kebab-case." "Use Tailwind, not custom CSS." "No external dependencies unless approved."
4. **Important context.** "The client is non-technical, so commit messages should be plain English." "The deadline is Friday." "Avoid the \`requests\` library — use \`httpx\`."
5. **What's done, what's left.** A quick status snapshot. Update at end of each session.
6. **Gotchas.** "Don't restart the Postgres container — it loses data." "The login flow breaks on Safari, don't touch it yet."

### What NOT to put in it

- **Secrets.** Never. API keys, passwords, tokens. Use \`.env\` for those.
- **Long copy-pasted documentation.** Link to it instead, or point Claude at a docs folder.
- **Every micro-decision you've ever made.** Keep it focused on what's load-bearing.

A great CLAUDE.md is 50-200 lines. If it's 800 lines, it's bloated.

### A reusable template (battle-tested)

Copy this. Adapt per project. This template is the one used in the worked-example client engagement in \`research/worked-example-client-engagement.md\` — it survives a real contract.

\`\`\`markdown
# Project: [Name]

## What this is
[One paragraph — what we're building, for whom, and what success looks like.]

## Status (as of YYYY-MM-DD)
**Done:**
- [bullets — concrete completed work]

**In progress:**
- [what's actively being worked on this session]

**Next:**
- [the very next 1-3 things, in order]

**Blocked:**
- [anything waiting on the client or external action]

## Acceptance criteria
The project is "done" when ALL of these are true:
- [Verifiable criterion 1]
- [Verifiable criterion 2]
- [Verifiable criterion 3]

(If these aren't clear, you can't tell when you're finished. Get them in the SOW before building.)

## Tech stack
- **Language(s):** [e.g., Python 3.12 ONLY — client runs 3.11, do not use 3.12-specific syntax.]
- **Frameworks:** [e.g., none — vanilla HTML/CSS/JS. No Tailwind. No React.]
- **Hosting:** [e.g., Vercel Hobby tier. Free.]
- **Dependencies:** [list, with versions]
- **What we explicitly do NOT use:** [e.g., jQuery, Selenium, anything requiring a paid SaaS.]

## Conventions
- **File naming:** kebab-case for files, snake_case for Python identifiers.
- **Code style:** [e.g., 2-space indent, double quotes for strings.]
- **Commit style:** [e.g., "feat: ...", "fix: ...". Short imperative.]
- **Comments:** only where the WHY isn't obvious. Don't narrate the code.
- **Always prefer:** editing existing files over creating new ones; small surgical changes over rewrites.
- **Never:** add a dependency without checking with me; commit \`.env\`; push directly to main.

## Client / context
- **Client:** [name + role + technical level — "Lina, non-technical founder"]
- **Tone of voice** (for any client-facing copy): [e.g., warm, direct, no jargon.]
- **Deadlines:** [hard date if any]
- **Communication:**
  - All client comms via Upwork until contract is closed.
  - Daily one-line update from me regardless of progress.
  - Response time: under 2 hours during 9am-6pm UTC+4.
- **What this client cares about most:** [the one thing — "reliability over features"]

## Out of scope (so we don't quietly drift into it)
- [Explicit list of things the client has asked about but we're NOT including]
- [Anything that came up in scoping that got deferred to "phase 2"]

## Gotchas (things that will trip you up if you don't know)
- [e.g., the client's last freelancer used a Zapier code step with custom JS — we're replacing it, but the logic needs to be preserved exactly.]
- [e.g., the Klaviyo API rate-limits at 250 events/sec — implement retry-with-backoff.]
- [Anything that already broke once during this project]

## Verification policy
- Use \`/verify\` (CoVe) for any code involving:
  - External API integrations (signatures, auth, payload shapes)
  - Cryptographic operations
  - Anything involving money or PII
- Always read the actual provider docs before writing the integration code.

## How I work
- I'm a Claude Code operator, not a developer. I read every output before sending to clients.
- Show me the plan before doing anything destructive.
- Push back if you think I'm asking for something dumb. "Are you sure you want to X because Y?" is welcome.
- When I say "commit," that's a git commit with a meaningful message.

## End-of-session ritual
Before I close the session:
1. Update the Status section above with what changed.
2. Update the Gotchas section with anything new we learned.
3. Make sure there's a fresh git commit.
\`\`\`

That's the working template. Copy that into a new \`CLAUDE.md\` in any project folder and Claude is briefed enough to be productive from message one.

### \`/init\` — auto-bootstrap

Claude Code has a slash command that creates a CLAUDE.md for you based on whatever's already in the project folder. Run it inside Claude Code:

\`\`\`
/init
\`\`\`

It scans your files, asks you a few questions, and produces a starter CLAUDE.md. Useful when you inherit a project or want a quick scaffold.

You'll always want to edit what it generates — \`/init\` is a starting point, not a finished file.

### Project-level vs. global CLAUDE.md

There are two CLAUDE.md files Claude can read:

- **Global** — at \`~/.claude/CLAUDE.md\`. Loaded into *every* Claude Code session, no matter what folder. Use this for instructions that apply to you personally, not a specific project.
- **Project** — at \`./CLAUDE.md\` (root of your project folder). Loaded for sessions in that folder.

Both load. Project-level wins on conflicts.

**What to put in the global one** (eventually — not on day one):

- Your name, role, and how you prefer to work.
- Common shortcuts and habits.
- Tools you always use.

Example global snippet:

\`\`\`markdown
# About me

I'm a freelancer building things on Upwork using Claude Code. I'm not a developer; I'm an operator. I read every output. Push back when you think I'm wrong.

# Defaults

- Default language for new scripts: Python.
- Default web stack: vanilla HTML/CSS/JS, no build tools.
- Default style: keep it minimal, no over-engineering.
- Always show me the plan before doing anything destructive.

# Voice

When writing copy for me, default to direct, conversational, no clichés.
\`\`\`

Don't make the global file too long. Save the project-specific stuff for project files.

### When Claude starts getting weird, hit \`/clear\`

A practical note that pairs with CLAUDE.md. After an hour or two in the same Claude Code session, you may notice Claude forgetting earlier instructions, mixing up which file is which, or producing more generic answers than it did at the start. That's the working memory filling up. The fix is one command:

\`\`\`
/clear
\`\`\`

It wipes the conversation. CLAUDE.md still loads, so the project context is intact — but the noise from the previous hour is gone. Use \`/clear\` between distinct tasks ("I just finished the landing page, now let me write the SOW") and any time the quality drops. It's not a punishment; it's hygiene.

One related habit: don't paste huge files into chat. Save them in the project and tell Claude "read X.txt." Pasted content sits in the conversation forever and eats the same memory. Files on disk can be re-read on demand.

### When CLAUDE.md doesn't help

CLAUDE.md is for *persistent* context. It's not for:

- Today's task-specific instructions (those go in the prompt).
- Long reference material (use a docs/ folder and tell Claude to read it).
- Anything that changes more than once a week (you'll fall behind on updates).

## The build step

Two things.

**1. Create a global CLAUDE.md.** In your terminal:

\`\`\`
mkdir -p ~/.claude
touch ~/.claude/CLAUDE.md
\`\`\`

Open the file (\`code ~/.claude/CLAUDE.md\` if you have VS Code, or your text editor of choice) and paste a starter — using the "About me" template above. Edit it to be true for you.

**2. Create a project CLAUDE.md.** Go to a project folder (e.g., your portfolio folder). Create \`CLAUDE.md\` using the longer template above. Adapt it to that specific project.

Then start Claude Code in that folder:

\`\`\`
cd ~/claude-projects/01-portfolio
claude
\`\`\`

Type:

\`\`\`
What do you know about this project? Summarize what's in CLAUDE.md.
\`\`\`

Claude should reply with a clean summary. **That's CLAUDE.md doing its job.** You didn't have to explain anything.

## Common traps

- **"I made CLAUDE.md once and forgot about it."** Keep it living. End-of-session updates take 2 minutes and prevent drift.
- **"I put secrets in CLAUDE.md."** Don't. Move them to \`.env\` immediately. CLAUDE.md often ends up in git history, which can leak.
- **"My CLAUDE.md got huge."** Split it. Move detailed sub-areas into \`docs/\` files and reference them from CLAUDE.md: "For database conventions, read docs/db.md when needed."
- **"Claude isn't following my CLAUDE.md."** Either the session got long enough that the file scrolled out of working memory (Claude's "amnesia," covered in Lesson 1.1), or the instructions in it are too vague. Tighten the rules; restart the session.

## Check yourself

1. Where does CLAUDE.md live, and when does Claude read it?
2. What should never go in CLAUDE.md?
3. What's the difference between the global CLAUDE.md and a project's CLAUDE.md?

## Next lesson

→ [2.5 — Permission modes — auto-accept, ask, and when to actually trust Claude](02-05-permission-modes.md)
`,Ue=`# 2.5 — Permission modes: auto-accept, ask, and when to actually trust Claude

## Why this matters

By default, Claude Code asks before doing anything — every file edit, every command, every web fetch. Safe but slow. There are faster modes that let Claude work autonomously. Knowing when to use which mode is the difference between "Claude makes me approve 90 prompts in an hour" and "Claude builds a feature while I go make coffee."

## What you'll learn

- The 3 permission modes you'll use day-to-day.
- When to use each one.
- The "danger zone" mode and the only scenarios it's appropriate for.
- How to set defaults so you're not constantly toggling.

## The lesson

### The 3 modes you'll actually use

**1. Ask (default).** Claude proposes every action. You hit Enter to approve. Use this when:
- You're feeling out what Claude will try in a brand new session.
- You're working in client production code and want a sanity check before each change.
- You don't 100% trust where Claude is going.

**2. Accept Edits.** Claude can edit files in the project without asking, but still asks for commands and web fetches. This is where you spend most of your time mid-build — you've established the direction, Claude is iterating on files, and you don't need to approve every comma placement.

Toggle with \`Shift+Tab\` inside Claude Code.

**3. Plan mode.** Claude can read files and plan, but cannot edit or run anything until you approve the plan. Use this for big tasks where you want to see the strategy before any work begins — Claude shows you what it *would* do, you say yes or redirect, then it executes.

Toggle with \`Shift+Tab\` (cycles through modes).

Look at the visible indicator in the Claude Code UI before you start a big task. It'll show the current mode — usually a small label like "ask" or "auto-accept" at the bottom of the window.

### The danger zone: \`--dangerously-skip-permissions\`

When you start Claude with this flag:

\`\`\`
claude --dangerously-skip-permissions
\`\`\`

Claude does **everything** without asking. Edits files. Runs commands. Installs packages. Calls APIs. All silent. All trusted. Claudemaxxing.org calls this "yolo mode," and the name fits — it's how autonomous loops work, because you can't have a 6-hour Ralph loop if Claude is waiting for permission every 90 seconds.

**When it's appropriate:**

- Inside a **sandboxed** environment (a Docker container, a VM, an isolated cloud sandbox).
- For the Ralph autonomous loops we cover in Lesson 3.5.
- For the scout agent in Module 6 (running on a schedule).
- For throwaway experiments in \`~/claude-projects/learning/\` where you don't care if files get nuked.

**When it's never appropriate:**

- In your real client project folders. Don't.
- In any folder containing things you can't lose.
- On a machine where Claude can reach the rest of your filesystem (Mac/WSL aren't sandboxed).

Even within autonomous loops, smart freelancers run them inside a **git repo** (Lesson 2.6) so every change is recoverable. The danger of yolo mode is bounded by git's ability to roll back.

### How to set defaults

Most people don't bother with permanent defaults — they just toggle live with \`Shift+Tab\` as they work. But if you want to see or change your settings:

- \`/config\` shows your current settings.
- \`Shift+Tab\` cycles through Ask → Accept Edits → Plan → Ask.
- You can edit \`~/.claude/settings.json\` to set permanent defaults.

The standard pattern: start in **Ask** mode, toggle to **Accept Edits** mid-task once you're confident in the direction.

### What "approving" actually approves

When Claude asks to run a command, look at the command. Read it. Don't reflexively press Enter just because Claude proposed it.

Safe approval: \`npm install lodash\`. You know what this does.

Suspicious approval: \`rm -rf ~/important-folder\`. Do NOT approve this even by accident. Hit \`n\` or Escape.

Claude is usually right but isn't infallible. Reading commands takes 5 seconds and saves catastrophes.

### Sandboxes (a peek ahead)

Eventually you'll want to run Claude in something more isolated than your laptop — especially for autonomous loops. Options:

- **Docker container** — sandboxed environment on your machine.
- **Vercel Sandbox** — cloud sandbox built specifically for AI agent execution.
- **A separate user account on your laptop** — lighter isolation.
- **A throwaway VM** — heaviest isolation.

We won't cover sandbox setup in this course beyond the concept. For Module 6's scout agent, we'll keep it simple and run locally with safety limits.

## The build step

Open Claude Code in your portfolio folder. Run through the cycle:

1. \`Shift+Tab\` once. Look at the indicator — you should be in Accept Edits mode now.
2. Ask Claude to: \`add a contact section to index.html with my email address\`. Watch it edit the file without asking. (It'll still ask for any commands.)
3. \`Shift+Tab\` again. You're in Plan mode.
4. Ask Claude to: \`add an FAQ section.\` Claude proposes a plan but doesn't execute. Read the plan. Say "looks good, do it" — now Claude executes.
5. \`Shift+Tab\` to cycle back to Ask.

You've now used all 3 modes and felt the difference. That muscle memory is more useful than knowing the theory.

## Common traps

- **"I'll just yolo everything from day one."** No. Wait until you have git and a habit of reviewing diffs. Yolo mode + no git = potential for tears.
- **"Approving everything is slow."** Yes — that's why Accept Edits exists. Toggle into it mid-build.
- **"Claude did something I didn't expect."** Hit \`Ctrl+C\` to stop. Read what happened. Revert with git (next lesson). Lower the trust level.
- **"Where's the indicator that shows the mode?"** Bottom of the Claude Code UI — usually a small label like "auto-accept" or "plan." If you can't find it, run \`/config\`.

## Check yourself

1. What does \`Shift+Tab\` do inside Claude Code?
2. When is \`--dangerously-skip-permissions\` actually appropriate?
3. Why does running yolo mode inside a git repo bound the risk?

## Next lesson

→ [2.6 — Git in one page: saving your work without breaking it](02-06-git-basics.md)
`,Le=`# 2.6 — Git in one page: saving your work without breaking it

## Why this matters

Git is a time machine for your project. Every time you save a "version," you can rewind to it later. This is what lets you take risks (try a refactor, let Claude yolo, experiment) without fear. If anything breaks, you roll back. Without git, you live in fear of breaking things. With git, you ship faster because the floor is set.

## What you'll learn

- What git is, in plain English.
- The 5 commands you'll use 95% of the time.
- How to push your work to GitHub for free backups + a portfolio.
- The two failure modes you'll hit and how to recover.

## The lesson

### What git is

Git is a program that takes snapshots of your project folder. Each snapshot is called a **commit**. You can have hundreds of commits in a project. Each commit has:

- A unique ID.
- A message you wrote ("added contact form," "fixed footer bug").
- The exact state of every file at that moment.

You can travel between commits. Roll back. Branch off. Compare. It's how every developer in the world manages code, and it's how Claude Code expects to work.

For our purposes, git does three big things:

1. **Saves versions** so you can roll back when something goes wrong.
2. **Tracks what changed** so you can review Claude's edits before committing.
3. **Backs up to GitHub** so you have a copy if your laptop dies.

### Install git (if needed)

**Mac:** Already installed if you ran the Homebrew setup in 0.5. Otherwise: \`brew install git\`.

**WSL Ubuntu:** \`sudo apt install -y git\`.

Confirm: \`git --version\` should print a version.

### Configure git once

Tell git who you are (only need to do this once per machine):

\`\`\`
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
\`\`\`

Use the email tied to your GitHub account. This becomes part of commit history.

### The 5 commands you'll use

**\`git init\`** — start tracking this folder with git.
Run once per project. Creates a hidden \`.git/\` folder.

**\`git status\`** — what's changed since the last commit.
Shows which files are new, modified, or deleted. Read this constantly.

**\`git add <file>\`** — stage a file for the next commit.
\`git add .\` stages everything in the current folder.

**\`git commit -m "message"\`** — save a snapshot with a description.
Always write meaningful messages. "fix" is bad. "fix: contact form was missing email field" is good.

**\`git log\`** — show the history of commits.
\`git log --oneline\` for a compact view.

That's it. 95% of your daily git use.

### The full beginner workflow

In a new project folder:

\`\`\`
git init
# ...do work...
git status                      # see what changed
git add .                       # stage everything
git commit -m "initial setup"   # save snapshot
# ...more work...
git status
git add .
git commit -m "added landing page"
# ...etc
\`\`\`

Commit often. After every meaningful chunk of work — a feature added, a bug fixed, a chapter finished. Not after every keystroke, but more often than you think.

A good rule of thumb: **if you'd be sad to lose this 30 minutes of work, commit.**

### Connecting to GitHub

GitHub stores your git history online. It's free for personal projects.

**Setup once:**
1. Go to \`github.com\`, sign in.
2. Click the \`+\` icon in top-right, "New repository."
3. Name it (e.g., \`my-portfolio\`). Make it Public or Private.
4. **Do NOT initialize with a README** — leave it empty.
5. After creating, GitHub shows you commands. Copy them.

**Connect your local project:**

\`\`\`
git remote add origin https://github.com/YOUR-USERNAME/my-portfolio.git
git branch -M main
git push -u origin main
\`\`\`

First time you push, GitHub will ask for credentials. Use a **personal access token** (Settings → Developer Settings → Personal Access Tokens → Generate) as your password.

**After first push:**

\`\`\`
git add .
git commit -m "my changes"
git push
\`\`\`

That's it. Your code is now backed up online.

### Rolling back

Things will break. Here's how you recover.

**"I want to undo the last commit but keep my changes."**

\`\`\`
git reset --soft HEAD~1
\`\`\`

The commit is undone, your changes are still in the folder.

**"I want to nuke uncommitted changes and go back to the last commit."**

\`\`\`
git checkout .
\`\`\`

Or, more aggressively:

\`\`\`
git reset --hard HEAD
\`\`\`

⚠️ This deletes uncommitted work. Only use when you're sure.

**"I want to see what changed since the last commit."**

\`\`\`
git diff
\`\`\`

Shows a colored diff: red lines removed, green lines added.

**"I broke everything 3 commits ago and want to time-travel."**

\`\`\`
git log --oneline
# Find the commit ID you want, e.g., abc1234
git checkout abc1234
\`\`\`

You're now at that point in history. To stay there as your new state, branch off; to go back to latest:

\`\`\`
git checkout main
\`\`\`

### \`.gitignore\` — files git should ignore

A text file at the root of your project. Each line is a pattern. Common entries:

\`\`\`
node_modules/
.env
.DS_Store
*.log
dist/
build/
\`\`\`

You always want \`.env\` in here. Always. Never let secrets get committed.

Create it:

\`\`\`
touch .gitignore
\`\`\`

Then edit it (e.g., \`code .gitignore\`) and paste a starter set.

### How this pairs with Claude

The workflow:

1. Commit before letting Claude do big edits.
2. Let Claude work.
3. \`git diff\` to review what Claude actually changed.
4. If it's good, commit. If not, \`git checkout .\` to throw it away and try again.

This is what makes Accept Edits and yolo mode safe to use. Every change is reversible.

## The build step

Pick a project folder (e.g., your portfolio). Run:

\`\`\`
cd ~/claude-projects/01-portfolio
git init
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore
echo ".DS_Store" >> .gitignore
git add .
git commit -m "initial project setup"
git log --oneline
\`\`\`

You should see one commit in the log. Welcome to git.

Now connect it to GitHub:

1. Create an empty repo on GitHub called \`my-portfolio\` or whatever.
2. Follow the connect-and-push steps above.

Once it works, **make a change, commit, push.** Go look at GitHub. Your change is there.

This loop — change, commit, push — is the rhythm of every development project from here on.

## Common traps

- **"I forgot to \`git init\` before I started working."** No problem. Init now. Everything in the folder is "new" and gets committed as one big initial state.
- **"My commit messages are all 'updated stuff.'"** Yes, that's the universal beginner mistake. The future you who needs to debug something will hate present you. Take 10 seconds and write what changed.
- **"I committed \`.env\` by accident."** Ugh. You have to rewrite history. Ask Claude: "Help me remove .env from git history." Then **change every secret in that file** because it's been exposed.
- **"Push failed: rejected."** Means your local is behind GitHub's version. Pull first: \`git pull --rebase origin main\`. Then push again.

## Check yourself

1. What does \`git commit\` actually save?
2. Why is \`.gitignore\` important — and what must always be in it?
3. What's the rollback command for "throw away uncommitted changes"?

## Next lesson

→ [2.7 — Reading errors without panicking](02-07-reading-errors.md)
`,Me=`# 2.7 — Reading errors without panicking: the 5 patterns

## Why this matters

Errors look terrifying. They're long, red, full of file paths, and seem to be in a language only developers can read. They aren't. Once you know the 5 patterns, you skim the wall of text, spot the line that matters, and tell Claude what it says. Claude usually fixes it. Total time: under a minute.

## What you'll learn

- What an error message actually contains (it's almost always the same shape).
- The 5 most common error types you'll see.
- The "give it to Claude" workflow that solves 95% of them.
- When to stop trying and rephrase the request.

## The lesson

### The shape of an error

Every error has 2-3 parts:

1. **The summary line.** One sentence. This is the error message. Usually at the top OR bottom of the wall of text.
2. **The stack trace.** A list of file paths and line numbers showing the chain of function calls that led to the error.
3. **Sometimes — a hint.** The interpreter might suggest what to try.

You only need to read the **summary line** and the **first line of the stack trace**. That's it. Skip everything else.

### Example — a Python error

\`\`\`
Traceback (most recent call last):
  File "/Users/you/projects/scraper/main.py", line 14, in <module>
    soup = BeautifulSoup(html, "html.parser")
NameError: name 'BeautifulSoup' is not defined
\`\`\`

You read:

- Summary line (bottom): \`NameError: name 'BeautifulSoup' is not defined\`.
- First stack line: \`main.py, line 14\`.

Translation: in \`main.py\` at line 14, the code tried to use something called \`BeautifulSoup\` that hasn't been defined. (Almost certainly: forgot to \`import\` it.)

### The 5 most common patterns

**1. "X is not defined" / "X is not a function" / "cannot find X"**

Something is being used that doesn't exist or wasn't imported. Most common cause: missing \`import\` statement, typo in name, or the library isn't installed.

**Fix:** Tell Claude. "Got this error: [paste]. Probably missing import." Claude adds the import.

**2. "X is not iterable" / "X has no attribute Y" / "TypeError"**

You're treating a value as something it isn't. E.g., treating \`None\` as a list, treating a number as text.

**Fix:** Tell Claude what variable might be the issue. Claude usually adds a check or fixes upstream.

**3. "Connection refused" / "ECONNREFUSED" / "Could not connect"**

A network call failed. Probably a server that's not running, wrong URL, or firewall blocking.

**Fix:** Check if the thing you're connecting to is running. For a local server, did you start it? For an external service, is your internet on? Is the URL correct?

**4. "Permission denied" / "EACCES" / "Operation not permitted"**

You don't have permission to do that operation. Often because you're trying to write to a system folder, or a file is locked.

**Fix:** If it's a \`pip\` or \`npm install\`, prefix with \`sudo\` (or stay in a user folder). If it's a file, check ownership.

**5. "Module not found" / "package not installed"**

A library your code wants doesn't exist on your machine.

**Fix:** Install it. The error usually tells you which library. \`pip install <name>\` for Python, \`npm install <name>\` for JS.

### The "give it to Claude" workflow

This is the procedure for any error you don't immediately recognize:

1. **Copy the entire error.** Including the stack trace.
2. **Paste it into Claude.** No need to explain — Claude reads it.
3. **Tell Claude what you were doing.** "I was running \`npm start\` when this happened."
4. **Ask:** "What's the most likely cause and how do I fix it?"

This works for 95% of errors. Claude has seen every error in existence and recognizes patterns instantly.

### What to do when Claude's fix doesn't work

Sometimes the fix breaks something else, or doesn't fix anything. Then:

1. **Don't accept more fixes blindly.** Stop, think.
2. **Ask Claude to explain what the error means and what likely caused it.** Understanding it leads to better fixes.
3. **Use the Critique pattern.** "You proposed fix X. What's the most likely way that fix is wrong?"
4. **Roll back with git** (\`git checkout .\`) and try a different approach.

A loop of "Claude fixes, breaks more, fixes, breaks more" usually means you need to step back, not keep pushing.

### Reading errors in different ecosystems

Whatever language or tool — Python, JavaScript, shell scripts, Node, web frameworks — errors follow the same shape. Top or bottom line is the message. Stack is the breadcrumb. Don't be intimidated by 80-line stack traces. They're not asking you to read 80 lines.

### A tip: full-screen the error in your terminal

Some terminals truncate long lines. If an error looks cut off:

- Scroll back in your terminal (mouse wheel or \`Cmd+F\` on Mac).
- Or pipe the output to a file: \`command-that-errors > error.log 2>&1\`, then \`cat error.log\`.

Claude reads the full thing better than you do — give it the full thing.

## The build step

Cause an error on purpose. In Claude Code:

\`\`\`
Write a small Python script called broken.py that uses the requests library to fetch a URL but DON'T add the import statement. The script should just have one line: response = requests.get("https://example.com")
\`\`\`

Then run it:

\`\`\`
python broken.py
\`\`\`

You'll see a \`NameError: name 'requests' is not defined\`.

Now copy the error and paste it back to Claude:

\`\`\`
Got this error when I ran broken.py: [paste the full error]
What's wrong and how do I fix it?
\`\`\`

Watch Claude diagnose and fix it. Notice that you didn't need to know what was wrong — you needed to know how to ask.

That's the whole skill.

## Common traps

- **"This error is too long, I'll just paste the first 5 lines."** Paste the whole thing. The line that matters might be anywhere.
- **"I don't want to bother Claude with errors."** That's literally what it's for. Faster than Stack Overflow, more accurate than guessing.
- **"Claude says the fix worked but the error came back."** It's a different layer of the issue. Iterate. Or — better — paste the new error and treat it as new.
- **"I should learn to debug myself instead of relying on Claude."** Eventually, yes. For now, leverage. You're shipping client work, not interviewing for a developer job.

## Check yourself

1. Which line of an error message is usually the most important?
2. What's the workflow when you don't recognize an error?
3. When should you stop accepting Claude's fixes and step back?

## Next lesson

→ [2.8 — Your first real build: a personal landing page in 30 minutes](02-08-first-real-build.md)
`,Re=`# 2.8 — Your first real build: a personal landing page in 30 minutes

## Why this matters

This is the lesson where it gets real. You're going to use everything from Modules 0-2 to build an actual landing page for yourself. It serves three purposes: (a) you experience the full Claude Code workflow, (b) you produce something you'll genuinely use (your portfolio URL goes in your Upwork profile), and (c) you stop feeling like a beginner. By the end of this lesson, you've shipped a thing.

## What you'll learn

- The end-to-end Claude Code workflow on a real project.
- How to brief Claude well at the start of a build.
- How to iterate efficiently (use the Iterator pattern from 1.5).
- How to deploy a static site for free.
- How to feel the difference between "watching tutorials" and "shipping."

## The lesson

### The brief: what you're building

A one-page personal portfolio:

- Hero with your name, what you do, a "Hire me on Upwork" button.
- A short "What I build" section (you'll list 3-5 things even if hypothetical — landing pages, scrapers, AI automations, etc.).
- A short "Recent work" section (we'll fill this with placeholders for now; you'll swap real projects in after Module 4).
- A contact section with your email + LinkedIn + Upwork URL.
- Clean, modern design. Mobile-friendly.
- Plain HTML/CSS. No JS. No frameworks. Easy to host.

By the end, this is deployed to a live URL you can put on your Upwork profile.

### Step 1 — Set up the project (5 min)

\`\`\`
mkdir -p ~/claude-projects/01-portfolio
cd ~/claude-projects/01-portfolio
git init
echo ".DS_Store" > .gitignore
claude
\`\`\`

In Claude:

\`\`\`
/init
\`\`\`

It scans the empty folder, asks questions, and creates a starter \`CLAUDE.md\`. Open it up (\`code CLAUDE.md\` from a separate terminal, or edit in your editor of choice) and replace its content with this brief:

\`\`\`markdown
# Portfolio site

## What this is
A one-page personal portfolio for [YOUR NAME], who is a freelancer specializing in Claude-powered automation, scrapers, landing pages, and small AI tools. Used to link from Upwork profile and signal credibility to clients.

## Stack
- Single HTML file with inline CSS. No JS. No build tools. Deployed via Vercel free tier.

## Style
- Modern, minimal, slightly playful. Inspired by indie hacker portfolios. Generous whitespace. One accent color.
- Mobile-first. Looks great on phone and desktop.
- Sans-serif body, slightly bigger font sizes than default. ~18px body.

## Conventions
- All filenames kebab-case.
- All copy in a direct, conversational voice. No "passionate." No "results-driven." No "I am writing to express..."

## Sections (in order)
1. Hero — name + 1-line pitch + CTA to Upwork.
2. What I build — 4 bullets with mini-descriptions.
3. Recent work — 3 placeholder project cards.
4. About — 2 paragraphs.
5. Contact — email, LinkedIn, Upwork links.

## How I work
- Show me a plan before doing anything big.
- I'll iterate on copy after you draft.
- Push back if anything sounds AI-generic.
\`\`\`

Fill in your actual name. Adapt freely.

### Step 2 — Generate the first draft (10 min)

Back in Claude Code:

\`\`\`
Read CLAUDE.md. Then build the landing page in a single index.html with inline CSS. Use [pick one: deep green / warm orange / cobalt blue] as the accent. Add subtle hover states on buttons and links. Make sure it looks great on mobile (max-width container, responsive font sizes). Output: only the HTML file. No extra files.
\`\`\`

Claude generates \`index.html\`. Open it in your browser:

\`\`\`
open index.html
\`\`\`

(Mac. On WSL2: \`wslview index.html\` opens it in your default Windows browser. If \`wslview\` is missing: \`sudo apt install wslu\`.)

You'll have a draft. The layout will work, the structure will be right, but the headlines will feel generic, the spacing will be a bit cramped, and the colors might be too timid. That's normal — iteration is where you make it yours.

### Step 3 — Iterate (10 min)

Use the Iterator pattern from Lesson 1.4. Some prompts that you'll find yourself using:

- "Make the hero headline punchier. Currently it's [paste]. Try 3 alternatives."
- "The 'What I build' section is too dry. Make each bullet a one-liner with a tiny bit of personality."
- "On mobile, the spacing feels cramped between sections. Loosen it."
- "Use a slightly heavier weight for headlines — they're getting lost."
- "The colors are too pastel. Push the accent more saturated."

Each prompt = 30 seconds of typing + 10 seconds of generation + 30 seconds of reviewing. You'll do 5-10 of these. The page gets noticeably better each time.

When you like it, commit:

\`\`\`
# in a separate terminal
cd ~/claude-projects/01-portfolio
git add .
git commit -m "first draft of portfolio"
\`\`\`

### Step 4 — Deploy for free (5 min)

The easiest free way to put this on the internet is **Vercel**.

1. Go to \`vercel.com\`, sign in with your GitHub account.
2. Create a new project, "Import" — but since we haven't pushed to GitHub yet, we'll use the CLI route.
3. Install the Vercel CLI globally: \`npm install -g vercel\`.
4. From your project folder: \`vercel\`. Follow the prompts. Defaults are fine.
5. Vercel uploads the folder and gives you a URL like \`your-portfolio-xyz.vercel.app\`. Click it. Your site is live.

Optional: connect a custom domain (~$12/year via Namecheap or Cloudflare). Module 8 covers this.

### Step 5 — Push to GitHub (5 min)

For backups + a portfolio URL:

1. Create a new repo on GitHub called \`portfolio\` (or \`my-name\`).
2. Connect and push:
   \`\`\`
   git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
   git branch -M main
   git push -u origin main
   \`\`\`

Done. Your portfolio is now in three places: your laptop, GitHub (source), Vercel (live).

## The build step

The whole lesson IS the build step. Do all five steps above. Don't skip the deploy. Don't skip pushing to GitHub. Don't skip the iteration.

When you're done, you should have:

- [ ] A live URL you can share.
- [ ] Source code on GitHub.
- [ ] A \`CLAUDE.md\` that briefs Claude on this project.
- [ ] Git history with at least 2-3 commits.

Send the live URL to a friend. See how it looks on their phone. Make 2-3 more tweaks. Commit. Push. Re-deploy (Vercel auto-deploys when you push to GitHub, so it's just \`git push\` from here on).

## Common traps

- **"It doesn't look right and I don't know how to describe what's wrong."** Be more concrete. Take a screenshot. Tell Claude "the spacing between hero and 'What I build' is too tight — like 30px when it should be 80px." Describe in concrete units, not vibes.
- **"Vercel deploy failed."** Read the error. Paste to Claude. 95% of the time it's a missing config file or a typo.
- **"I want fancier features — animations, scroll effects, etc."** Resist for now. Get a clean v1 live. Add fancy later. Shipped > perfect.
- **"My version doesn't look as good as the screenshots in tutorials."** That's because tutorials show you peak output. Your v1 is fine. v3 is better. v10 is great. Keep iterating.

## Check yourself

1. What's in the CLAUDE.md for this project?
2. What does \`vercel\` (the command) actually do?
3. Why are you putting this URL on your Upwork profile later?

## Next lesson

→ Module 3 begins: [3.1 — What "Claude Maxxing" means and why most freelancers don't do it](03-01-what-is-claude-maxxing.md)
`,De=`# 3.1 — What "Claude Maxxing" means and why most freelancers don't do it

## Why this matters

There's a community of operators who treat Claude not as a chatbot but as **infrastructure** — extending it with skills, MCPs, autonomous loops, and verification layers. They post about it at claudemaxxing.org. This module is the abridged version, oriented around freelance Upwork work. If you adopt even half of it, you'll lap every other AI freelancer in the marketplace — not because you're smarter, but because you've turned your AI into a studio instead of leaving it as an intern.

## What you'll learn

- What "Claude Maxxing" actually means.
- The 5 pillars of a Claude-Maxxed setup.
- Why this isn't standard practice yet (and why that's your opportunity).
- The realistic time investment and what it buys you.

## The lesson

### The premise

Vanilla Claude Code is already powerful. But every session starts at zero context, every task starts from a blank prompt, and every output is one-shot. There's no infrastructure around the model.

Claude Maxxing is the practice of building that infrastructure. You install reusable **skills** so Claude has muscle memory. You connect **MCP servers** so Claude has hands. You set up **autonomous loops** so Claude can work without you supervising every step. You add **verification layers** so Claude double-checks its own outputs. The result is an AI worker that's been turned from a casual freelancer into a small studio.

The claudemaxxing.org community uses a Minecraft metaphor: Claude is Steve, and you're outfitting him with diamond armor, an enchanted pickaxe, redstone contraptions, and a base of operations. Vanilla Claude is Steve in his underwear. Once you've maxxed him out, he can take on entire mines while you do something else.

### The 5 pillars

**1. Skills.** Reusable slash commands. You write the prompt once, you call it forever with \`/proposal\` or \`/landing-page\` or \`/scout\`. Skills load on demand, so they don't bloat every context window. Think of them as Claude's muscle memory. Lesson 3.2 covers them in depth.

**2. MCPs (Model Context Protocol servers).** External tools Claude can use. A Playwright server lets Claude control a real browser. A Notion server lets Claude read and write your Notion workspace. A GitHub server lets Claude file issues and PRs. These are Claude's hands reaching into the rest of your stack. Lesson 3.4.

**3. Autonomous loops (the Ralph pattern).** Setups where Claude runs in a loop — fix, test, repeat — without your supervision. You go to bed; Claude is still working. The closest thing to cloning yourself. Lesson 3.5.

**4. Verification (Chain-of-Verification, CoVe).** Pattern where Claude generates code, then critiques its own output, then patches it before showing you. Higher accuracy, fewer bugs in delivered work. It's Claude double-checking itself so you don't have to. Lesson 3.6.

**5. Persistent context (CLAUDE.md + project hygiene).** You already started this in Lesson 2.4. It's pillar #5 because none of the others work well without it — skills need to know who you are, MCPs need to know what they're working on, loops need guard rails.

That's the kit. You might be wondering why everyone isn't already running this setup.

### Why most freelancers don't do this

Three reasons:

1. **They don't know it exists.** They downloaded Claude Code, used it like a chatbot, and stopped exploring.
2. **It feels like extra work.** Setting up skills and MCPs takes a few hours up front. Most people prefer to "just start working."
3. **They don't realize the compounding.** Once you have 5 skills and 3 MCPs wired in, every task starts at 50% completion. The compounding is why the gap between maxxed and not-maxxed grows over time, not shrinks.

This is exactly why the window is open for you. The marketplace doesn't yet reward freelancers for Claude Maxxing — but it pays you the same as the unmaxxed competition for delivering work in a third of the time. That gap is your margin, and it's yours alone until the rest of the marketplace catches up.

### The realistic time investment

To get fully Claude-Maxxed:

- Module 3 (this module) = ~8-10 hours of focused learning + setup over 1-2 weeks.
- Your first 5 custom skills = another 5-10 hours over the following month.
- Your first MCP integrations = ~2-3 hours each.

Total: roughly **25-40 hours** to build the infrastructure that compounds forever.

What does that buy you? A typical Upwork project — landing page, scraper, simple automation — goes from a 4-6 hour job to a 1-2 hour job once you have the right skills and MCPs wired in. Apply that across 30 jobs/month and you're either earning 3x as much per hour or finishing your work by 11am every day. Or both.

### What "fully maxxed" looks like (preview)

By the end of Module 3 you'll have:

- A library of 5-10 custom skills (proposal generator, landing page builder, scraper template, etc.).
- 2-3 MCP servers installed and working (Playwright at minimum, plus one of Notion/Linear/Figma).
- A CLAUDE.md per project plus a global one with your identity.
- An understanding of when to run a Ralph autonomous loop.
- The CoVe verification pattern baked into your important builds.

And then in Module 6 you add:

- The scout agent (which uses everything above) running on a schedule.

That's a workshop. That's the unfair advantage.

### A small reality check

Not every job needs the full kit. A simple "make me a logo" gig doesn't need an autonomous loop and three MCPs. Maxxing is about having the kit available — you reach for what the job demands.

Also: this is freelance work, not a religion. If a skill or MCP isn't earning its keep, retire it. Pillar #6 (unspoken): **be ruthless about what stays in your stack.**

## The build step

No build this lesson. This is the framing — decide whether you're going to commit to the next 6 lessons or skim them. (Recommendation: commit.)

Then browse the Claude Maxxing site itself, briefly, to absorb the culture and the vibe: \`https://claudemaxxing.org\`. You don't need to install anything they recommend yet — the next lessons walk you through the specific pieces.

## Common traps

- **"This sounds overwhelming."** Take it in small bites. One skill, one MCP, one habit per week. By the end of month 3 your setup is unrecognizable from where you started.
- **"I'd rather just power through with prompts."** Sure — for now. The moment you're doing the same kind of job twice, you'll wish you had a skill for it. Build the skill the second time, save hours forever after.
- **"I'm worried about 'AI bloat' — too many tools."** Reasonable concern. Module 9.2 covers the monthly tune-up where you prune dead skills. Until then, default to adding more.

## Check yourself

1. Name the 5 pillars of Claude Maxxing.
2. Why isn't this standard practice yet?
3. What's the realistic time investment to get fully maxxed?

## Next lesson

→ [3.2 — Skills explained: reusable slash commands that load on demand](03-02-skills.md)
`,Ne=`# 3.2 — Skills explained: reusable slash commands that load on demand

## Why this matters

Skills are the single biggest productivity unlock in Claude Code. A skill is a saved prompt that Claude can run whenever you type a slash command. Once you have skills for your common tasks — proposal writing, landing page generation, scraper boilerplate, error triage — you stop writing the same instructions over and over. Your speed goes up; your output quality goes up; your boredom goes down.

## What you'll learn

- What a skill is, structurally and conceptually.
- The anatomy of a skill file.
- Where skills live on your filesystem.
- The difference between built-in skills, user skills, and project skills.
- How to discover what skills are available.

## The lesson

### What a skill is

A skill is a markdown file with a specific structure that Claude Code recognizes. When you type a slash command like \`/proposal\`, Claude finds the matching skill file and loads its instructions into the conversation. The skill tells Claude what to do, in what order, with what conventions.

Think of a skill as a saved expert persona. "Whenever you're being \`/proposal\`, you already know how I write proposals. You know my voice. You know the rules I follow. Now execute on the specifics." You stop retyping the same setup every time.

### Anatomy of a skill

A typical skill file looks like this:

\`\`\`markdown
---
name: proposal
description: Write a tailored Upwork proposal for a specific job posting. Triggers when the user has a job description and wants a draft proposal.
---

# Proposal Writer

You are writing an Upwork proposal for the user. The user will paste a job description. Your job is to write a 150-180 word proposal that:

1. Opens with an observation about the specific job, not a generic intro.
2. Names the pain point in the user's words.
3. Proposes a 3-step approach with realistic times.
4. Ends with a question that proves you read the post.

## Voice rules
- Direct, conversational, no clichés.
- Never start with "I am writing to express interest..."
- Never say "passionate" or "results-driven."
- Short sentences.

## Examples of voice
[paste 2-3 example proposals here]

## Output format
- Plain text.
- 150-180 words.
- No headers, no bullets unless the job is structured (steps, deliverables).
\`\`\`

The top **YAML frontmatter** (\`name:\` and \`description:\`) is the metadata that's loaded into every Claude session at startup. It's how Claude knows the skill exists. The body is loaded only when the skill is invoked. You're not paying to load the full instructions until you actually type \`/proposal\`.

This is **progressive disclosure**: metadata always in context, body only loaded when needed. Same pattern as CLAUDE.md (Lesson 2.4) at the project level — efficient by design.

### Where skills live

Claude Code checks three locations:

1. **\`~/.claude/skills/\`** — your **global / user skills**. Available in every project. This is where you keep your personal toolkit: proposal writer, landing page builder, anything you use across clients.
2. **\`./.claude/skills/\`** — **project skills**. Only available in this project. Best for project-specific automations that don't make sense elsewhere.
3. **Built-in skills** — ship with Claude Code. Things like \`/help\`, \`/init\`, \`/clear\`, \`/config\`.

Each skill is its own file (e.g., \`~/.claude/skills/proposal.md\`). Simple.

### Discovering what you have

Inside Claude Code, type \`/\` and you'll see a list of available slash commands. Built-in commands and your skills both appear there. No separate inventory to maintain.

To list installed plugin-provided skills, run \`/plugin\` or check the Claude Code docs. But for now, you probably don't have any custom skills yet — that's fine. We're building the foundation.

### What skills to write first

For a freelancer, these are the heavy hitters — we'll build the first 2 in Lesson 3.7 and Module 6:

1. **\`/proposal\`** — generate an Upwork proposal from a job description.
2. **\`/scout\`** — score a job listing against your skills and tag it apply/skip.
3. **\`/landing-page\`** — bootstrap a landing page from a brief.
4. **\`/scraper\`** — bootstrap a Python scraper script.
5. **\`/qa\`** — run a 10-step quality check on a project before delivery.
6. **\`/loom-script\`** — draft a 90-second Loom walkthrough from a project's files.
7. **\`/sow\`** — generate a statement of work from a client conversation.

This isn't a checklist for week one. It's what your toolkit looks like by month two or three, after you've done each task a few times and know what good looks like. Build skills as you notice patterns in your work.

### Built-in skills you should know about

Claude Code ships with several useful ones. The most-used:

- **\`/init\`** — bootstrap a CLAUDE.md.
- **\`/clear\`** — reset the conversation.
- **\`/config\`** — settings.
- **\`/help\`** — list all commands.
- **\`/cost\`** — see how much your current session is costing in tokens. Good for keeping an eye on things.
- **\`/agents\`** — manage subagents (advanced, ignore for now).

### Plugin skills from claudemaxxing.org

The claudemaxxing community has published skill stacks you can install. The ones that matter:

- **\`/rnv\`** — CoVe-wrapped verification (we'll cover CoVe in Lesson 3.6).
- **\`/spidey\`** — autonomous dev loop with UI verification.
- **\`/wavybaby\`** — meta-orchestrator that picks which skills to run.
- **\`/steve\`** — full pipeline combining planning + autonomous execution.
- **\`/herobrine\`** — scheduled background agents.

We install these in Lesson 3.3. For now, just know they exist.

### When to write a skill vs. just prompt

Write a skill when:

- You've done the same task 3+ times in a month.
- The task has structure (clear inputs, clear outputs).
- You've refined the prompt enough that you trust it.

Don't write a skill for:

- One-off questions.
- Tasks where every instance is uniquely different.
- Things you haven't done yet — skills come from repetition, not speculation.

A skill that doesn't get used is just clutter. Pick your battles.

## The build step

Two things.

**1. List your existing skills.** Open Claude Code, type \`/\`. Look at what's available. Note any you don't recognize.

**2. Take inventory of patterns.** Open a notes file. List the tasks you've done at least once with Claude that you could imagine doing again. (Things like: proposal writing, landing page, project scaffolding, error triage, scope estimate.) These are your skill candidates. We'll start writing them in Lesson 3.7.

## Common traps

- **"I want to write 20 skills before I do any client work."** Don't. Write 0 skills. Do client work. Notice patterns. Then write a skill. Repeat. You can't write a good proposal skill before you've written five proposals manually.
- **"My skill is 3,000 words long."** Probably too much. Trim. Or split into a few smaller skills. Long skills = sluggish responses + harder to maintain.
- **"My skill should cover every edge case."** No. Cover the 80% case. Edge cases stay in the prompt at invocation time. You'll never finish a skill that tries to do everything.
- **"I copied a skill from someone but it does weird stuff."** Read it first. Skills can have surprising instructions. Don't run untrusted skills (security note — you're giving them access to your filesystem).

## Check yourself

1. What's the difference between a skill's frontmatter (metadata) and its body?
2. Where do user-level skills live on your filesystem?
3. What's the rule for when to write a skill vs. just prompt?

## Next lesson

→ [3.3 — Installing the core skill stack: \`/steve\`, \`/rnv\`, \`/spidey\`, \`/wavybaby\`, \`/herobrine\`](03-03-installing-skills.md)
`,Ee=`# 3.3 — Installing the core skill stack from Claude Maxxing

## Why this matters

You don't have to write every skill yourself. The claudemaxxing.org community has built a public stack covering meta-orchestration, autonomous loops, and verification — all open-source, all battle-tested. Installing them gives you superpowers in under 30 minutes without writing a line of code. This lesson walks you through it.

## What you'll learn

- The 6 skills from claudemaxxing worth installing.
- How to install them safely (and read what you're installing first).
- What to do if you'd rather build your own.
- How to test that each one actually works.

## The lesson

### A safety note first

You're about to run code from the internet. The Claude Maxxing skills are open-source (repo: \`github.com/aaarnv/claude-skills\`, discoverable via \`claudemaxxing.org\`) and widely used, but **always read what you're installing**. Skills are just markdown prompt instructions — readable by you, not compiled binaries — but a malicious skill could still ask Claude to do destructive things on your behalf.

The rule: before you install, open the repo in your browser, read the skill's markdown file, understand what it actually does. Trust comes from reading, not from popularity.

If you're at all uncomfortable with this, **skip to Lesson 3.7** — we'll teach you to write your own equivalents. You won't lose capability, just some community polish.

### The 6 skills, briefly

The current stack (verified at \`github.com/aaarnv/claude-skills\` on 2026-05-15):

**\`/steve\`** — the headliner. Takes a vague goal, generates a PRD (product requirements doc), bootstraps a plan, and runs an autonomous loop to build it. Good for "ship this end to end" workflows.

**\`/steve2\`** — newer variant of \`/steve\`. Same pipeline, different tuning. Check the repo for specifics — both are maintained.

**\`/rnv\`** — "Read and Verify." Wraps a request in a Chain-of-Verification loop: Claude writes something, audits its own output against docs and known patterns, then patches what it finds. Higher accuracy at the cost of latency. You'll use this one constantly.

**\`/spidey\`** — one-shot autonomous dev loop with UI verification. Good for "build me a UI feature" workflows where you want Claude to also visually verify the result via Playwright. Needs the Chrome DevTools MCP (Lesson 3.4) to work.

**\`/wavybaby\`** — meta-orchestrator. You describe what you want; it picks which other skills to run, in what order. Useful when you don't know which skill fits, or when a task spans multiple domains.

**\`/herobrine\`** — scheduled background agent runner. Uses macOS \`launchd\` or Linux \`cron\` to run Claude tasks on a schedule. You'll use this in Module 6 to automate your Upwork scout.

### How to install

Open Claude Code in a *separate* directory from your client work — somewhere safe like \`~/claude-projects/learning/maxxing-install/\`. You're about to install globally, so don't do this in a client project.

The repo publishes each skill as an installable unit. Here's the full set:

\`\`\`
npx skills add aaarnv/claude-skills@rnv
npx skills add aaarnv/claude-skills@steve
npx skills add aaarnv/claude-skills@steve2
npx skills add aaarnv/claude-skills@spidey
npx skills add aaarnv/claude-skills@wavybaby
npx skills add aaarnv/claude-skills@herobrine
\`\`\`

You don't have to install all of them at once. Recommended order: start with \`/rnv\` (immediate value, zero risk), then add others as you need them.

The \`npx skills\` tool copies the skill's markdown file into \`~/.claude/skills/\` — it's available next time you launch Claude Code, in any project.

### Verify the install

Restart Claude Code. Type \`/\` and look for the new commands — you should see \`/steve\`, \`/rnv\`, \`/spidey\`, \`/wavybaby\`, \`/herobrine\` in the autocomplete list.

Quick sanity check:

\`\`\`
/help rnv
\`\`\`

Should print what \`/rnv\` does. If you see "command not found," the install didn't stick — re-run the \`npx skills add\` command and watch for errors.

### Test each on something tiny

Don't trust the install blindly — test each skill on a throwaway task before you use it on client work.

**Test \`/rnv\`:**

\`\`\`
/rnv Write a Python function that converts a CSV row into a dict. Verify by reading the Python csv docs.
\`\`\`

You should see Claude write the function, critique it against the actual Python docs, then revise. This is the verification loop in action — you'll use this pattern constantly.

**Test \`/steve\`:**

\`\`\`
/steve Build a simple personal weekly-planner app: a single HTML file with a 7-day grid where I can add notes per day, persisted in localStorage. No backend.
\`\`\`

Claude should generate a plan, then start executing autonomously. Watch the loop work. Let it run for a minute or two, then interrupt with \`Ctrl+C\` if it's doing what you expect — no need to let it finish, you're just verifying the skill loads and runs.

**Test \`/spidey\`:** Skip for now — needs the Chrome DevTools MCP first (Lesson 3.4).

**Test \`/herobrine\`:** Skip for now — we'll use it in Module 6 to schedule the scout agent.

**Test \`/wavybaby\`:**

\`\`\`
/wavybaby I have a job posting I want to apply to. Pick the best skills to use to evaluate fit and draft a proposal.
\`\`\`

It should suggest a sequence — maybe \`/scout\` then \`/proposal\`. We haven't built those skills yet, but \`/wavybaby\` will at least show you what it would orchestrate. This is useful when you have a vague goal and don't know which skill fits.

### Updating the stack

The Claude Maxxing skills get periodic updates — bug fixes, new features, tuning. To update, re-run the \`npx skills add\` command for each skill you installed. The tool will overwrite the old version.

Schedule a check during your monthly tune-up (Lesson 9.2) so you don't fall behind.

## The build step

Three options. Pick one.

**Option A — Install the full stack.** Open the repo in your browser (\`github.com/aaarnv/claude-skills\`), read what each skill does, then run the install commands above in a fresh Claude Code session. Test each skill on a throwaway task before you use it on real work.

**Option B — Cherry-pick one.** Install only \`/rnv\` — lowest risk, highest immediate value. Skip the rest until you're comfortable with the pattern.

**Option C — Build your own equivalents.** Skip this lesson entirely and move to Lesson 3.7, where we teach you to write your own skills from scratch. You lose some community polish, but you keep full control. The rough equivalents:
  - Instead of \`/steve\`: manually run plan → verify → execute (patterns from Lessons 1.5 and 3.7).
  - Instead of \`/rnv\`: manually wrap big requests with "now critique what you just produced and fix it."
  - Instead of \`/herobrine\`: write your own cron job (Lesson 6.5).

Whichever you pick, **write down what you installed** in a note somewhere. Future you will thank present you when you can't remember which skills are installed or where they came from.

## Common traps

- **"Install script failed silently."** Re-run the command and actually read the error output this time. Or paste it into Claude and ask what broke — usually it's a missing dependency or permission issue.
- **"Skills installed but don't show in \`/\`."** Restart Claude Code. The skill index is cached on launch — a restart picks up the new files.
- **"My install added a bunch of stuff to my shell config."** The \`npx skills\` tool shouldn't touch your shell config, but if something did, check what changed (\`git diff\` if your dotfiles are in git, or just open \`~/.zshrc\` / \`~/.bashrc\`). If you don't like it, comment it out.
- **"I installed something I shouldn't have."** Delete the file from \`~/.claude/skills/<skill-name>/\`. Restart Claude. Gone. Skills are just markdown files in a known directory — nothing scary about uninstalling.

## Check yourself

1. What does \`/rnv\` do, briefly?
2. Where do installed skills live on your filesystem?
3. What's the "safer alternative" if you don't want to install third-party skills?

## Next lesson

→ [3.4 — MCP servers: giving Claude hands and eyes](03-04-mcps.md)
`,Oe=`# 3.4 — MCP servers: giving Claude hands and eyes

## Why this matters

Skills tell Claude what to do. MCPs give Claude the *ability* to do it. An MCP (Model Context Protocol server) is a connector that exposes external tools — a real browser, a Notion workspace, a database, a design file — to Claude as callable functions. Once you have MCPs installed, Claude isn't limited to your filesystem; it can interact with the actual internet, your accounts, your tools. This is the moment Claude stops being a chatbot and starts being an operator with real reach.

## What you'll learn

- What MCP is and how it differs from a Skill.
- The 4 MCPs worth installing as a freelancer.
- How to install an MCP (general pattern + worked examples).
- The security implications and how to think about trust.

## The lesson

### What MCP is

MCP stands for **Model Context Protocol**. It's a standard for how AI tools (like Claude Code) talk to external services. Each MCP is a small program that exposes a set of tools (e.g., "open URL," "take screenshot," "search Notion") in a format Claude can call like built-in functions. Some MCPs run locally on your machine, others are hosted remotely by the service (Notion, GitHub, etc.).

When Claude sees an MCP is connected, it can invoke those tools as part of its work. So "go open this Upwork job and read the description" stops being a thing you do manually — it becomes a thing Claude does via the Playwright MCP.

### The 4 MCPs worth installing as a freelancer

**1. Playwright (browser automation).**

What it does: lets Claude open URLs in a real Chromium browser, click buttons, fill forms, take screenshots, read DOM content.

Why it matters: for any job involving a web interface — scraping, UI testing, automating a SaaS tool, taking screenshots for client deliverables — this is the workhorse.

**2. Filesystem (broader read).**

What it does: lets Claude read files outside the current project folder, with explicit scope rules.

Why it matters: useful for cross-project work and for pulling reference material from elsewhere. Optional — most beginners can skip.

**3. GitHub.**

What it does: lets Claude create issues, PRs, view repos, manage workflows on GitHub via the API.

Why it matters: when clients use GitHub (most technical clients do), Claude can interact with their repos as a real collaborator. Speeds up handoffs.

**4. One workspace MCP — Notion OR Linear OR Slack.**

What it does: lets Claude read/write your workspace tool of choice.

Why it matters: client communication and project notes often live in these. Connecting Claude means it can pull context from past sessions, write status updates, etc.

Don't connect all three — pick the one you already use heavily. If you don't use any of them yet, **skip this one** for now.

### How MCPs are installed

You register MCPs with Claude Code's built-in \`claude mcp\` CLI:

\`\`\`
claude mcp add <name> <connection-details>
\`\`\`

The command writes the config for you. Confirm with \`claude mcp list\` (outside Claude Code) or \`/mcp\` (inside Claude Code).

Where to find MCPs: the Anthropic Directory at **\`claude.ai/directory\`** has a browsable list of vetted connectors. Start there before searching npm.

The worked examples below show the two most common patterns: local servers (like Playwright) and remote HTTP servers (like Notion).

### Worked example: Playwright MCP (browser automation)

The official Playwright MCP is maintained by Microsoft. One command:

\`\`\`
claude mcp add playwright -- npx @playwright/mcp@latest
\`\`\`

That's it. Restart Claude Code, run \`/mcp\` to confirm Playwright shows up. The first time it runs, Playwright downloads a Chromium binary (~250 MB, one-time).

**Test:**

\`\`\`
Use the Playwright MCP to open https://news.ycombinator.com and tell me the top 3 story titles.
\`\`\`

Claude opens a real browser, navigates, scrapes the page, and replies with the titles. **The first time you see this, it feels like magic.** Because it kind of is.

**Optional environment variables** (set with \`--env KEY=value\` in \`claude mcp add\`):

- \`PLAYWRIGHT_MCP_HEADLESS=true\` — run without a visible browser window (recommended for scout-agent style use).
- \`PLAYWRIGHT_MCP_BROWSER=chromium\` — pick browser (chromium/firefox/webkit).

### Worked example: Notion MCP (remote HTTP)

Notion hosts an MCP server at \`mcp.notion.com\`. You don't install anything — you just register the URL:

\`\`\`
claude mcp add --transport http notion https://mcp.notion.com/mcp
\`\`\`

On first use, Claude Code triggers an OAuth flow via \`/mcp\` (you'll see a "click to authenticate" link). You sign in with Notion, approve the scopes, done.

Test: \`Find my Notion page called "Project Plans" and summarize the first three bullets.\`

### Inside Claude Code

To see status of all registered MCPs:

\`\`\`
/mcp
\`\`\`

It lists each server, tool count, and connection state. If a server shows "failed," that's where you start debugging.

### Security: MCPs see what you let them see

When you install an MCP, you're giving Claude (through it) access to that service. Some implications:

- **Browser MCPs** can navigate to any site. They could, in theory, read your logged-in sessions in that browser instance. Most run a fresh browser by default, but verify.
- **Account MCPs** (Notion, Linear) need credentials. Treat those credentials carefully. Use minimum-scope tokens — read-only when possible.
- **Database MCPs** can execute SQL. Read-only DB users are safer.

Two safety habits:

1. **Scope tokens narrowly.** Only the access Claude needs for what you're doing.
2. **Audit periodically.** Once a quarter, list installed MCPs and ask "do I still use this?" Remove ones you don't.

### What MCPs you don't need yet

Database MCPs (Postgres, MySQL), Figma, Stripe — all overkill for early freelance work. Install when a client job requires them, not before.

## The build step

Install the **Playwright MCP** at minimum. It's the highest-leverage one. Steps:

1. Look up the current install command at \`https://docs.claude.com/en/docs/claude-code/mcp\` (Anthropic occasionally updates the package and config format).
2. Install. Register. Restart Claude.
3. Verify: \`/mcp\` should list it.
4. Test:
   \`\`\`
   Open https://example.com using Playwright. Take a screenshot. Tell me what's on the page.
   \`\`\`

You should get a screenshot saved to your project folder and a textual description.

**Optional second install:** the MCP for your workspace tool (Notion / Linear / etc.) if you actually use one.

## Common traps

- **"\`/mcp\` says no MCPs installed but I installed one."** Restart Claude Code completely. Then check that \`~/.claude/mcp.json\` actually has the entry.
- **"Playwright wants to download Chromium and it's huge."** Yes, ~250MB. One-time. Let it.
- **"My Notion integration can't see anything."** You forgot to share the pages with the integration. Open a page → top-right menu → Connections → Add your integration.
- **"I gave the integration too many permissions."** Revoke and recreate. Tokens are easy to rotate.

## Check yourself

1. What does MCP stand for and what does it do?
2. Which single MCP is highest-priority for a freelancer to install first?
3. What's the security principle when scoping MCP tokens?

## Next lesson

→ [3.5 — The Ralph pattern: autonomous loops that work while you sleep](03-05-ralph-pattern.md)
`,Ye=`# 3.5 — The Ralph pattern: autonomous loops that work while you sleep

## Why this matters

Most Claude usage is "ask, answer, ask, answer" — interactive. The Ralph pattern is the opposite: you give Claude a goal and let it loop on its own, fresh context every iteration, until the goal is done. People have used this to build entire programming languages, replace $50,000 contracts with $300 of API spend, and ship overnight work that would have taken weeks. It's powerful and a little dangerous — this lesson teaches the safe version.

## What you'll learn

What the Ralph pattern is and where the name comes from. The three ingredients you need to run a loop safely. When to reach for Ralph vs. when to stay interactive. And a practical example you'll run — a poker game built by an agent while you watch.

## The lesson

### The pattern

Named after a blog post by Geoffrey Huntley titled "Ralph Wiggum as a software engineer" (Simpsons reference — Ralph being naive but persistent). The core idea:

1. You write a goal in a file (e.g., \`prompt.md\`).
2. A script runs Claude with that prompt.
3. When Claude exits — done or stuck — the script restarts Claude with a fresh context window and the same prompt.
4. Claude reads the state of the project (the files Ralph last left), figures out what's next, and continues.
5. Loop until the goal is done or you stop it.

The trick is that **state lives in files, not in conversation history**. So every loop iteration is "fresh brain, but same project on disk." No context rot. No drift. Infinite stamina.

### The three required ingredients

Three things make a Ralph loop work.

First, **a clear goal file**. Specific and verifiable. "Build me an app" is too vague — Claude will wander. "Build a CLI tool that takes a CSV of leads and outputs an enriched CSV with each company's LinkedIn URL, using the Apollo API, and writes tests" is much better. The more concrete, the less drift.

Second, **a way to relaunch Claude on exit**. This is a small shell script — watches for Claude's exit, restarts it. Or just a \`while\` loop. We'll write one in a minute.

Third, **a way to know when to stop**. Either a max-iterations counter (we'll use this), a "STOP" marker file the agent writes when it's done, or your finger on \`Ctrl+C\` when you check on it. Without this, the loop runs forever or until you run out of API credits.

### The safety rules

Ralph loops use \`--dangerously-skip-permissions\` (remember lesson 2.5). That means full yolo — Claude can write, delete, run anything. So you need guardrails.

Run only inside a git repo where every iteration's diff is reviewable and you can always \`git reset --hard\` if it goes sideways. Commit before you start the loop — that's your "known good" state. Run in a folder you can afford to lose, not your client production code.

Set a max iteration count. 50 is a reasonable cap for most tasks; 20 is plenty for experiments. And don't actually leave it overnight on iteration 1 — watch a few iterations live first, then walk away for an hour. You want to see it handle a mistake or two before you trust it unsupervised.

For serious runs — anything that touches real APIs or costs more than $10 — use a sandboxed environment like Vercel Sandbox, Docker, or a VM. That's module-level work, not this lesson, but you'll see it in practice when we build the scout agent in Module 6.

### A minimal Ralph script

A pure-bash version (Mac / WSL):

\`\`\`bash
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
\`\`\`

The prompt file (\`prompt.md\`) might look like:

\`\`\`
You are working on [goal]. Read the project state from CLAUDE.md and any progress files. Continue from where the previous iteration left off. If the goal is fully met, write 'STOP' to a file named ./STOP and exit. Otherwise, make as much progress as possible this iteration, then exit cleanly.
\`\`\`

You launch with \`bash ralph.sh\` and walk away (briefly).

### When to use Ralph

Reach for Ralph when the task is well-defined and verifiable, with clear sub-tasks that can be tackled incrementally. The kind of work where interactive iteration would be too slow — a huge codebase, 30 similar files that all need the same change, a tedious migration. You know what done looks like; you just don't want to babysit every step.

Don't use Ralph when the task requires constant creative direction (like subtle UX polish), or when you haven't tested it interactively first to see if your prompt actually works. And definitely not on production code, at least not until you've run Ralph on a dozen experiments and trust your instincts on when it's safe. Cost is the other check — if the loop could balloon to $100 without a clear stopping condition, rein it in first.

A quick note on cost. Ralph loops consume Claude usage. On Claude Max 5x ($100/mo), you can run modest loops occasionally without worry. On the API ($5–$15 per million tokens, varies by model), a long Ralph run can hit $20–$100 quickly if you're not watching. Set a max iteration count, check the output every few iterations, and watch \`/cost\` if you're using Claude Code interactively.

For the scout agent you'll build in Module 6, we'll use very short Claude invocations on a cron schedule — not a full Ralph loop — so costs stay in the $1–$5/month range. Ralph is powerful, but you don't need it for everything.

### Variant: short loops with checkpoints

Instead of one giant Ralph run, most people do **short loops with manual checkpoints**. Run 5 iterations, then stop. Review what's been built, commit, update the prompt with any course corrections, then run 5 more iterations. Repeat until done.

This is what actually happens in practice. Pure-autonomous overnight runs make great demos, but hybrid is the norm. You get the speed of automation with the steering of interactive work.

## The build step

Set up a small Ralph loop on something you don't care about. Here's a safe, fast example:

\`\`\`
Build a static HTML poker game where I can play heads-up against the computer. Goal: it runs in the browser, has a deck, deals cards, lets me bet, decides who wins. No persistence, no backend, plain HTML/CSS/JS only.
\`\`\`

New folder: \`~/claude-projects/learning/ralph-experiment/\`. Run \`git init\`. Create \`prompt.md\` with the goal above plus the Ralph instructions from the minimal script section. Create \`ralph.sh\` with the script above and make it executable: \`chmod +x ralph.sh\`. Double-check you have nothing important in the folder, then run: \`bash ralph.sh\`.

Watch the first 3–5 iterations live. If it's going well, let it run another 5–10 with occasional check-ins. Stop when there's a working poker game or the iterations cap out.

Then \`git log --oneline\` to see how many commits Ralph made. Open \`index.html\` in your browser to see the result. This experiment teaches you one thing: yes, this actually works.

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
`,_e=`# 3.6 — \`/verify\` and Chain-of-Verification: making Claude double-check itself

## Why this matters

Claude hallucinates confidently. Most of the time it doesn't matter — you'll catch the error before shipping. But in a few specific situations, the hallucination is silent: the code *looks* right, *runs* in your test, and then breaks at the client's site. The fix is one extra step: ask Claude to audit its own output against the actual docs before you ship.

## When to use \`/verify\`

Use it when shipping code that involves any of these:

- **API integrations** — Claude invents method names, parameter shapes, and auth headers. Verifying against the live docs catches this.
- **Cryptographic / signature verification** — wrong hash algorithm or canonicalization fails silently in tests, accepts forged input in production.
- **Specific library APIs** — Claude confuses similar libraries (\`requests\` vs \`httpx\`, AWS SDK v2 vs v3) and outputs plausible-looking-but-wrong code.
- **Anything involving money or PII** — the cost of a hallucination is real.

Don't bother for: brainstorming, copy editing, code that's purely your own logic, throwaway scripts, anything you'll test yourself in 30 seconds.

## How to use it

Pick your flavor.

**1. Inline in any prompt** — tack one line on the end:

\`\`\`
[your request]

Before finalizing, list the 5 most important factual claims in your answer. Rate confidence 1-10 on each. For anything under 8/10, actually verify against the relevant docs. Then revise.
\`\`\`

**2. The \`/verify\` skill** (from Claudemaxxing's \`/rnv\`, or write your own) — wraps the above into a slash command so you don't retype it:

\`\`\`
/verify Write a Python script that uses the Stripe API to list all customers, paginated, with retry on rate-limit errors.
\`\`\`

Same behavior. Use whichever you'll actually remember to run.

If you didn't install \`/rnv\` and want a permanent version, here's the full skill — save it as \`~/.claude/skills/verify.md\`:

\`\`\`markdown
---
name: verify
description: Wrap a request in a verification loop. The model produces a draft, audits its factual claims against live docs, then emits a corrected final answer.
---

# Verify

For the user's request:
1. Produce a first-draft answer.
2. List the testable claims. For each: claim, confidence (1-10), how to verify.
3. Actually verify anything under 8/10 confidence by reading the relevant docs or running the code.
4. Produce the final answer.
5. End with: "Verified: [...]. Still uncertain: [...]."

Be ruthless about confidence. "Probably correct" is 6, not 9. If you can't verify a weak claim, soften the language in the final answer.
\`\`\`

## What it costs

CoVe roughly doubles your response time and burns more tokens — Claude has to draft, audit, lookup docs, then re-draft. Worth it when you're shipping API code or handling money. Overkill for throwaway scripts and brainstorming.

## What it doesn't fix

- **Things that don't have public docs to verify against** — proprietary APIs, your client's internal systems, undocumented edge cases. If you've got the docs, drop them in the project folder and Claude will read them. If you don't, CoVe can't help.
- **Subtle logic bugs** — CoVe checks factual claims, not whether your algorithm is correct. Tests still matter.
- **Bad prompts** — if your initial request was vague or contradictory, the verification can't rescue it. Re-prompt.

## The build step

Run the same request twice. Once vanilla, once with \`/verify\`:

\`\`\`
Vanilla:
Write a Python function that uses the Stripe API to list all subscriptions for a customer, including expanded line items.

Then \`/clear\` and:

/verify Write a Python function that uses the Stripe API to list all subscriptions for a customer, including expanded line items.
\`\`\`

Read both outputs. Note where the verification version corrected something. The diff is usually small but load-bearing — exactly the kind of detail that would have wasted a client's afternoon.

## Common traps

- **Verifying everything.** Slow and unnecessary. Reserve this for the 4 categories above — API code, crypto, library calls, money/PII. Don't verify your README edits.
- **Trusting the verification.** Claude can still hallucinate the audit itself. Pair \`/verify\` with actually running the code before you ship. Belt + suspenders.
- **The final answer buried under audit notes.** Sometimes the corrected code ends up below three paragraphs of methodology. Tell the skill: "Put the corrected final answer first, audit notes after."

## Check yourself

1. Name the 4 categories where \`/verify\` is worth using.
2. What's the one-line addition you can tack onto any prompt to get the verification effect?
3. Why isn't \`/verify\` a substitute for tests?

## Next lesson

→ [3.7 — Writing your own first skill (and adding it to your stack)](03-07-writing-your-own-skill.md)
`,$e=`# 3.7 — Writing your own first skill (and adding it to your stack)

## Why this matters

You've seen what skills are (Lesson 3.2) and you've installed some (Lesson 3.3). Now we make one. Your own. This lesson walks through the design and authoring of a real skill — \`/proposal\` — that you'll use every time you apply for an Upwork job. By the end, you'll know the rhythm of skill authoring well enough to write your next one in 30 minutes.

## What you'll learn

- The 5-step process for designing a useful skill.
- How to write a clear frontmatter and body.
- How to test a skill on real input.
- The "iterate the skill itself" loop.
- A finished \`/proposal\` skill you can use immediately.

## The lesson

### The 5-step process

**1. Pick a task you've already done at least 3 times.** Skills are codified habits. You can't codify what you haven't done.

**2. Write down the inputs.** What does the user pass in? (For \`/proposal\`: the job description.)

**3. Write down the outputs.** What should the skill produce? (For \`/proposal\`: a 150-180 word draft proposal.)

**4. Write the rules.** What does the skill have to obey? (For \`/proposal\`: voice rules, length, format, things to avoid.)

**5. Write 2-3 examples** that exemplify the rules. (Critical — see Lesson 1.3.)

When you have these 5 items, you have a skill. Wrapping them in a markdown file is mechanical.

### Frontmatter

The frontmatter is YAML at the top of the file:

\`\`\`markdown
---
name: proposal
description: Generate a tailored Upwork proposal from a pasted job description. Use when the user has a job posting and wants a draft proposal in their voice.
---
\`\`\`

- **\`name\`** — the slash command name. \`name: proposal\` → \`/proposal\`. Lowercase, no spaces.
- **\`description\`** — when this skill should be used. Be specific. Claude reads this metadata in every session and uses it to decide whether to auto-suggest the skill.

That's it for required metadata. Optional fields exist for advanced cases (\`tools:\`, \`model:\` etc.) but you don't need them for v1.

### The body

The body is everything below the frontmatter. It's the actual prompt that runs when the skill is invoked. Structure:

1. **A one-line statement of what you do.**
2. **Required inputs** (what the user has to provide).
3. **Step-by-step process** if the skill is procedural.
4. **Rules** the output must obey.
5. **Voice / format constraints.**
6. **Examples** of good outputs.

Keep it under 1,500 words. Most skills are 300-800.

### A finished \`/proposal\` skill

Save this to \`~/.claude/skills/proposal.md\`. Edit the examples to be **your** voice (or, for now, leave the example voice — you can replace it after Module 5).

\`\`\`markdown
---
name: proposal
description: Generate a tailored Upwork proposal from a pasted job description. Use when the user has a job posting and wants a draft proposal in their voice. Output is a 150-180 word proposal in plain text.
---

# Proposal Writer

You are drafting an Upwork proposal for the user. The user will paste a job description. Your job is to produce a 150-180 word proposal that reads like the user wrote it — direct, observant, no clichés.

## Required input
- A job description (pasted by the user).

## Optional input
- A brief about how this user thinks about the job ("I'd approach it like X" or "remember I specialize in Y").

## Process
1. Read the job description carefully. Identify:
   - The client's pain point in their own words.
   - The specific deliverable they want.
   - Anything they've tried before (especially if a previous freelancer failed).
   - Their budget or timeline if stated.
2. Draft a proposal that:
   - Opens with an observation about the specific job. Never a generic greeting.
   - Names the pain point in plain words.
   - Proposes a 2-3 step approach with realistic time estimates.
   - Ends with one clarifying question that proves the freelancer actually read the post.

## Voice rules
- Direct. Short sentences. Conversational.
- No "I am writing to express interest..."
- No "passionate," "results-driven," "synergy," "leverage," "ecosystem."
- No emojis unless the job post itself uses them.
- It's okay to push back lightly if the scope is suspicious.
- Address the client by "you," not "the client."

## Output format
- Plain text. 150-180 words.
- No headers, no bold, no bullet points unless the job describes deliverables in a numbered list (then mirror that structure).
- End with a question (no "Looking forward to hearing from you").

## Examples of good proposals

### Example 1
"Saw your post. You need a CSV-to-Shopify migration with custom fields preserved. I've done this 4 times. The thing that bites people is image hosting — if your images are still in the old store, the new store has to re-fetch them, and it's slow. Quick question: where are your product images today, CDN or in-store? Plan: I scope your file in a 15-min call, build the import script, run a small batch (10 SKUs) to verify, then run the full migration. 3 days. $500 fixed. What's your image situation?"

### Example 2
"Your last freelancer ghosted — sucks. Here's how I work to avoid that: daily updates (even one line), payment in two halves, three-day turnaround on the spec before I touch code. The Klaviyo + abandoned cart + welcome series is doable in 4-5 days, $700-$900 fixed depending on how many products you want pulled into the feed. One question: are your Shopify product images already in Klaviyo or do they need to be pulled fresh?"

### Example 3
"Read your post twice. You're not just looking for someone to set up a chatbot — you want it to use your existing FAQs as the knowledge base. That's the unsexy part most people miss. Plan: I scrape your FAQ page, structure it into a retrieval index, wire the chatbot to use it, then test against 20 sample questions you give me. 4 days, $400 fixed. Which platform are you on — Intercom, Crisp, custom?"
\`\`\`

That's a complete, ready-to-use skill. Save it as \`~/.claude/skills/proposal.md\`.

### Test the skill

Restart Claude Code (so it picks up the new skill). Type:

\`\`\`
/proposal

[paste a real Upwork job description here]
\`\`\`

Read the output. Does it follow the voice rules? Does it sound like you (or, for now, like the example voice)?

If it drifts, edit the skill. Tighten the rules. Replace the examples. Iterate. You'll usually go through 3-5 cycles of skill refinement before the output is reliably what you want.

### The "iterate the skill itself" loop

Skills aren't write-once. The lifecycle:

1. Write v1. Use it for 5 real tasks.
2. Note where it falls short. Edit the skill — usually clarifying a rule or replacing a weak example.
3. v2. Use it for 5 more. Edit again.
4. By v3 or v4, the skill is solid for months.
5. When your work shifts (new niche, new client type), revisit.

You're not just writing prompts. You're growing a personal library of muscle memory.

### Skill ideas to write next

After \`/proposal\`, the highest-leverage skills for an Upwork freelancer are:

- **\`/scope\`** — turn a vague client message into a structured SOW. Output: a markdown SOW with sections for Goal, Deliverables, Out-of-Scope, Timeline, Acceptance Criteria.
- **\`/loom-script\`** — write a 90-second walkthrough script from a project's files.
- **\`/qa\`** — run a 10-step pre-delivery check.
- **\`/scout-score\`** — score a job description against your fit (we build this in Module 6).
- **\`/refactor-copy\`** — rewrite copy to be punchier.

Pick one. Repeat the 5-step process.

## The build step

Write your own \`/proposal\` skill. Use the template above as a starting point, but:

1. Save it as \`~/.claude/skills/proposal.md\`.
2. Test it on 3 real Upwork job postings (find them at \`upwork.com/jobs\` — no need to apply yet).
3. Note one thing that didn't work. Edit the skill. Test again.
4. Commit the skill to a private git repo (you can have a \`~/.claude/\` repo if you want to back up your skills + global CLAUDE.md). Or just back up the file.

## Common traps

- **"My skill works the first time but drifts on the third try."** Probably your examples are inconsistent. Make sure all 2-3 examples are doing the same thing.
- **"Claude is ignoring my voice rules."** The rules might be too abstract. Replace abstract rules with concrete examples ("don't say 'passionate'" + show 3 proposals that don't say it).
- **"My skill is 2000 words long."** Probably too much. Trim. The instructions should be tight; the examples carry most of the weight.
- **"I want my skill to read another file."** It can. Just instruct it: "Read CLAUDE.md before drafting." Skills can call on files like any other prompt.

## Check yourself

1. What's the 5-step process for designing a useful skill?
2. What are the two required frontmatter fields?
3. Why are examples often more important than rules?

## Next lesson

→ Module 4 begins: [4.1 — Project 1: A landing page from a screenshot or competitor URL](04-01-project-landing-page.md)
`,He=`# 4.1 — Project 1: A landing page from a screenshot or competitor URL

## Why this matters

Landing pages are Upwork's #1 small-budget category. Deliver one in 2-4 hours at $300-$600 and you have a business. This project teaches the most efficient workflow: input is a reference (a screenshot or a competitor URL), output is a clean, deployable landing page in your client's voice. You'll build the *repeatable process*, not just one page — so you can do this 5 times a month, not once.

## What you'll learn

- The "reference-driven" workflow that compresses landing page builds.
- How to extract structure from a competitor URL.
- How to make the page yours, not a clone.
- The deliverable package clients actually want.

## The lesson

### Why "from a screenshot or URL" is the right approach

When a client asks for a landing page, 95% of them already have one in mind. They've seen a competitor's site or a SaaS they admire. The fastest path to a happy client is to lift the *structure* of that reference (sections, hierarchy, flow) and replace the content with theirs. Not a clone — a structurally informed original.

This sounds shady. It's not. Every designer in the world does this. You're not stealing CSS or copy — you're learning the proven *information architecture* of the reference and giving your client the same bones with different skin.

### Reference implementation

A complete, validated landing page is at [\`examples/landing-page-template/\`](../examples/landing-page-template/). Single HTML file, ~230 lines, all accessibility/SEO hygiene passing, mobile-responsive, no JS, no build step. Open it in your browser to see what "delivery-quality" looks like before you brief Claude.

The README in that folder explains the choices (why CSS variables, why \`clamp()\` for type, why no JS, why a CSS gradient instead of an image). Worth a 10-minute read before you start building.

When you build for a client, the move is: **copy this template into the client project, then ask Claude to keep the structure but swap content, copy, and colors** based on the project's CLAUDE.md. Much faster than starting from a blank page, and the result is consistent.

### The workflow

**Step 1 — Get the reference.**

Either:
- A URL the client provided ("I like how stripe.com/pricing looks").
- A screenshot the client sent.
- A page you picked because it fits the client's niche.

**Step 2 — Use Playwright MCP to capture it.**

In Claude Code (with Playwright MCP from Lesson 3.4):

\`\`\`
Open https://example.com using Playwright. Take a full-page screenshot and save it as reference.png. Then read the page DOM and produce a structural outline of it — list every major section in order, with what it contains (hero, social proof, features, pricing, CTA, footer, etc.).
\`\`\`

You now have:
- \`reference.png\` — visual reference.
- A bullet outline of the structure.

**Step 3 — Brief the build.**

Create \`CLAUDE.md\` in the project folder with:

\`\`\`markdown
# Landing page for [client name]

## What this is
A landing page for [client name], a [what they do]. Reference structure: see structure.md. Reference screenshot: reference.png.

## Style
- [colors / fonts / tone client wants]
- Mobile-first.
- Single index.html with inline CSS. No JS. No build tools.

## Content
- Hero headline: [...]
- Subhead: [...]
- 3 benefits: [...]
- Testimonial: [...]
- CTA: [...]
- Contact: [...]

## What to avoid
- AI-generic copy.
- Stock-photo vibes.
- Excessive whitespace below the fold.
\`\`\`

You fill in the client's specifics. The reference's structure becomes the skeleton.

**Step 4 — Generate the page.**

\`\`\`
Read CLAUDE.md and structure.md. Look at reference.png for visual cues — colors, type weight, density. Build index.html in our style and with our content, mapping our sections to the reference's information architecture. Use inline CSS. Keep it under 500 lines. Output the file only — no commentary.
\`\`\`

You'll get a first draft in 30 seconds.

**Step 5 — Iterate.**

Open \`index.html\` in a browser. Use the Iterator pattern (Lesson 1.4):

- "Tighten the hero. Subhead is too long."
- "Add a bit more contrast to the CTA button — currently it blends in."
- "The benefits section feels flat. Give it more visual rhythm."

5-10 iterations and the page is at delivery quality.

**Step 6 — QA with Playwright.**

\`\`\`
Open index.html in Playwright at viewport 375x800 (mobile) and 1440x900 (desktop). Take screenshots of both. Tell me 3 issues you see at each viewport. Then propose fixes.
\`\`\`

Fix the issues Claude finds. This is your pre-delivery polish.

**Step 7 — Deploy.**

\`\`\`
vercel
\`\`\`

(or whatever host the client wants — many want it on their existing domain, in which case you hand them the HTML file and instructions).

### The deliverable package

When you hand this off, you don't just send the file. You send:

1. **The live URL** (preview on Vercel).
2. **The source code** (zip or GitHub link).
3. **A 90-second Loom video** walking the client through the page (we cover Looms in Module 7.5).
4. **A short README** explaining how to make text edits even if they're not technical.

Total time: 2-4 hours for a small site, 4-8 hours for medium. Client pays $300-$800. That's $100-$150/hour without trying.

## The build step

Build a landing page for a fictional client. Pick:

- **Persona:** a local business near you that doesn't have a great site (a swim school, a coffee roaster, a yoga studio, a wedding photographer — anyone with bad web presence).
- **Reference:** find one excellent site in their niche (search "best swim school websites" or similar).

Then run the workflow above. Build the page. Iterate until it's better than the reference. Deploy to Vercel. You now have project #1.

If you have a real friend who runs a small business, offer to build them this site for free or trade. Real client > fictional one. Either way, you'll have a deliverable for your Upwork portfolio.

## Common traps

- **"My version looks too similar to the reference."** Push it harder. Different palette, different typeface, different photography vibe. The structure is shared; everything visible should be yours.
- **"Without JS, my landing page feels static."** It's fine. Most landing pages don't need JS. If you absolutely need a contact form, use a service like Formspree (single tag, no JS).
- **"Client wants WordPress."** Different workflow. We don't cover WordPress in this course because it's slower and more legacy. Refer the job out or use a Webflow / Framer / Vercel-deployed static site instead.
- **"The reference is huge and I built a 7000-line monstrosity."** Cut sections. Landing pages benefit from ruthless trim.

## Check yourself

1. Why is using a reference structure ethical, not lazy?
2. What's the MCP that captures the reference visually and structurally?
3. What's in the deliverable package besides the HTML file?

## Next lesson

→ [4.2 — Project 2: A scraper that emails a daily report](04-02-project-scraper-report.md)
`,qe=`# 4.2 — Project 2: A scraper that emails a daily report

## Why this matters

The second most common Upwork job category is "scrape this and put it in a spreadsheet (or email me a summary)." It's so common because every business owner has some recurring info they manually check (competitor prices, new listings on a site, mentions of their brand). You can productize this. Build the scraper, schedule it, email the report. $200-$500 per setup, plus often a monthly retainer for maintenance. By the end of this lesson, you have one in your portfolio.

## What you'll learn

- The simple scraper architecture you'll reuse for every job.
- Python + requests + BeautifulSoup basics (Claude writes; you understand).
- How to send a daily email from a script.
- How to schedule the scraper to run automatically.
- The version that works locally vs. the version you hand off to a non-technical client.

## The lesson

### Reference implementation

A complete, validated scraper + email digest template lives at [\`examples/scraper-template/\`](../examples/scraper-template/). It actually works — I ran it against Hacker News while writing this lesson and it pulled 30 stories on the first try.

What's in it:
- \`scrape.py\` — fetch with retries, parse, dedupe, send digest. ~150 lines, heavily commented.
- \`requirements.txt\` — 3 deps: requests, beautifulsoup4, python-dotenv.
- \`.env.example\` — credentials template (with the Workspace-Gmail caveat from above).
- \`README.md\` — setup, scheduling, customization guide.

Use it as the starting point for any "scrape X and email me" client gig. Module 4.2's architecture is exactly what's implemented. You replace \`SOURCE_URL\` and the \`parse_items()\` function for each new site; rest stays.

### The architecture

Every "scrape + report" job has the same four pieces:

1. **Scraper** — Python script that fetches data from a website and structures it.
2. **Storage** — saves what was found (CSV file, SQLite, or just keeps last-seen).
3. **Notifier** — sends an email/Slack/Sheet update with new findings.
4. **Scheduler** — runs the whole thing on a cron.

That's it. Each job differs only in the source site and the report format. Build it once, swap parts per client.

### Project to build

Let's say you have a client who runs a real estate agency in Dubai. They want to know whenever a new villa in a specific neighborhood lists under $2M. Right now they check Bayut or Property Finder every morning over coffee, manually scrolling through the same 40 listings they saw yesterday to spot the two new ones. They hate it. You'll build:

- A scraper that visits the search URL.
- Filters for new listings since yesterday.
- Emails the client a summary.

This pattern works for monitoring job boards, e-commerce price changes, marketplace listings, news mentions — anything with a public URL that updates daily.

### Step 1 — Set up the project

\`\`\`
mkdir -p ~/claude-projects/clients/2026-05-real-estate-scout
cd ~/claude-projects/clients/2026-05-real-estate-scout
git init
claude
\`\`\`

Create \`CLAUDE.md\`:

\`\`\`markdown
# Real estate scout

## What this is
A daily scraper that hits [Bayut/Property Finder] for villa listings in [neighborhood], under AED 2M. Filters for new listings since yesterday. Emails the client a clean digest by 7am.

## Stack
- Python 3.
- requests + BeautifulSoup for scraping (no Selenium unless we hit JS-rendered pages).
- A local SQLite file for de-duplication (or a simple JSON state file).
- SMTP for email (via the client's Gmail, App Password).
- Cron for scheduling (Mac launchd or Linux cron).

## What to avoid
- Aggressive scraping. 1 request per page per day max. Friendly User-Agent.
- Hardcoded secrets. All credentials in .env, .env is in .gitignore.
- Anything that gets the client banned from the source site.
\`\`\`

### Step 2 — Generate the scraper

\`\`\`
Read CLAUDE.md. Build scraper.py that:
1. Fetches the search results page from [SOURCE URL].
2. Parses listing cards: title, price, link, photo URL, area in sqft, agent name.
3. Saves results to seen.json (de-duplication by listing URL).
4. Identifies "new" listings (URLs not in seen.json from yesterday).
5. Prints the new listings to stdout, formatted as Markdown.

Use only requests + bs4. Add error handling: retry on transient failures, log clearly.

Output the file. Don't run it yet.
\`\`\`

Claude generates \`scraper.py\`. Read it. Run it (\`python scraper.py\`). See what comes out.

You may need to tweak the parsing — every site has its quirks. Iterate. "The 'price' field is coming through as 'Price: AED 1,200,000.' Strip the prefix and parse to int."

### Step 3 — Wire up email

Create a \`.env\` file (and add \`.env\` to \`.gitignore\`):

\`\`\`
SMTP_SERVER=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=client@example.com
SMTP_PASS=app-password-here
RECIPIENT=client@example.com
\`\`\`

For Gmail, use an [App Password](https://myaccount.google.com/apppasswords) — not the regular Gmail password. The client generates one for you. Works great for personal Gmail accounts. But if your client uses a \`@company.com\` work email (Google Workspace), App Passwords are usually disabled by the admin. In that case, switch to a transactional email provider like Resend, Postmark, or SendGrid — the script sends from a domain you control instead of the client's inbox. Cleaner anyway, and no wrestling with Workspace policies.

\`\`\`
Add to scraper.py: read SMTP settings from .env (using python-dotenv). After identifying new listings, send an email to RECIPIENT with subject "Daily villa digest — [date]" and body listing each new listing (title, price, link, photo). Use plain text and a basic HTML version. If no new listings, send "No new listings today" so the client knows the scraper ran.
\`\`\`

Run again. Check the inbox. The email should arrive.

### Step 4 — Schedule it

Now make it run automatically. On Linux or WSL, add a cron job:

\`\`\`
crontab -e
\`\`\`

Add this line:

\`\`\`
0 6 * * * cd ~/claude-projects/clients/2026-05-real-estate-scout && /usr/bin/python3 scraper.py >> scraper.log 2>&1
\`\`\`

Runs at 6am daily. On Mac you can use cron the same way, or ask Claude to generate a launchd \`.plist\` if you want the native macOS scheduler.

### Step 5 — Make it client-friendly

Your client isn't going to run cron. They don't want to. Two paths:

**Host it for them.** Deploy on a cheap VPS (DigitalOcean $5/month droplet, or fly.io free tier) or use a Vercel cron job. They never see the code. You charge a setup fee + a small monthly retainer ($30-$100/month) to keep it running. This is the right default for most gigs.

**Hand them a one-file app.** Wrap it with \`pyinstaller\` so it's a double-clickable executable and use OS-native scheduling. Heavier, more brittle, but works if the client has strong opinions about hosting.

### Step 6 — Deliver

The deliverable to the client:

1. The live scraper running on schedule.
2. A short Loom (Module 7.5) showing how it works, what to do if something breaks.
3. The first day's email so they see the output.
4. A simple admin page (optional) where they can change the search criteria.

## The build step

Build this end to end. Doesn't matter if there's no real client — pick a site you actually care about and a question you want answered daily. Some ideas:

- New jobs on Upwork matching your search (this is literally the scout agent from Module 6 — bonus).
- New books added to a publisher's catalog.
- Price changes on a specific Amazon product.
- New mentions of a keyword on Hacker News or Reddit.

Build it. Schedule it. Get one real email tomorrow morning. Commit to git. Put a description of what you built into your portfolio's "recent work" section.

## Common traps

**"The site blocks me / returns 403."** Some sites detect bot traffic. Add a normal User-Agent header, rate-limit to one request per page per day. If they actively fight scrapers, switch to Playwright with stealth mode or find an alternate source (RSS, API, sitemap).

**"My Gmail isn't sending."** You're using the regular password instead of an App Password. Gmail requires App Passwords for SMTP. Generate one at the link in step 3.

**"Cron didn't run."** Cron is finicky about paths and environment. Always use absolute paths in the cron command, always log output to a file (\`>> scraper.log 2>&1\`), read the log when it fails silently.

**"Client is on Windows and there's no easy cron."** Use Task Scheduler, or host it on a server. Don't ask the client to leave their laptop on 24/7.

## Check yourself

1. What are the 4 pieces of every scrape-and-report architecture?
2. Why must Gmail SMTP use an App Password instead of a regular password?
3. What's a clean way to deliver this to a non-technical client?

## Next lesson

→ [4.3 — Project 3: A no-code integration replacement (Zapier killer for one workflow)](04-03-project-zapier-killer.md)
`,Fe=`# 4.3 — Project 3: A no-code integration replacement (Zapier killer for one workflow)

## Why this matters

Most small businesses have one or two janky Zapier workflows that cost them $30-$100/month and break or require manual re-authentication every few weeks. You can offer a "I'll replace this with a custom script that's reliable and free to run" service. It's an easy sell — the client saves $30-$100/month, you charge $300-$800 once. They love you, you get paid, and the recurring savings let you upsell more workflows.

## What you'll learn

- How to identify which integrations are easy to replace.
- A reusable architecture for two-SaaS workflows.
- A worked example: Typeform → Google Sheets + Slack notification.
- How to host these for free or near-free.
- How to price the service.

## The lesson

### What's easy to replace, what's not

The easy stuff: one-to-one mappings. "When X happens in SaaS A, do Y in SaaS B." No transformations, no branching logic. The source SaaS fires a webhook when something happens, your script catches it and calls the destination API. Both APIs are documented and use simple auth — API keys or basic OAuth. This is the sweet spot.

Skip anything with complex branching, OAuth token refresh gymnastics, or sources that don't fire webhooks AND don't have a queryable API (you'd be forced to scrape, and that's fragile). For your first 2-3 projects, stick to the simple bucket. You'll finish faster, the client will be happier, and you'll build a working pattern you can reuse.

### The architecture

Two flavors: webhook receiver (better) and polling (fine).

**Webhook receiver** is the clean one. The source SaaS fires a webhook to your script's URL when something happens. Your script processes the data and calls the destination API. Deploy this as a tiny serverless function on Vercel's free tier. It costs $0/month at low volume and reliability is very high because you're reacting in real time.

**Polling** is the fallback when the source doesn't fire webhooks. Your script runs on a schedule — every X minutes or hours — checks for new data, processes it, and forwards. Deploy this as a cron job (Vercel cron, GitHub Actions cron, or a $5 droplet if you need more control). Costs $0-$5/month. Reliability is high but responses are delayed by however often you poll.

Prefer webhooks when available. They're faster, cheaper, and simpler.

### Worked example: Typeform → Sheets + Slack

The scenario: a small business has a Typeform contact form. Every submission should:

1. Land in a row of a Google Sheet (their CRM).
2. Trigger a Slack message to a sales channel.

Currently they're using Zapier. It costs $40/month. They want it cheaper and more reliable.

**Build it.**

\`\`\`
mkdir -p ~/claude-projects/clients/2026-05-typeform-relay
cd ~/claude-projects/clients/2026-05-typeform-relay
git init
claude
\`\`\`

CLAUDE.md:

\`\`\`markdown
# Typeform → Sheets + Slack relay

## What this is
When a Typeform survey is submitted, push the response to a Google Sheet and ping a Slack channel. Replaces a Zapier setup costing $40/month.

## Stack
- Vercel serverless function (Node.js).
- Typeform's webhook fires on submission.
- Google Sheets API (service account credentials).
- Slack incoming webhook URL.

## Conventions
- Single file: api/webhook.js
- All credentials in Vercel env vars, never in code or git.
- Log all events for debugging.
\`\`\`

Tell Claude:

\`\`\`
Read CLAUDE.md. Build api/webhook.js that:
1. Receives POST from Typeform (verify signature — look up Typeform's current signature header and algorithm in their docs at help.typeform.com; as of the last public docs they used a \`Typeform-Signature\` header with HMAC-SHA256, but verify the current format yourself with /verify before writing the verification code).
2. Extracts: name, email, message (Typeform has a specific JSON shape — fetch their current webhook payload format).
3. Appends a row to the Google Sheet (sheet ID + range from env).
4. Posts a Slack message via incoming webhook URL.
5. Returns 200 OK on success, logs failures clearly.

Use only Node built-ins where possible. If you need googleapis or @slack/webhook, add a package.json with minimum dependencies. ALWAYS use /verify (CoVe — Lesson 3.6) before finalizing — webhook signature verification is exactly the kind of detail where hallucination breaks production code silently.
\`\`\`

Signature verification protects the client from forged webhooks — a subtly wrong implementation (wrong header name, wrong hash algorithm) accepts garbage and looks like it works in testing. Run \`/verify\` against Typeform's live docs before you ship.

Claude generates the function, verifies the Typeform docs (the payload shape is specific and easy to get wrong), and outputs working code.

**Deploy.**

\`\`\`
vercel
\`\`\`

You get a URL like \`https://typeform-relay-xxx.vercel.app\`.

**Wire it up:**

1. In Typeform, set the webhook URL to your Vercel function URL.
2. In Vercel, set the env vars: \`TYPEFORM_SECRET\`, \`GOOGLE_SHEETS_ID\`, \`GOOGLE_SERVICE_ACCOUNT_JSON\` (the contents of a service account key), \`SLACK_WEBHOOK_URL\`.

**Test.**

Submit the Typeform yourself. Check the sheet (new row?). Check Slack (new message?). Check Vercel logs (any errors?).

If everything works, you have a $40/month Zapier replacement for $0/month, more reliable, fully under the client's control. Now let's talk about what this is worth.

### Pricing this service

Typical Upwork posts for this kind of work pay **$200-$500** for a setup. You can do it in 2-4 hours including testing. Sell it as a package: "Replace your Zapier workflow with a hosted custom script. $400 one-time. I host on your Vercel account for free. 30-day bug-fix guarantee."

The client immediately sees ROI: $400 once vs. $40/month pays back in 10 months, then they keep saving. They tell their network. You get more work.

### A maintenance retainer

For a small fee ($25-$50/month per workflow), offer:

- Monthly health check.
- Bug fixes if anything breaks.
- Updates when APIs change.

Most clients will say yes. It's bigger margin than the setup fee (you do maybe 30 minutes of work per month).

### Other "two-SaaS" workflows worth productizing

Once you've done one, the second is 2x faster. Pattern-bank:

- Calendly bookings → CRM + email reminder sequence.
- Stripe payments → Slack notification + Sheet log + send invoice via Resend.
- Gmail filter → save attachment to Drive + log to Sheet.
- Form (Typeform/Tally/Jotform) → Notion database row.
- New WooCommerce order → Discord notification + Sheet log.

Build a portfolio of 5 of these and you have a productized service.

## The build step

Pick a real workflow you'd want for yourself. Some ideas:

- Form on your portfolio site → Slack DM to yourself.
- New Upwork message → push notification (using Pushover or ntfy).
- Weekly: your bank email arrives → extract balance → log to Sheet.

Build it. Deploy it. Use it for a week. When it survives the week without breaking, add it to your portfolio.

## Common traps

- **"The source SaaS doesn't have a webhook."** Polling is fine. Just be aware of rate limits and don't poll faster than necessary.
- **"OAuth feels complicated."** It is, slightly. Start with services that use API keys (Slack incoming webhooks, Resend, simple webhook receivers). Skip OAuth-heavy services (Salesforce, HubSpot) for your first few.
- **"Vercel logs are noisy."** Add a simple log filter. Or use a logging service like Logtail (free tier).
- **"The client doesn't have a Vercel account."** Walk them through creating one — it's free, takes 2 min. Or host it on your own account and they pay you a small hosting fee in the retainer.

## Check yourself

1. What's the difference between a webhook-based integration and a polling-based one?
2. Why is "replace this Zapier workflow" an easy sell to small businesses?
3. What's a reasonable price for a one-workflow replacement?

## Next lesson

→ [4.4 — Project 4: A Chrome extension that solves one annoying problem](04-04-project-chrome-extension.md)
`,Be=`# 4.4 — Project 4: A Chrome extension that solves one annoying problem

## Why this matters

Chrome extensions are surprisingly underrated as a service. People will pay $300-$1000 for a tiny custom extension that fixes a single annoyance in their daily workflow. They're fast to build (Claude does most of the work), they're visible (lives in the browser bar), and they make you look impressive to clients. By the end of this lesson, you have one in your portfolio.

## What you'll learn

- The minimum architecture of a Chrome extension (it's smaller than you think).
- How to scaffold one with Claude in 30 minutes.
- A real example: "Auto-fill my standard email signature on any web form."
- How to publish (or just side-load) for clients.
- The kind of jobs that ask for this.

## The lesson

### Chrome extension anatomy

A Chrome extension is just a folder with:

- **\`manifest.json\`** — declares what the extension is, what it can do, what permissions it needs. Must specify \`"manifest_version": 3\`.
- **Service worker** (replaces V2's background page) — declared as \`"background": { "service_worker": "background.js" }\` in the manifest. Runs only when an event triggers it; cannot keep persistent state.
- **\`content.js\`** (optional) — runs inside web pages.
- **\`popup.html\` + \`popup.js\`** (optional) — the little UI that appears when you click the extension icon.
- **\`icons/\`** — 16x16, 48x48, 128x128 PNG icons.

That's it. You can ship a useful extension with just 3-4 files totaling under 200 lines.

### Manifest V3 — what it requires (and what trips people up)

**Manifest V3 is the current standard** (verified at \`developer.chrome.com\` 2026-05-15). V2 is being phased out across all Chrome channels; new submissions to the Chrome Web Store must be V3. There are no V4 announcements yet.

The architectural shifts in V3 that bite beginners (and Claude, if you don't pin them in CLAUDE.md):

1. **Service workers replace background pages.** They run on-demand and shut down when idle. **Do not store state in module-level variables** — use \`chrome.storage.local\` or \`chrome.storage.session\` instead. State in variables vanishes when the service worker terminates.
2. **No remotely hosted code.** All JS must be bundled in the extension. You cannot \`<script src="https://cdn..."><\/script>\` external scripts. This breaks many "use this library from a CDN" patterns Claude might generate from training data.
3. **\`webRequest\` blocking is gone.** Use \`declarativeNetRequest\` instead if you want to block/redirect network requests.
4. **Promises instead of callbacks.** Most Chrome APIs are promise-based in V3; mixing V2-style callbacks will break.

**Pin these as project rules in CLAUDE.md** when you build an extension:

\`\`\`
- Manifest V3 only. Set \`"manifest_version": 3\` explicitly.
- Background = service worker (not background page).
- No remote scripts; all JS bundled locally.
- Use chrome.storage.local for any state that must survive worker shutdown.
- Use declarativeNetRequest, not webRequest blocking.
- Use promise-based Chrome APIs, not callbacks.
\`\`\`

This single block prevents 80% of the bugs Claude introduces in extension projects from training data biased toward V2.

### Project: "Auto-canned-response" extension

The scenario: you reply to Upwork messages a lot. Most start with one of three phrases ("Read your post twice…", "Saw your job…", etc.). You want a button that injects your chosen phrase into any text field.

(Same pattern works for customer support agents, recruiters, sales reps — anyone who types similar things repeatedly.)

### A complete working example to learn from

A minimal but real, working extension is at [\`examples/chrome-extension-starter/\`](../examples/chrome-extension-starter/). The exact "canned responses" extension described in this lesson. Load it in Chrome (\`chrome://extensions\` → Developer mode → Load unpacked → pick the folder) and you have a working extension to dissect.

It's the right shape: a \`manifest.json\` (validated MV3), a service-worker \`background.js\` (with comments explaining the MV3 lifecycle pitfalls), a \`popup.html\`/\`popup.js\` pair, an \`options.html\`/\`options.js\` pair, and a README explaining what each file does and where you'd extend it for paying clients.

Reading the example *before* asking Claude to scaffold your own is the fastest way to spot when Claude generates outdated V2 patterns. You know what good looks like; you'll notice when the output looks wrong.

### Step 1 — Scaffold it

\`\`\`
mkdir -p ~/claude-projects/clients/2026-05-canned-responses
cd ~/claude-projects/clients/2026-05-canned-responses
git init
claude
\`\`\`

CLAUDE.md:

\`\`\`markdown
# Canned Responses extension

## What this is
A Chrome extension (Manifest V3) that adds a button to any focused text field. Clicking opens a small popup listing my saved phrases. Selecting one injects it into the text field at the cursor position.

## Features (v1)
- Phrases stored in chrome.storage.local.
- Options page (chrome-extension://[id]/options.html) to add/edit/delete phrases.
- Floating button appears when a text input gets focus.
- Keyboard shortcut Cmd+Shift+R (or Ctrl+Shift+R on Win) opens the picker.

## Stack
- Pure JS, no frameworks.
- Manifest V3.
- No external API calls — fully local.

## Avoid
- Manifest V2 (deprecated).
- Excessive permissions in manifest — only what's needed.
- Storing phrases in localStorage (use chrome.storage.local).
\`\`\`

Tell Claude:

\`\`\`
Read CLAUDE.md. Build the extension. Output all the necessary files. Use a minimal but clean visual design for the popup and options page. After generating, list the files and explain in 3 lines how I load and test it.
\`\`\`

Claude generates \`manifest.json\`, \`content.js\`, \`popup.html\`, \`popup.js\`, \`options.html\`, \`options.js\`, plus icons (it'll suggest placeholder PNGs you can replace).

### Step 2 — Load it in Chrome

1. Open Chrome.
2. Go to \`chrome://extensions/\`.
3. Toggle "Developer mode" (top-right).
4. Click "Load unpacked."
5. Select your project folder.

The extension appears in your toolbar. Click it — popup opens. Add some phrases. Go to any text field on any site. Try injecting.

### Step 3 — Iterate

Things you'll want to fix in v2:

- "The popup is too small."
- "The keyboard shortcut conflicts with something."
- "I want a button to clear the field before inserting."

Use the Iterator pattern. 5-10 cycles and v2 is solid.

### Step 4 — Hand off to a client

Three options:

**A. Publish to the Chrome Web Store.** Requires a $5 one-time developer registration. Takes a day or two of review. Public. Discoverable. Good if you want the extension to also be a marketing tool.

**B. Private hosting via .crx file + private channel.** Generate a .crx, host it on the client's domain. Browser will need them to allow unpacked extensions, slightly annoying.

**C. Side-load.** Easiest. The client loads the unpacked folder just like you did in dev. Works for a single client; not great for distribution.

For Upwork gigs, B or C is usually right. Save publishing for productized SaaS later.

### Pricing

Common Upwork jobs for "build me a Chrome extension that does X":

- Simple (single feature, ~200 lines, no auth): $200-$500.
- Medium (multiple features, some API integration): $500-$1500.
- Complex (sync across devices, OAuth, paid SaaS backend): $1500+.

Build a few simple ones to start. Stay in the "1-3 hour" range until you have 3-5 reps.

### Where these gigs come from

Common Upwork search terms that surface this work:

- "chrome extension"
- "browser extension"
- "modify [SaaS X] interface"
- "auto fill"
- "scraper extension" (these often want an extension that pulls data from a page they're logged into — Playwright won't work because of auth)

Filter for these in your scout agent (Module 6).

## The build step

Build a Chrome extension that scratches your own itch. Some genuinely useful ideas:

- **Highlight repeated phrases** — useful for editors and copy reviewers.
- **One-click summarize this page** — call Claude API with the page text, popup with the summary. Use \`claude-haiku-4-5\` for the model — low latency and cost are critical when the user is staring at the popup.
- **Save selected text to a Notion page** — useful for researchers.
- **Inject a "convert to USD" badge next to any price on Amazon** — useful for global shoppers.

Pick one. Build it. Use it for a week. Add it to your portfolio.

## Common traps

- **"Manifest V3 won't let me do X."** Check whether you actually need that permission. V3 is stricter on purpose. Most "but I need V2" cases turn out to have a V3 path.
- **"The extension stops working when I close Chrome."** Background scripts in V3 are event-based, not persistent. Design around that.
- **"My icons look bad."** They probably are. Use 128px-base icons designed crisply. Or generate clean ones with an AI image tool and crop.
- **"It works locally but Chrome warns about it being unpacked."** Expected for non-published extensions. Mention this to the client up front.

## Check yourself

1. What's the minimum file set for a Chrome extension?
2. Why must you use Manifest V3?
3. What are three ways to hand a finished extension to a client?

## Next lesson

→ [4.5 — Project 5: A niche AI chatbot trained on a knowledge base](04-05-project-niche-chatbot.md)
`,Ge=`# 4.5 — Project 5: A niche AI chatbot trained on a knowledge base

## Why this matters

"Build me an AI chatbot for my [business / website / docs]" is one of the hottest job categories on Upwork in 2026. Most freelancers approach it wrong — they try to fine-tune models or set up complex infrastructure. The simple, correct approach is **retrieval-augmented generation (RAG)**: stuff the client's content into a vector index, and have the chatbot retrieve the relevant chunks before answering. With Claude + a managed vector DB, this is a 1-day build for $500-$1500. The infrastructure is boring now, which means you can build fast and charge well.

## What you'll learn

RAG demystified, the 4-component architecture you'll use on every chatbot job, a worked example using a client's docs, how to ship it as an embeddable widget, and the pricing tiers that work.

## The lesson

### What RAG is in 60 seconds

Without RAG, you ask a chatbot "what's our refund policy?" and it makes something up.

With RAG, before answering, the chatbot:

1. Takes your question and converts it to a "vector" (a list of numbers representing meaning).
2. Searches a database of your content (also stored as vectors) for the most similar chunks.
3. Retrieves the top 3-5 chunks (usually a paragraph or two each).
4. Sends them to the LLM along with your question: "Given these passages from our docs, answer the user's question."
5. LLM produces an answer grounded in the actual content.

That's it. No fine-tuning. No model retraining. The whole thing runs on existing infrastructure.

### The 4 components

**1. Content source.** What you're indexing. Docs, FAQ, website pages, PDFs, transcripts. For a website, you scrape every page.

**2. Vector index.** A database that stores embeddings (the vector form of your content). Options:
- **Pinecone Starter (free)** — managed, simple, and as of 2026 the free tier includes 2 GB storage, up to 5 indexes, *plus* 5M embedding tokens/month and 500 rerank calls/month using their bundled inference models (\`llama-text-embed-v2\`, \`multilingual-e5-large\`, \`sparse-english-v0\` for embeddings; their rerank model). This means a small client project can run end-to-end on Pinecone alone with no separate embedding provider. Verified at \`pinecone.io/pricing\` 2026-05-15. Next tier ("Builder") is $20/mo flat.
- **Supabase pgvector** — Postgres with vector support, low cost. Better when the client already uses Postgres or you want vectors in a SQL database alongside structured data.
- **Local files** (for small corpora — under 10,000 chunks). LangChain or LlamaIndex with a JSON file. Zero cost, zero infrastructure, but no concurrent access.

**3. The retrieval + generation logic.** Code that takes a question, queries the index, sends to LLM, returns answer.

**4. The interface.** Where the client's users interact with it. Options:
- A standalone web page (you host).
- A widget you embed in the client's site (a small \`<script>\` tag).
- A Slack bot, Discord bot, Intercom integration, etc.

### Worked example: FAQ chatbot for a small SaaS

The client has 60 pages of help docs and an FAQ. Customers email support with questions that are already answered in the docs, because customers don't read docs. The client wants a chatbot on their site that answers from the docs first, escalating to email only when stumped. Classic support deflection play — you've seen this job posting a hundred times.

**Step 1 — Scrape the docs.**

\`\`\`
mkdir -p ~/claude-projects/clients/2026-05-saas-chatbot
cd ~/claude-projects/clients/2026-05-saas-chatbot
git init
claude
\`\`\`

\`\`\`
Build scrape.py that:
1. Crawls https://docs.example.com/ — follow internal links, don't go off-domain.
2. For each page, extracts the visible text (skip nav, footer).
3. Splits each page into chunks of ~500 tokens, with 50-token overlap.
4. Saves chunks to chunks.jsonl, with fields: source_url, title, chunk_text.

Use requests + bs4. Be polite — 1 req/sec.
\`\`\`

Run it. You should end up with \`chunks.jsonl\` containing a few hundred chunks.

**Step 2 — Build the index.**

The cleanest 2026 path is to let Pinecone embed for you (their Starter tier includes embedding inference, so you don't have to provision a separate embedding provider for small jobs):

\`\`\`
Build index.py that:
1. Reads chunks.jsonl.
2. Uploads each chunk to a Pinecone index configured with their \`llama-text-embed-v2\` integrated embedding model. Pinecone embeds the text server-side when you call upsert with raw text — no need to run embeddings locally.
3. Skips chunks already indexed (idempotent via Pinecone's metadata).

Use the PINECONE_API_KEY from .env. Use the \`pinecone\` Python SDK.
\`\`\`

If you outgrow Pinecone's free tier (rare for client projects under a few thousand chunks), Voyage AI is the recommended dedicated embedding provider that pairs well with Claude — but verify their current pricing yourself at the time of building.

Run it. The chunks are now searchable by meaning, not just keyword.

**Step 3 — Build the chat logic.**

\`\`\`
Build chat.py that:
- Accepts a question.
- Generates an embedding for the question.
- Queries the index for the top 5 chunks.
- Sends them to Claude with this system prompt: "You are a helpful support agent for [client]. Use the provided context to answer. If the context doesn't cover it, say 'I don't know — please email support@example.com.' Quote the source URL of any specific claim."
- Returns Claude's reply.

Wrap as a FastAPI app with one endpoint POST /chat. Add CORS for the client's domain.
\`\`\`

Test locally: \`python chat.py\`, then \`curl -X POST http://localhost:8000/chat -d '{"question": "how do I cancel my subscription?"}'\`.

**Step 4 — Build the widget.**

A simple chat bubble in the corner of the client's site. ~150 lines of HTML + JS.

\`\`\`
Build widget.html — a self-contained chat widget. It's a floating bubble in the bottom-right of the page. Click to open a chat panel. Sends questions to the chat API. Displays answers with markdown rendering. Mobile-friendly. The client embeds it with a single <script> tag.
\`\`\`

Claude generates the widget. You host both the API (Vercel/Fly) and the widget script (CDN or Vercel static).

**Step 5 — Deploy and embed.**

\`\`\`
vercel
\`\`\`

Get a URL. Client adds \`<script src="https://your-deploy.vercel.app/widget.js"><\/script>\` to their site. Done.

### Pricing this service

Three tiers worth offering:

- **Basic** ($500-$800): scrape one site, simple FAQ chatbot, widget embed. No CMS sync, no auth.
- **Mid** ($1500-$3000): includes scheduled re-indexing (so the bot stays current), basic analytics, customization of look/voice.
- **Premium** ($5000+): integrated with the client's CRM/Intercom, escalation to human agent, multi-language, custom UI.

Start with Basic. Once you can build it in a day, raise the price. The work doesn't change — your speed does.

### Common variations

- **Document Q&A bot** (employee-facing): same architecture, gated by SSO.
- **Lead-qualifying chatbot** (marketing site): scripted flow + RAG for spec questions.
- **Voice chatbot** (call centers): wrap the above with Twilio or a voice provider.
- **Multi-source chatbot** (Notion + GDrive + website): just index multiple sources.

### Maintenance

Index drift is the big one — content changes, the bot serves stale answers. Solve with:

- Scheduled re-scraping (cron — Lesson 4.2's pattern).
- Versioned indexes (if v2 breaks, roll back to v1).

Charge a monthly retainer ($50-$200) for ongoing index maintenance.

## The build step

Build a smaller version of this for yourself. Pick a knowledge base you have access to:

- The Claude Code docs (\`https://docs.claude.com/en/docs/claude-code/\`).
- A long PDF you'd like to query (a textbook, a contract, a transcript).
- A blog you read regularly (scrape the archive).

Build the 4 components. Skip the widget if you want — query it from the command line. Use a local FAISS index instead of Pinecone if you want zero-config.

When it works, write it up as a portfolio project. Even better: deploy a small one for free and let people try it.

## Common traps

- **"My chatbot makes things up."** RAG isn't a perfect hallucination shield. Tighten the system prompt: "Only answer using the provided context. If unsure, say so." Lower the LLM temperature. Increase the number of chunks retrieved.
- **"It retrieves the wrong chunks."** Your chunks might be too big or too small. Try 300-500 tokens with 50-token overlap. Or rerank retrieved chunks (Voyage and Cohere offer rerankers).
- **"The widget isn't styled like the client's site."** Pass theme variables. Or let the client customize CSS. An hour on widget styling is the difference between "looks pro" and "looks like you dropped an iframe on their site and called it done."
- **"Token costs are high."** Cache embeddings (don't re-embed unchanged content). Use \`claude-haiku-4-5\` for the response, not \`claude-sonnet-4-6\` — fast and cheap for short answers. Only escalate to Sonnet for complex multi-step questions.

## Check yourself

1. What does RAG stand for, in plain words?
2. What are the 4 components of a RAG chatbot system?
3. Why is RAG cheaper than fine-tuning a model?

## Next lesson

→ [4.6 — Packaging each project: README, demo video, before/after, price tag](04-06-packaging-projects.md)
`,ze=`# 4.6 — Packaging each project: README, demo video, before/after, price tag

## Why this matters

A built project isn't a portfolio project until it's *packaged* for someone else to evaluate. The five projects you built in this module are raw materials. This lesson turns each one into a presentable portfolio piece that closes Upwork clients. Same projects, 10x more leverage.

## What you'll learn

- The 5 elements of a great portfolio project page.
- A reusable README template.
- How to make a 60-90 second demo video without spending money.
- How to "package" a project even when it was built for fun.
- The portfolio site layout for someone with 5 projects.

## The lesson

### The 5 elements

Every portfolio project should have these, on a single page (or in a single PDF):

1. **The hook.** One sentence that names the value, not the tech. "Save a real estate agency 5 hours/week of competitor scanning" beats "Python scraper using BeautifulSoup."
2. **The before/after.** What was the problem? What does the solution do?
3. **A demo.** Video > GIF > screenshots > text. 60-90 seconds. Show the thing working.
4. **What I built.** A few sentences of *how* it works, in plain English. Tech stack at the bottom, not the top.
5. **A clear ask.** "Want one like this? Hire me on Upwork → [link]." Don't make people guess what to do next.

These five elements turn a GitHub repo into a sales page. The projects you built in Module 4 are already done — this lesson is about framing them so clients understand what they're looking at.

### Real example of all 5 elements together

Before the template, here's what a single project page looks like when all 5 elements are present. This is the chrome-extension-starter example (from \`examples/chrome-extension-starter/\`) reframed as a portfolio piece:

---

> # Canned Responses — Chrome Extension
>
> > Save 30+ minutes a day for support reps who type the same phrases all day.
>
> ## The problem
> Support reps, recruiters, and salespeople type the same opening phrases dozens of times per day. Existing solutions are either over-engineered SaaS (Magical, Briskine — $10/mo and a learning curve) or per-app shortcuts (Mac Text Replacement, doesn't work in browser-based tools). I wanted something free, browser-native, and 90-second to learn.
>
> ## What this does
> - Toolbar button in Chrome opens a popup with your saved phrases.
> - Click a phrase → it's inserted at your cursor in any text field.
> - Keyboard shortcut \`Cmd+Shift+R\` opens the picker without taking your hands off the keyboard.
> - Options page to add/edit/delete phrases.
> - Phrases persist locally — survive Chrome restarts.
>
> ## Demo
> [60-second Loom showing me using it in Gmail, Upwork, and Notion]
>
> ## How it works
> Manifest V3 extension. Service worker seeds default phrases on install. Popup queries \`chrome.storage.local\`, builds the list, and on click uses \`chrome.scripting.executeScript\` to inject text into the active tab's focused element. Options page is a separate HTML page that edits the same storage. About 250 lines total across 6 files.
>
> ## Tech stack
> - Manifest V3, vanilla JS (no frameworks, no build).
> - \`chrome.storage.local\` for persistence.
> - \`chrome.scripting\` API for cross-page text injection.
>
> ## What it took
> - Time: 2.5 hours from blank folder to working extension.
> - Lines of code: ~250 (across 6 files).
>
> ## See it live
> [GitHub: source](https://github.com/yourname/canned-responses) — load unpacked in Chrome.
>
> ## Want one?
> [Hire me on Upwork](your-upwork-url) — similar single-feature extensions are $300-$500 and ship in 2-3 days.

---

Every section earns its place: the hook is concrete, the problem is named in the client's vocabulary, the demo shows it working, the "how it works" gives a technical-curious client confidence without burying anyone, and the "want one" makes the next step obvious.

### The reusable README

Each project folder should have a \`README.md\` like this:

\`\`\`markdown
# [Project name]

> [One-sentence hook — what value this delivers, who for]

## The problem
[2-3 sentences. What was broken or annoying before this existed.]

## What this does
[3-5 bullets. Plain English. What the user experiences.]

## Demo
[Embedded Loom video or GIF]

## How it works (briefly)
[3-5 sentences. What the architecture is. Mention key pieces of the stack: "Vercel function listens for Typeform webhooks, parses the payload, writes to Google Sheets via service account, pings Slack via incoming webhook."]

## Tech stack
- [List, with versions if relevant]

## What it took
- Time: [X hours]
- Lines of code: [Y]

## See it live
[Link to live URL if applicable]

## Want one?
[Hire me on Upwork](your-upwork-url) — typical similar projects are $X-$Y and ship in Z days.
\`\`\`

This format works for landing pages, scrapers, integrations, extensions, chatbots — every project in Module 4.

### Making the 60-90 second demo video

Tool: **Loom** (free tier is fine). Or **CleanShot X** if you're on Mac. Or just QuickTime screen recording + your phone's voice memos app for voiceover if you want to avoid talking live.

Structure:

- **0:00-0:10** — "Hi, I'm [name]. This is [project], built for [audience]."
- **0:10-0:20** — Show the problem. "Before this, you'd have to manually [X]."
- **0:20-1:00** — Demo the solution. Click through the live thing. Talk through what's happening.
- **1:00-1:20** — Mention the tech stack briefly. "Vercel function, Sheets API, Slack webhook. About 60 lines of code."
- **1:20-1:30** — Call to action. "If this would help your business, I'm on Upwork — link in description."

Keep it tight. No long intros. No dead air. Re-record if it sucks — the third take is always better than the first. Five takes is normal for people who do this professionally.

### Packaging "personal" projects

If you built it for yourself (no real client), don't pretend otherwise — but reframe it as a case study:

> *Built this for myself to monitor when my favorite Hacker News stories climb the front page. Same pattern works for any RSS-style monitoring — competitor blogs, marketplace listings, search results. The architecture below is what I'd reuse for a paid version.*

Honest, useful, sells the *capability* even though the original use case was personal. Clients don't care if you had a paying customer yet — they care if you can solve their version of the problem.

### Where to host the portfolio

You're not choosing one platform — you're using all three, because clients look in different places depending on how they found you.

Three layers:

1. **Your own site** (the one from Lesson 2.8). One section per project, each linking to a project page. Best for clients who want to "see your work" off-Upwork.

2. **GitHub repos.** Each project has its own repo with the README. Great signal to technical clients. Pin your top 5 on your GitHub profile.

3. **Upwork portfolio section.** Upwork has a section for portfolio items. Upload screenshots + links + descriptions. Lower visibility than the above but it's where clients first browse.

Do all three. They reinforce each other.

### A sample portfolio site layout

For someone with 5 projects:

\`\`\`
[name].com
├── /                 → Landing page (Lesson 2.8). Lists 5 projects in a grid.
├── /work/landing     → Landing page case study
├── /work/scraper     → Scraper case study
├── /work/relay       → Integration case study
├── /work/extension   → Chrome extension case study
├── /work/chatbot     → Chatbot case study
└── /hire             → Hire me page → routes to Upwork + email
\`\`\`

Each /work/* page follows the README template.

You don't need separate routes initially. A single long page with all 5 projects in sections works too. Improve the layout once you've shipped a few real client projects.

### The "price tag" exercise

For each of your 5 projects, write down what you'd charge to rebuild it for a client, what range similar projects are getting on Upwork, and what you'd ship for less if a client pushed back on price.

This calibrates you. By Module 5, you should be able to quote any of these projects within 30 seconds of a client mentioning them.

## The build step

Take all 5 projects from Module 4. For each one:

1. Write the README using the template above.
2. Record a 60-90s demo video (Loom is fine; CleanShot if you have it).
3. Pick a price range.
4. Add a project card to your portfolio site.

Total time: 60-90 minutes per project = ~6-8 hours total. This is the day where you turn 5 builds into a real portfolio.

When done, your portfolio site has 5 cards, each linking to a real demo, with a clear "hire me" path. You're now ready for Module 5 (Upwork mechanics) — you have actual work to point to.

## Common traps

- **"My demo video has umms and stumbles."** Re-record. 5 takes is normal. Or write a 1-page script before pressing record. You'll get faster at this — most people who do Loom demos regularly can nail it in 2 takes after the first month.
- **"I don't want to share my Loom face."** You don't have to. Screen-only with voiceover is fine. Many freelancers prefer it.
- **"My projects are tiny — they don't deserve a case study."** Tiny is fine. The point is to show you can build cleanly and explain clearly. A 60-line scraper presented well outclasses a 6,000-line app presented badly.
- **"I don't have a project worth showing."** Then your build steps in Module 4 weren't real builds. Go back. The portfolio depends on them being real.

## Check yourself

1. What are the 5 elements of a portfolio project?
2. What's the structure of a 60-90 second demo video?
3. Where (across 3 platforms) should your portfolio live?

## Next lesson

→ Module 5 begins: [5.1 — Upwork mental model: it's a search engine, not a job board](05-01-upwork-mental-model.md)
`,Ve=`# 5.1 — Upwork mental model: it's a search engine, not a job board

## Why this matters

While you're refreshing the job feed, a client is typing "Claude automation expert" into Upwork's search bar and hiring whoever shows up first. That's the asymmetry: most freelancers treat Upwork like a job board, but the freelancers earning real money have figured out it's a **two-sided search engine** — clients search for freelancers, freelancers search for jobs, and the algorithm scores both. Once you see it that way, your whole strategy changes.

## What you'll learn

- The two sides of the Upwork algorithm.
- Why "the algorithm" rewards activity, conversions, and quality — and how each translates to actions.
- The 5 levers that move you up the search results for clients.
- The 5 filters you should use to find good jobs.
- Why most people fail on Upwork (and how to not be them).

## The lesson

### The two sides

Side 1: **Jobs.** Clients post jobs. Freelancers find them. The freelancer's job is to filter the noise and apply to the right ones.

Side 2: **Search.** Clients with budget often skip posting and search the talent directory directly. They type "Claude Code freelancer" or "Shopify automation expert" and get a list of profiles. **Your profile is a search result.** The freelancers who appear at the top of those searches get inbound work without lifting a finger.

You want to be playing both games.

### Why the algorithm rewards what it rewards

Upwork makes money when freelancers earn money (they take a percentage — 20% on your first $500 with a client, 10% on $500–$10k, 5% above $10k). So everything they optimize for is "find the freelancer most likely to win this job, deliver it well, and earn money the platform takes a cut of."

That translates to three signals:

1. **Activity.** Are you logging in? Applying? Responding fast?
2. **Conversion.** Of jobs you apply to, how many do you get hired for? Of clients you talk to, how many close?
3. **Quality.** Once hired, do you get 5-star reviews? Do clients come back?

Each is a knob. Move all three up; your visibility goes up.

### The 5 levers for client-side search

When a client searches the talent directory, the algorithm decides which freelancers to show. Levers, in roughly order of impact:

1. **Job Success Score (JSS).** A 0-100 number based on your contract outcomes. Above 90 = top-tier. Below 75 = problems. New freelancers don't have one until ~5 contracts.

2. **Recent activity.** Have you been active in the last 7 days? Responding to messages quickly? Logged in lately?

3. **Profile specificity.** A profile titled "Web Developer" loses to one titled "Claude Code Specialist — Custom Automation & Scrapers." Specific gets searched.

4. **Reviews + portfolio.** Number, recency, and average rating. Plus the portfolio section actually being filled in.

5. **Earnings to date.** Higher earnings = higher placement, all else equal. (Yes, this creates a "rich get richer" dynamic. Module 5.6 covers the cold start.)

### The 5 filters for finding good jobs

When you're applying, filter aggressively. Quality > quantity. Filter for:

1. **Verified payment method.** Clients without verified payments often don't pay. Hard skip.

2. **Client history.** Clicks the client's profile → has previous hires + good reviews from freelancers. New clients with no history are risky; sometimes worth it but treat them as such.

3. **Job specifics.** Detailed posts (clear scope, examples, budget) get good freelancers. One-line posts ("need a website") attract races to the bottom.

4. **Budget signal.** "Looking for someone affordable" = race to bottom. "Budget is $500 for a one-page site" = serious. "Open to fair quotes" = somewhere in the middle.

5. **Connect cost.** Upwork charges Connects to apply (Lesson 5.7). High-Connect jobs are filtered for serious applicants. Sometimes worth the Connects, sometimes not.

### Why most people fail

The most common failure mode is **applying to 100 jobs/week with the same generic proposal**. It looks like activity, but conversion is near zero, which tells the algorithm "this freelancer doesn't close." Visibility tanks. You spiral.

The right move is the opposite: **apply to 5-15 jobs/week with tightly tailored proposals.** Conversion goes up. Activity stays high enough. The algorithm rewards you.

Quality > quantity is not a feel-good cliché on Upwork. It's literally how the algorithm works.

### A counter-intuitive truth: respond fast

Clients on Upwork often interview 3-5 freelancers, but they often hire the *first* good one to respond. Speed wins ties. If you're not online when interesting jobs hit, you lose.

Strategy:

- Get notifications for new jobs in your saved searches.
- Triage them within 1-2 hours.
- Reply to client messages within 1 hour during your working hours.

This is one of the highest-impact behavior changes you can make.

### A note on the "Upwork is dead" narrative

Every year, someone tweets that Upwork is dead. They're wrong, and also right. **Upwork is dead for unskilled, generic freelancers competing on price.** It's very alive for specialists who deliver fast and well. The marketplace has been splitting for years and will keep splitting. Your job is to land firmly on the right side.

A Claude-Maxxed freelancer with good positioning is on the right side. Don't get spooked by the doomers.

## The build step

Spend 30 minutes today **browsing Upwork without applying to anything.** Go to \`upwork.com/jobs\`. Search for jobs in a few categories — "AI automation," "Chrome extension," "landing page," "Python scraper," "Zapier alternative."

For each job, look at:

- The client's history (top-right of the job).
- The number of proposals submitted so far.
- The budget signal.
- Whether the post is detailed or one-line.

Note 3 jobs you'd apply to. Note 3 jobs you'd skip. Notice the difference.

This 30 minutes builds the filtering instinct better than reading any guide.

## Common traps

- **"I'll apply to everything to see what sticks."** Activity without conversion kills your visibility. Be selective.
- **"I'll never compete with people charging $5/hr."** You won't, in their game. You're playing a different game — speed + quality + specificity. Different clients, different prices.
- **"I'll just wait for clients to find me."** Inbound starts working *after* you've already won jobs. Apply actively first 3-6 months, then inbound takes over.

## Check yourself

1. What are the two sides of the Upwork marketplace?
2. What are the 3 signals the algorithm rewards?
3. Why is "applying to 100 jobs/week" actually a bad strategy?

## Next lesson

→ [5.2 — Profile that converts: the formula that works in 2026](05-02-profile-that-converts.md)
`,Ke=`# 5.2 — Profile that converts: the formula that works in 2026

## Why this matters

Your profile is the search result clients see. It's also what clients read when deciding between you and 3 others they've shortlisted. A weak profile loses 80% of the jobs you could have won. A strong profile gets you hired even with fewer reviews. This lesson builds the profile.

## What you'll learn

- The 6 sections of an Upwork profile and how to write each.
- The "specific over broad" rule.
- The exact length and structure for the overview.
- What goes in the portfolio section (and what doesn't).
- The rate to set on day one.

## The lesson

### Your profile structure

When clients view a freelancer profile, they see (in order):

1. **Photo + name.**
2. **Headline (title).**
3. **Hourly rate.**
4. **Overview (long bio).**
5. **Portfolio.**
6. **Skills + tested skills.**
7. **Work history + reviews.**
8. **Other certifications, education, etc.**

Sections 7 and 8 fill in as you work. The first 6 you control today.

### Photo + name

- **Use a real photo of your face.** Not a logo, not a cartoon, not a stock image. Looking at the camera, well lit, smiling slightly. Doesn't need to be professional — phone is fine. iPhone selfie in good light beats a bad studio shot.
- **Use your real name** (or a consistent professional handle if that's how you're branded everywhere).

These details are tiny but they're table stakes — a logo or cartoon avatar kills your click-through before the headline has a chance.

### Headline (title)

**This is the most important text on your profile.** It appears in every search result.

Bad headlines (real examples freelancers actually use):

- "Web Developer"
- "Full-Stack Developer"
- "Experienced Freelancer"

Good headlines:

- "Claude Code Specialist — Automation, Scrapers, Custom Apps"
- "I build the thing your Zapier setup keeps breaking"
- "Landing pages + AI integrations for SaaS founders. Ship in days."

The formula: **[specific skill / tool] + [specific problem you solve] + [optional speed/quality cue].**

Edit it once you've landed your first 3 jobs and your niche tightens.

### Hourly rate

Set your rate at **$30-$50/hr** if you're starting cold without reviews. Yes, even though you'll be earning more per project, the hourly rate is a *signal* — too low and clients think "cheap = bad," too high and budget-constrained clients filter you out.

After 5 reviews: $50-$80/hr.
After 10-15 reviews: $80-$150/hr.

For fixed-price jobs (which are most of your jobs), the hourly rate barely matters except as signaling.

### Overview (long bio)

The single most-read piece of text once a client clicks your profile. **2-4 paragraphs.** Structure:

**Paragraph 1 — Hook.** Who you help, what problem you solve. NOT "I am a passionate web developer." Try: "I build Claude-powered automations for small businesses tired of fragile Zapier setups. If you've ever lost a day to a 'connector failed' error at 11pm, that's the world I work in."

**Paragraph 2 — What you actually do.** 3-5 specific kinds of jobs you take. Include the tools/stack. "Custom Chrome extensions. Scrapers that email daily reports. Two-SaaS integrations replacing Zapier. Landing pages that ship in 3 days. AI chatbots trained on your docs."

**Paragraph 3 — Why you're different.** Speed? Stack? Particular niche? "I use Claude Code in my workflow — which means I can ship in days what others ship in weeks. Most of my projects close in 2-5 days from kickoff."

**Paragraph 4 — What's next.** A clear ask. "Message me with what you're working on. I respond within an hour during weekday hours UTC+4."

Total: 250-400 words. Don't go over.

### Portfolio

Upload your 5 projects from Module 4. For each:

- A strong cover image (screenshot of the deliverable, or a custom thumbnail).
- A clear title that names the value, not the tech.
- A 2-3 sentence description.
- The live URL if applicable.

Upwork lets you upload up to 20 portfolio items. Use 5-8 of your best, not all 20 of a random mix. Quality signal beats quantity.

### Skills + tested skills

Upwork has a skills database. Pick **8-12 skills** that genuinely apply. Don't pad with "Microsoft Word" — it dilutes the signal.

Good skills to include if applicable:

- Python
- JavaScript
- HTML/CSS
- API Integration
- Web Scraping
- Chrome Extension
- AI Chatbot
- Automation
- LLM
- RAG
- Vercel
- Supabase

Upwork also offers **skill tests** for some categories. Take 2-3 that fit your niche. Passing a test shows up as a badge on your profile.

### Work history

Empty when you start. Fills in with each completed contract. **Don't fake this section** — Upwork verifies everything and faking is a fast ban.

### Verification

Upwork wants ID verification at some point — usually after your first job. Do it promptly when asked. It adds a small "verified" badge that converts clients better.

### A complete annotated example (adapt; don't copy)

The bullets above are the recipe. Here's a worked example — a complete Upwork profile for the fictional Sam from the worked-example file. You should write your own version, but seeing one in full first makes the recipe concrete.

\`\`\`
─── PHOTO ─────────────────────────────────
[Head-and-shoulders, plain background, looking at camera, slight smile, iPhone-good quality.]

─── HEADLINE ─────────────────────────────────
Claude-powered automation specialist — Zapier replacements, scrapers, custom integrations. Ship in days.

─── HOURLY RATE ─────────────────────────────────
$40/hr (you'll quote fixed-price for most projects; rate is signaling)

─── OVERVIEW ─────────────────────────────────
I build Claude-powered automations for small businesses tired of fragile Zapier setups. If you've ever lost a day to a "connector failed at 11pm" error, that's the world I work in.

What I build, specifically:
- Two-SaaS integrations that replace Zapier workflows (typically $300-$600, 2-3 days).
- Daily scrapers that email you a clean digest (price monitoring, competitor alerts, marketplace listings).
- AI chatbots trained on your docs (FAQ replacement, internal Q&A).
- Custom Chrome extensions for niche workflows.

What makes me different: I use Claude Code as part of my workflow, which means I can deliver in days what others take weeks. Most of my projects close in 2-5 days from kickoff. Daily one-line updates regardless of progress. Loom walkthrough included with every delivery.

Message me with what you're working on. I respond within 2 hours during 9am-6pm UTC+4.

─── SKILLS (8-12 picked from Upwork's list) ─────────────────────────────────
Python, JavaScript, API Integration, Web Scraping, Automation,
Chrome Extension, Webhook, Vercel, Slack API, Google Sheets API

─── PORTFOLIO ITEMS (5-8) ─────────────────────────────────
1. "Real estate scout: daily digest of new listings" — Built for: personal use generalized to template.
   Cover image: screenshot of the digest email.
   Description: "Scrapes Bayut and Property Finder for new villa listings in specific neighborhoods.
   Emails a clean digest at 7am daily. Replaces 1-2 hours/day of manual checking."

2. "Typeform → Sheets + Slack relay" — Built for: small e-commerce brand.
   Cover image: architecture diagram with logos.
   Description: "Replaces a $40/month Zapier setup with a free Vercel-hosted webhook.
   Saved the client $480/year. 3-day build, $400 fixed."

3. (And so on — 3 more portfolio items linking to your live builds.)

─── TESTED SKILLS ─────────────────────────────────
Python (passed), JavaScript (passed)
\`\`\`

A few things worth noticing in the example:

- **The headline names a tool AND a problem AND a speed cue.** Not "Web Developer." Not "Full-Stack Engineer."
- **The overview opens with the pain ("lost a day to connector failed at 11pm")**, not with credentials. Clients project themselves into the pain.
- **Specific dollar ranges in the services list.** Anchors the conversation before it even starts.
- **The "what makes me different" paragraph mentions Claude Code openly.** Per the research, this is now a feature, not a confession.
- **The portfolio descriptions reference numbers** (saved $480/year, replaces 1-2 hours/day). Numbers > vibes.

Use this as scaffolding. Replace every line with your truth.

### Test the profile

Once written, **show it to a friend who hires people online.** Ask: "If you were looking for someone to do X, would you reach out to this person?" Watch their face as they read it. Awkward pauses = section to rewrite.

## The build step

Spend 60-90 minutes today writing your profile end to end. Use the structure above. Don't aim for "perfect" — aim for "above the median of what's on Upwork right now," which is a very low bar.

Then publish it. Yes, today. You can keep editing — Upwork doesn't penalize updates.

Specifically:

- [ ] Photo uploaded.
- [ ] Headline written (with the formula).
- [ ] Rate set at $30-$50/hr.
- [ ] Overview written, 4 paragraphs, 250-400 words.
- [ ] 5-8 portfolio items uploaded with cover images.
- [ ] 8-12 skills selected.
- [ ] 1-3 skill tests taken (optional but recommended).

When done, send the URL of your profile to a friend and ask them to roast it. Take notes. Improve.

## Common traps

- **"My overview is too short."** If it's under 200 words, expand. Clients want to see depth.
- **"My overview is way too long."** Over 500 words, trim. Nobody reads past the first 2 paragraphs unless the first 2 are strong.
- **"I don't have a real niche yet."** Pick a directional one ("Claude-powered automation for small businesses") and update once your work clusters.
- **"My headline is funny but vague."** Funny is fine, but vague is fatal. Funny + specific is the goal. ("I build the thing your Zapier setup keeps breaking" is funny AND specific.)
- **"My rate looks too low."** Doesn't matter. Rate at $35/hr, charge $500 fixed for projects. Rate is signaling, not pricing.

## Check yourself

1. What's the formula for a good headline?
2. What rate should you set on day one?
3. What goes in paragraph 2 of the overview?

## Next lesson

→ [5.3 — Niche selection: where Claude users print money right now](05-03-niche-selection.md)
`,Je=`# 5.3 — Niche selection: where Claude users print money right now

## Why this matters

A niche is what turns "freelancer" into "the person to call." Vague freelancers compete on price. Niche freelancers get inbound DMs from clients who specifically want them. This lesson helps you pick a starting niche — knowing you'll refine it after 5-10 jobs.

## What you'll learn

- Why niche beats general, even when you're capable of general.
- The 7 niches Claude-powered freelancers are dominating in 2026.
- How to pick a starter niche (without overthinking).
- The "T-shape" approach — narrow + adjacent skills.
- When to pivot your niche.

## The lesson

### Why niche wins

Two reasons.

**1. Search.** When a client searches Upwork for "Shopify automation expert," generalists don't appear. Niche specialists do.

**2. Trust.** A client paying $1000 wants to feel they're hiring an expert. "Has done 12 of these exact projects" beats "has done many things."

A pure generalist on Upwork is competing against 50,000 other generalists at $10/hr. A niche specialist is competing against maybe 50 others at $80/hr. The math is overwhelming.

### What makes a good Claude-powered niche (the actual criteria)

Before naming categories, let's name the underlying filter. A niche is *good for an AI-enabled freelancer* when these are simultaneously true:

1. **The work is well-scoped.** Specific deliverables, clear acceptance, verifiable output. (Bad: "make my brand feel premium." Good: "rebuild this Zapier workflow as a hosted script.")
2. **Claude is competent at it.** Code, structured data, copy with rules, integration glue — yes. Negotiation, taste-driven design judgment, original aesthetic creation — less so.
3. **There's a real cost-arbitrage gap.** The old-school freelancer charged $X; pure-AI couldn't deliver alone; you sit in the middle. The 3-25x spread referenced in Module 0.3 needs to *exist* for the niche.
4. **The skill compression effect lets you compete with experience.** From the research: AI productivity gains are disproportionately large for less-experienced workers (35-43% for juniors vs. near-zero for veterans in studies of writing, support, consulting, and software). Niches where this holds are where a beginner with the right tools beats an old-school senior.

These four conditions are the actual reason any category below works. If a category fails one of them, drop it.

### The 7 niches Claude users are dominating in 2026

These are categories where all four conditions are met simultaneously, and where Upwork's own published research (claiming up to 70% productivity boost for AI-augmented freelancers, as of late 2025) aligns with what's happening in the marketplace. Pick one to start.

**1. Custom integration & automation.**
"Replace Zapier workflow X with a custom script." "Connect SaaS A to SaaS B." Demand: enormous. Competition: lots, but mostly slow.

**2. AI chatbot for niche businesses.**
Embedded chatbots for SaaS docs, e-commerce FAQ, lead qualification. Module 4.5 project. High budget jobs, fast turnarounds.

**3. Custom scrapers & monitoring.**
"Scrape X every day and email me the changes." Module 4.2 territory. Recurring retainer potential.

**4. Chrome / browser extensions.**
Module 4.4. Niche enough that fewer freelancers know how to do it.

**5. Landing pages for early-stage companies.**
Crowded niche but you have a speed edge with Claude. Good for volume / low-end.

**6. Internal tools (admin panels, dashboards).**
"I need a tool where my team can do X." Often built with simple stacks (Streamlit, Retool clones, Next.js admins). Claude excels here.

**7. AI-augmented existing services.**
You take a service that already exists (transcription, summarization, lead enrichment, copy editing) and offer it for cheaper because you're using AI to do most of the work. Margins are huge.

There are more — these are just the cleanest 2026 opportunities. If something else fits you better, pick it.

### How to pick (without overthinking)

Use a simple 2x2:

|                | I'm interested | I'm not |
|----------------|----------------|---------|
| **Lots of demand** | START HERE | maybe |
| **Limited demand** | maybe | skip |

For the 7 niches above, "lots of demand" is true for all of them. So the picker becomes: which sounds most fun to you for the next 6 months?

Pick **one**. Bias toward picking. The wrong niche today beats no niche this month.

### The T-shape

The strongest profile is **T-shaped**: deep in one niche, capable in a couple of adjacent things.

Examples of good T-shapes:

- **Deep:** Chrome extensions. **Adjacent:** scrapers, automations. (All browser-adjacent.)
- **Deep:** AI chatbots. **Adjacent:** RAG, landing pages for AI startups. (All AI-adjacent.)
- **Deep:** Zapier replacements. **Adjacent:** Shopify automations, custom scrapers. (All integration-adjacent.)

You sell the deep thing. You take the adjacent jobs when they show up. You decline things outside the T entirely.

### Avoiding niches that look easy but aren't (the EPOCH lens)

MIT's EPOCH framework identifies five things AI is structurally bad at: **Empathy, Presence, Opinion, Creativity, Hope.** Niches that depend heavily on these are *bad* niches for AI-enabled freelancers — not because they're impossible, but because your edge (Claude doing 70-80% of the work) doesn't apply. You'd be competing on the parts AI doesn't help.

The corollary: niches that are *too* AI-bad-at-it lose the cost-arbitrage. The client doesn't save money hiring you with Claude, because Claude isn't doing much. Specifically avoid:

- **"WordPress development."** Not an EPOCH problem — a market problem. Crowded, undifferentiated, race to bottom. Old-school freelancers compete here too. Cost arbitrage compressed to near-zero.
- **"Mobile app development."** Native iOS/Android still has bespoke tooling and Claude's competence is weaker than for web. Cost arbitrage exists but is smaller. Revisit in 1-2 years.
- **"Logo design / brand identity."** High-EPOCH (creativity + taste). Clients hire for the human judgment, not the production speed. You'd be playing on AI's weak side.
- **"Translation of marketing copy."** Pure substitution territory — AI does it acceptably for $0.001. No cost arbitrage left; pure-AI services have eaten the niche. Specialized legal/medical translation still works (high-EPOCH plus liability).
- **"Sales calls / cold calling."** High-EPOCH (presence + empathy). Not a Claude play.

Not impossible to win in any of these — just harder, and the structural advantages this course gave you don't apply. Pick the niches in the previous section instead.

### When to pivot

Signs you should narrow further or pivot:

- After 5+ jobs, your repeat clients are all asking for the same thing → narrow into that.
- You're getting low rates because the niche is too broad → narrow to a sub-niche.
- You're bored → pivot to something more interesting (life is long, you've got time).

Plan to revisit your niche every 3 months for the first year. Then maybe once a year after.

### The "Claude" question

Should your niche explicitly mention Claude or AI?

**Yes, mostly.** Clients searching "AI automation" find you. Clients comfortable with AI hire you. Clients who don't know what AI means... aren't your clients.

But don't over-index. "Claude Code freelancer" is too tool-specific for a top-level positioning. "Custom AI automations for small businesses" is better — Claude is your stack, but the value to the client is the automation, not the tool.

## The build step

Decide today. Pick **one** starter niche from the list above (or one of your own that fits the framework).

Update your profile (Lesson 5.2):

- Headline reflects the niche.
- Overview paragraph 2 lists the kinds of projects in that niche.
- Skills selected match the niche.
- Portfolio items match the niche (rearrange if needed).

Write the niche on a sticky note. Stick it to your monitor. For the next 30 days, you only apply for jobs that fit. No exceptions.

If after 30 days the niche isn't producing, reassess. Until then, commit.

## Common traps

- **"I'm afraid I'll pick wrong."** You almost certainly will pick imperfectly. That's fine. You'll iterate. The cost of waiting (= keeping a vague profile) is much higher than the cost of switching.
- **"I want to do everything."** That's the trap. Doing everything = invisible. Doing one thing well = visible.
- **"My niche is so narrow I'll run out of jobs."** Test this empirically. Search Upwork for jobs in your niche right now. Count the open ones. Usually there are dozens to hundreds — plenty.
- **"Other freelancers are already in this niche."** Good. Means demand exists. You'll find your share.

## Check yourself

1. What does T-shape mean for a freelancer's profile?
2. Why are translation and logo design poor starting niches? (Hint: cost-arbitrage and EPOCH.)
3. What's the test for "should I pivot my niche"?

## Sources

The economic logic in this lesson — cost arbitrage, skill compression, EPOCH framework — is summarized in [\`research/module-0-sources.md\`](../research/module-0-sources.md). Upwork's own AI productivity research (70% boost claim) is noted in [\`research/verified-pricing-and-tooling.md\`](../research/verified-pricing-and-tooling.md). The specific niche list is informed by those findings + market observation; if you want to validate that a niche has real demand, search the niche's keywords on Upwork at the time you read this — open jobs > 30 in a category over a 7-day window is a healthy sign.

## Next lesson

→ [5.4 — Reading job posts: green flags, red flags, scam patterns](05-04-reading-job-posts.md)
`,Qe=`# 5.4 — Reading job posts: green flags, red flags, scam patterns

## Why this matters

Every Connect you spend on a bad job is wasted money and wasted time. Every job you take from a difficult client costs you 5x in headaches. Learning to *read* job posts — not just skim them — is the highest-ROI hour you'll spend this month. After this lesson, you'll triage jobs faster than 95% of freelancers.

## What you'll learn

- The 10 green flags (apply with confidence).
- The 10 red flags (skip).
- The 5 scam patterns to recognize instantly.
- A 30-second triage routine you can apply to every job.

## The lesson

### 30-second triage routine

You'll see hundreds of job posts. Most are bad. Run this filter on every one, 30 seconds flat:

1. **Client verified payment?** (No → skip.)
2. **Client has previous hires + good reviews?** (No history + sketchy post → skip.)
3. **Post is detailed enough that you understand the goal?** (No → skip or ask in proposal.)
4. **Budget realistic for the scope?** (No → skip or counter-quote with reasoning.)
5. **Anything in the post that screams scam?** (Yes → skip.)

If a job passes all 5, apply. Otherwise, skip. Simple.

### The 10 green flags

1. **Detailed post** with examples, references, deliverables, timeline. When a client spells out what they want, they know what they want.
2. **Specific budget** mentioned ("$500 for the initial build" beats "I'm flexible").
3. **Client has 5+ hires** with mostly 5-star reviews. This is the signal.
4. **The client wrote the post themselves** (not obviously templated). You can feel it.
5. **They mention a specific tool/stack** you happen to be expert in. Lucky you.
6. **They ask for examples of prior work** (means they care about quality).
7. **They mention a real business** (not "my idea is a secret").
8. **Recent client activity** — posting + hiring in the last few weeks. They're real.
9. **They mention "Loom"** or "video walkthrough" in the brief — they're sophisticated.
10. **Timeline is realistic** ("by end of next week" — not "today, urgent!!"). Urgent is rarely worth it.

### The 10 red flags

1. **No verified payment method.** Hard skip.
2. **First-time client AND vague post AND low budget.** Triple-bad combo. Skip all three.
3. **"Need this done in 2 hours, ASAP, URGENT"** with a $20 budget. Always a tire-kicker or a test. Skip.
4. **The post is a wall of feature requests** with no priorities. "Build me Uber but for X." Triage cost too high — you'll spend an hour just understanding what they want.
5. **Multiple typos or contradictions** in the post. If they can't clarify the problem, you can't solve it.
6. **Asking for free samples** ("Build me a quick demo first, I'll pay if I like it"). Never. Ever. They won't pay.
7. **Budget WAY out of line with scope** (e.g., $50 for a "full SaaS app"). Either scammer or extremely naive client — either way, no.
8. **Heavy NDA + no scope detail.** They want to talk only after you sign. Skip unless the client is verified-strong.
9. **"Long-term opportunity" used to justify low initial rate.** Almost always a lie. Charge what you're worth now.
10. **Past freelancer reviews on the client's profile are negative.** Read those reviews — freelancers don't leave bad reviews lightly. If past freelancers are unhappy, you will be too.

### The 5 scam patterns

These exist and they're sophisticated. Recognize them.

**Pattern 1 — "Move off Upwork."**
After your first message, they ask to communicate on Telegram / Discord / Signal / WhatsApp. Sometimes they have legit reasons; usually it's so they can scam you outside Upwork's protections. **Refuse politely.** Stay on Upwork until contract is funded.

**Pattern 2 — Fake check / overpayment.**
"I'll pay you $500 for a $100 job, please refund $400 in [crypto/gift cards/etc] for tax reasons." Classic. Run.

**Pattern 3 — Crypto job that's actually a wallet drain.**
"Connect your wallet to this site to test it." Don't. Ever. Never connect your crypto wallet to anything a client sends.

**Pattern 4 — Phishing for credentials.**
"Log into our admin panel with these credentials to take a look at the project." If you log in, your IP and session is captured. Always use credentials *they* provide on *their* domain, not URLs they send.

**Pattern 5 — Pre-funded contract bait-and-switch.**
After hiring, the client asks for ongoing free changes outside scope. Threatens to cancel + leave bad review. Use Upwork's dispute system rather than capitulating.

### The "ask before applying" technique

For borderline jobs, you can ask a clarifying question via Upwork's messaging *before* applying (some posts allow it; some don't). One sharp question saves a Connect and tests if the client is serious:

- "Quick question before I send a proposal — is the data source [X] or [Y]? The approach differs significantly."

If they respond fast and clearly, the job is real. If they ghost, you saved Connects. Win either way.

### How to handle vague-but-promising posts

Sometimes a post is too thin but the client looks legit — good history, verified payment, just a bad job description. Don't skip it. Adjust your proposal:

> "Saw your post. Before I scope this, I have 2-3 questions: [list them]. Once I know the answers, I can give you a tight quote. Happy to do this in a 10-minute call or in chat."

This *is* the application. You're trading a generic proposal for genuine engagement. Often wins where the templated competition loses.

### A small mindset note

When you skip a job, don't second-guess. There will be more jobs tomorrow. Saying no to bad clients is a feature of professionalism, not a sign you're being too picky. Most freelancers apply to everything and wonder why they never land good clients. You're filtering on purpose.

## The build step

Open Upwork. Find 10 job posts in your niche. For each, write next to it:

- Apply / Skip / Maybe.
- One sentence why.

Show the list to a friend who has hired freelancers (or to yourself in 24 hours with fresh eyes). Did you triage well?

Do this exercise twice this week. Your filtering instinct sharpens fast.

## Common traps

- **"This job is so good I'll ignore the red flags."** No. Red flags compound. Skip.
- **"Maybe the client is just bad at writing posts but the work is real."** Possible. Use the ask-before-applying technique. If they're great over chat, apply with confidence.
- **"I should never communicate off Upwork."** Once a contract is funded and active, you can use other tools (Slack, email) for working communication. Just don't move off *before* the contract.
- **"What about clients who use AI to write their posts?"** Increasingly common. Not a red flag by itself. Judge by client history and quality of follow-up communication.

## Check yourself

1. What are the 5 things you check in the 30-second triage?
2. Name 3 red flags from memory.
3. What should you say if a new client asks to "move off Upwork" before signing a contract?

## Related antipatterns

Several entries in [\`research/common-mistakes-from-real-freelancers.md\`](../research/common-mistakes-from-real-freelancers.md) are specifically about job-triage failures — mistakes 1 (templated proposals), 7 (working without escrow), 9 (moving off Upwork too early), and 17 (quitting before day 30). Worth reading once you've done your first 5-10 triage passes.

## Next lesson

→ [5.5 — Pricing: hourly vs fixed, when to use what](05-05-pricing.md)
`,Xe=`# 5.5 — Pricing: hourly vs fixed, when to use what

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

\`\`\`
Estimate how long this scope would take a competent Claude Code user to deliver:

[paste job]

Break into: setup, build, test, polish. Use hours. Be realistic, not optimistic.
\`\`\`

You'll get a range, e.g., "5-9 hours."

**Step 3 — Apply the pricing rule.** Multiply by your hourly target (the rate you'd be happy earning effectively). Pre-5 reviews: target $60/hr. Post-5: $100/hr. Post-15: $150/hr.

A 5-9 hour project at $60/hr effective = **$300-$540**. Quote $400-$500.

Quick note on platform fees: Upwork's freelancer service fee was a flat **10%** as of late 2025 (down from the old 20%/10%/5% sliding scale). The targets above are your effective rate *after* fees. Always re-verify the current rate at \`upwork.com/legal/pricing\` before quoting — Upwork has changed fees twice in three years. The strategy (price the value, not the hours) holds regardless.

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

Let's walk through the 4-step process with real numbers from the worked-example file (\`research/worked-example-client-engagement.md\`).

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
`,Ze=`# 5.6 — The "first 5 jobs" problem and the cold-start playbook

## Why this matters

Upwork's algorithm rewards reviews. Reviews come from completed jobs. Completed jobs come from clients choosing you — and clients usually choose people who already have reviews. This is the cold-start problem, and it's where most aspiring freelancers give up. The good news: it's a solved problem. This lesson is the exact playbook.

## What you'll learn

- The cold-start trap and how to escape it.
- The 4 strategies to land your first 5 jobs.
- How to deliberately over-deliver on each one.
- How to ask for the review.
- Why this matters more than money in the first 60 days.

## The lesson

### The trap

You apply to 30 jobs. You hear back from 1. They look at your empty profile — no reviews, no work history — and ghost you. Repeat for 3 weeks. You quit Upwork. This is the universal beginner story, and you're going to skip it.

### The escape: 5 reviews, fast

Your only goal in the first 30-60 days is **5 completed jobs with 5-star reviews.** The dollar amount of those 5 jobs is almost irrelevant. The reviews are the currency.

Once you have them:

- You appear in client searches.
- Clients message you inbound.
- You can charge real money.
- The flywheel spins.

### The 4 strategies

**Strategy 1 — Hyper-personalized proposals to undersaturated jobs.**

Look for jobs with **fewer than 5 proposals** (Upwork shows this). They're either fresh or boring to most freelancers. Apply *very* fast — within an hour of posting — with a *very* good proposal. Use your \`/proposal\` skill from Lesson 3.7, then iterate for that specific job.

The signal to the client: "This person actually read my post." That's all it takes to get into the shortlist.

**Strategy 2 — Take small jobs you'd normally skip.**

For your first 5, accept lower budgets than you'd take later. A $50 logo job, a $100 quick fix, a $150 mini-scraper. Done well, they each become a 5-star review.

**Hard rule:** even at $50, deliver $500 quality. Over-deliver visibly. The review you'll get is worth 10x the contract amount.

**Strategy 3 — Friends-of-friends with a contract on Upwork.**

Ask 3 friends if they know any small businesses that need something built. Do the work for free (or $50 to cover Upwork fees). Run the engagement *through Upwork* — they post a job, you apply, you deliver, you get the review.

This is the fastest path to 1-2 of your 5 reviews. It's also fully legitimate — people do it constantly.

Even better: barter. Friend's business needs a landing page; you need a review. Build the page through an Upwork contract for $100. Both sides win.

**Strategy 4 — Catalog jobs (entry-level by design).**

Upwork's "Project Catalog" is a section where you list pre-defined services at fixed prices. Clients buy without negotiating. You list a service like "I'll build you a one-page landing site for $200." When someone buys, you deliver, they review.

These tend to be lower-paying but high-volume. Good for ramping reviews fast. **Pricing guidance:** list at $150-$250 for a one-pager. Below $100 you mostly attract low-quality buyers who'll churn through revisions and leave thin reviews.

### How to deliberately over-deliver

For your first 5 jobs, do every one of these:

1. **Respond to messages within 1 hour** during your work hours.
2. **Send a one-line "I've started, will share by [date]"** within 12 hours of contract acceptance.
3. **Ship a day early when possible.**
4. **Include a Loom walkthrough** with delivery (Lesson 7.5).
5. **Throw in one unrequested improvement.** "Also noticed your meta description was missing — added one." Tiny gifts work.
6. **Follow up 1 week later.** "Hey, just checking — is everything still working as expected?"

This treatment costs you nothing and produces glowing reviews. Most freelancers don't bother — that's exactly why doing it works.

### Asking for the review

Some clients leave reviews automatically. Many don't. So you ask — but ask correctly.

When the contract closes (after final delivery), send one final message:

> "Thanks for the project — it was a pleasure. Quick favor: if you have 30 seconds, a short review on the contract page would mean a lot for my profile. Would love a 5-star if it was a 5-star experience for you — and if not, tell me what I should have done better. Either way, thanks again."

Honest, polite, low pressure. Hit rates are very high.

### What if the first review isn't 5 stars?

Some clients give 4.5 stars by default, even when happy. This is unfortunate but real.

If you get a 4-star review you think should have been 5, message the client politely:

> "Hey — saw your review, thank you for taking the time. Out of curiosity, what would have moved the experience from 4 to 5 stars for you? Genuinely want to know — every project is feedback."

Sometimes they'll edit the review. Often they'll just feel guilty and recommend you to a friend.

Never argue. Never beg. One sincere message and move on.

### What jobs to AVOID for your first 5

Don't take:

- Jobs over $1000. Too risky for both sides without a track record.
- Long-term contracts (over 2 weeks). You want fast cycles.
- Anything outside your niche. Stay focused — a non-niche review doesn't help you as much.
- Disputable scope. Vague jobs become dispute-prone. Stick to crisp scope.
- Jobs from clients with bad reviews from past freelancers.

### Timeline expectations

Realistic timing on the first 5:

- First job: 1-3 weeks from creating profile (with active applying).
- All 5: 4-8 weeks.

Some lucky people land the first job in 3 days. Some grind for 6 weeks. Both are normal. **Apply daily. Triage well. Don't give up before week 4.**

### Tracking your activity

Keep a simple spreadsheet (or Notion table):

| Date | Job title | Budget | Connects spent | Outcome | Notes |
|------|-----------|--------|----------------|---------|-------|

You'll learn from your own data:
- What types of jobs you win.
- What types of proposals get replies.
- What your real application-to-hire rate is.

After 30 days, your data is more useful than any guide.

## The build step

Set a goal for the next 7 days:

- Apply to **3-5 jobs per day** that match your niche.
- Triage them with the rules from Lesson 5.4.
- Use your \`/proposal\` skill, then iterate each proposal manually for that specific job.
- Track applications in a spreadsheet.

Don't deviate. Don't switch niches. Don't lower the bar.

Then come back at end of week 1 and look at the data. Are clients replying? If not, your proposal needs work — go back to Lessons 1.3 and 3.8.

## Common traps

- **"I'll wait until my profile is 'ready' before applying."** No. The profile becomes "ready" by getting reviews. You can keep editing it while applying.
- **"I'm applying but nobody is responding."** Either your niche is wrong, your proposals are bad, your profile is weak, or you're applying to bad-fit jobs. Identify which and fix. Often it's all four — all fixable in a week.
- **"My friend's business job feels like cheating."** It's not. It's strategic networking. People you know hiring you is standard freelancing — just run it through Upwork.
- **"I got a 4-star review and I'm devastated."** It's not the end. Get 4 more 5-stars and the average is 4.8, still strong. Move on.

## Check yourself

1. What's the "cold-start problem" and what's the solution?
2. Why are you over-delivering on $50 jobs?
3. What's the script for asking for a review?

## Next lesson

→ [5.7 — Connects, boosted proposals, and not lighting money on fire](05-07-connects-and-boosts.md)
`,en=`# 5.7 — Connects, boosted proposals, and not lighting money on fire

## Why this matters

Upwork's "Connects" system is how the platform makes you pay to apply. Used well, they're cheap leverage. Used badly, they're a slow leak. Boosted proposals are a newer, more aggressive feature. This lesson teaches you to use both without bleeding money.

## What you'll learn

- What Connects are and how to get them.
- How to budget Connects per month.
- When to "boost" a proposal and when not to.
- The math of cost-per-applied vs. cost-per-hire.
- How to make sure you never burn Connects on a job you'd skip.

## The lesson

> **A note on freshness:** Upwork actively blocks external automated reads of their pricing pages, so the numbers below are based on the structure that has been broadly stable through 2025-2026 plus public community reports. **Verify the current Connects cost and free-allotment at \`upwork.com/legal/pricing\` when you start applying** — the structure shifts periodically and the strategy in this lesson holds across reasonable variants, but the exact numbers are what they are at the moment you check.

### What Connects are

Connects are Upwork's pay-to-apply system. Each job costs **2-16 Connects** to apply, depending on:

- Job category.
- Whether the client has a Plus plan.
- Whether you're using "boost" to surface your proposal.

You get a small monthly allowance free (historically 10 Connects/month for free plans, but Upwork has restructured this multiple times — verify your current allotment in your account before budgeting), and you can buy more (~$0.15 per Connect, roughly).

A typical month for an active freelancer: 60-120 Connects, $10-$20.

### How to think about cost per applied

Average job: 8 Connects.
Cost: ~$1.20 to apply.

If you apply to 100 jobs in a month at 8 Connects each, you've spent $120 on Connects. If you land 3 jobs averaging $400 each, you've made $1200 (before fees). Net positive.

But if you apply to 100 jobs and land *zero*, you spent $120 for nothing — and worse, your conversion is so bad that the algorithm down-ranks you.

**The math punishes spray-and-pray applies.** It rewards selectivity.

### Budget Connects monthly

A reasonable starting budget:

- **First month:** 50-80 Connects/month. ~$10-$15.
- **Steady state:** 80-150 Connects/month. ~$15-$25.

If you're burning more than 200 Connects/month consistently, you're applying to too many jobs. Tighten triage.

### Boosted proposals

Upwork lets you "boost" a proposal by spending extra Connects (often 1.5-4x the base cost). Boosted proposals appear higher in the client's view.

**When boost is worth it:**

- The job is *exactly* your wheelhouse and high-budget.
- The job is fresh (just posted, fewer than 10 proposals).
- You're early in cold-start and need to maximize the few good fits.

**When boost is NOT worth it:**

- You're using it on every job. (Burns money.)
- The job is already 20+ proposals deep. (Saturated; visibility won't help.)
- The job has weak signals (vague post, no payment verified). (Boosting bad fits is a double-loss.)

Rule of thumb: **boost 10-20% of your applications, max.** The ones where it's worth fighting for visibility.

### A note: don't boost into bad jobs

Boost has a psychological effect — you've spent more, so you feel committed. This can lead you to take a bad client just to "make the boost worth it." Don't. Sunk cost is sunk. Skip bad clients regardless of what you spent applying.

### The strategic "early bird" approach

Combination strategy that works well:

1. Save searches in Upwork for your niche.
2. Get email/desktop notifications.
3. Triage new jobs within 30 minutes.
4. If a great fit AND has under 5 proposals AND high-budget: apply + boost.
5. Otherwise apply without boost or skip.

This concentrates your Connect spend on the highest-EV applications.

### What about "Featured" / "Plus" memberships?

Upwork sells freelancer subscriptions ($14.99/mo Plus, more for Business). These come with extra Connects, visibility, and analytics.

**Default: don't pay until you're earning consistently.** The free tier is fine for the first 1-3 months. Once you're earning $1500+/month, the Plus plan pays for itself in time saved and visibility.

### Connect-saving habits

1. **Always triage in 30 seconds before applying.** Lesson 5.4 routine.
2. **Don't apply to jobs you wouldn't take if offered.** Free option of "yes" is not free.
3. **Use the "ask a question first" technique** on borderline jobs to save the Connects (some categories let you message without applying).
4. **Withdraw applications that go stale.** Some categories refund Connects on withdrawn-after-N-days proposals. Check terms.

### Reading Upwork's "cost to apply" carefully

Upwork has been experimenting with new pricing models. Sometimes the cost to apply changes by category, region, or job urgency. **Always glance at the Connect cost before applying.** A 16-Connect job that you'd normally apply to at 8 is worth thinking twice about.

## The build step

Audit your Connect spend so far (if any). Or, before applying to your next 10 jobs:

- Track Connects spent.
- Track applications, responses, hires.
- Compute: cost per response, cost per hire.

After 10 applications:

- If cost per response is high (>$20): your proposals aren't landing. Improve them.
- If cost per hire is high (>$60): you're applying to wrong-fit jobs. Tighten triage.

This audit, done monthly, keeps the leak from becoming a flood.

## Common traps

- **"I'll buy 500 Connects and apply to everything."** Strict no. Quality wins. Buy small batches as needed.
- **"Boost makes me feel committed, so I'll quote lower to win."** Don't let boost change your quote. Sunk cost.
- **"I should boost every job to maximize visibility."** Math doesn't work. Boost selectively, on highest-EV jobs only.
- **"Free Connects are too few."** They are. Buy small batches early. As you earn, get Plus when worth it.

## Check yourself

1. Roughly what's the dollar cost per Connect, and what's a typical Connects-per-application?
2. When does boosting a proposal make sense?
3. What's a healthy monthly Connect budget once you're steady-state?

## Next lesson

→ Module 6 begins: [6.1 — Why a scout agent and what it does for your day](06-01-why-scout-agent.md)
`,nn=`# 6.1 — Why a scout agent and what it does for your day

## Why this matters

This is the module that compounds the rest of the course. A scout agent is a small Claude-powered program that runs every morning, browses Upwork for you, scores new jobs against your fit profile, and emails you a shortlist with draft proposals ready to send. It turns "30 minutes triaging Upwork" into "5 minutes reviewing pre-filtered jobs and approving drafts." Over a year, that's roughly 200 hours back — and better job selection on top.

## What you'll learn

- What the scout agent actually does, end to end.
- What it's NOT (and where the limits are).
- The architecture you'll be installing in Lesson 6.4.
- Why this is one of the highest-ROI things you'll build.

## The lesson

### What the scout does, in plain English

Every morning at 7am (or whenever you want), the scout:

1. **Fetches** the latest Upwork job postings matching your saved searches (using Upwork's official RSS feeds — the legal way to do this).
2. **Filters** out junk: low-budget, no payment verified, suspicious posts, off-niche.
3. **Scores** each remaining job against your personal rubric (0-10 fit score).
4. **Drafts** a tailored proposal for any job scoring above your threshold.
5. **Emails** you a digest with: the top jobs, their scores, the draft proposals.

When you sit down at 8am with coffee, your morning Upwork triage is already done. You read the digest, edit any draft you want to tweak, click "send" inside Upwork. You're applying to 5-8 well-fit jobs before most freelancers have even logged in.

That's the dream state. Now let's get specific about boundaries.

### What it isn't

- It's not a magic wand. It scores; you decide.
- It doesn't apply for you. Upwork would (rightly) ban accounts that auto-apply.
- It's not a guarantee of more hires. It's a tool that compresses the *finding and drafting* step.
- It's not free of bias. Garbage rubric in = garbage scores out. You'll tune it.

Here's what you're actually installing.

### The architecture (preview)

What you'll install in Lesson 6.4:

\`\`\`
scout-agent/
  ├── config.yaml          ← your niche, rubric, search queries
  ├── fetch_jobs.py        ← pulls jobs from Upwork RSS feeds
  ├── score_jobs.py        ← runs each job through Claude with the rubric
  ├── draft_proposals.py   ← uses your /proposal skill on top-scoring jobs
  ├── send_digest.py       ← sends the daily email
  ├── run_scout.sh         ← orchestrates the whole pipeline
  ├── state/               ← seen-jobs, rate-limit state
  └── skills/
      └── scout-score.md   ← the scoring skill Claude uses
\`\`\`

It's all Python + one shell script. Less than 600 lines total. Open source. Yours to modify.

So why bother building this when you could just check Upwork manually?

### Why this is high-ROI

Daily triage is the most repetitive part of an Upwork freelancer's day. Every job requires:

- A click.
- Reading the post.
- Checking the client history.
- Mental score: apply or skip.
- If apply: writing a proposal.

Doing this for 20 jobs/day takes 30-60 minutes of focused attention. The scout collapses that to 5 minutes of review.

**Per year savings:** ~250 days × 50 minutes saved = ~200 hours/year. At $80/hr effective, that's ~$16,000 of recovered time.

Plus you make better selections (consistent rubric > tired-morning judgment) and your proposals are pre-drafted instead of written cold under time pressure.

This isn't a standalone tool. It's the capstone of everything you've built so far.

### How it interacts with the rest of your stack

The scout uses everything you've built:

- **Your \`/proposal\` skill** (Lesson 3.7) for drafts.
- **A new \`/scout-score\` skill** for fit-scoring (we write it in Lesson 6.4).
- **The \`CLAUDE.md\` + global instructions** for voice and conventions.
- **The scheduler from Lesson 3.5 territory** (cron / launchd / \`/herobrine\`).

### A small ethical/legal note

Scraping Upwork's website directly violates their terms of service. But Upwork *provides* official RSS feeds for saved searches — using those is fully fair game. We use the RSS feeds. Don't try to scrape the site itself; you'll get IP-banned and possibly lose your account.

If Upwork ever removes RSS feeds (they've been threatening it for years), the scout falls back to: you manually export your search results to CSV once a day, drop into the scout's input folder, and the rest of the pipeline still works. We'll cover that variant too.

### Cost

Running the scout on Claude Max 5x: essentially free (uses your existing quota).

Running on the API (if you want to be efficient with quota): ~$0.50-$2/day depending on volume. ~$15-$60/month.

Even at the high end, it's pocket change relative to what it earns you.

## The build step

No build this lesson — just understand the *why*. Read Lesson 6.2 next. By Lesson 6.4 you'll be installing.

But: spend 10 minutes today thinking about your **personal fit rubric**. What jobs do you want the scout to score highly? Write 5 bullets:

- "Mentions [my niche]" → high score.
- "Client has 5+ hires" → high score.
- "Budget under $X" → low score.
- "Asks for full-time work" → very low score.
- "Says 'AI' or 'Claude' in post" → bonus score.

We'll formalize this in Lesson 6.3.

## Common traps

- **"I want the scout to auto-apply for me."** Don't. It's a violation and counterproductive (low-quality auto-applies tank your visibility). The human-in-the-loop step is where quality lives.
- **"This will only work for fancy niches."** Wrong. Works for any niche. The rubric is yours.
- **"I'll use the scout instead of learning to triage."** Wrong order. Triage by hand for week 1 to learn the patterns. Then install the scout. Garbage rubric otherwise.

## Check yourself

1. What are the 5 stages of what the scout does each morning?
2. What's the legal-safe way to fetch Upwork jobs?
3. Why is human-in-the-loop a feature, not a bug?

## Next lesson

→ [6.2 — Upwork's RSS feeds, search URLs, and what the agent can actually see](06-02-upwork-feeds.md)
`,tn=`# 6.2 — Upwork's RSS feeds, search URLs, and what the agent can actually see

## Why this matters

The scout needs a data source. Upwork provides official RSS feeds for saved searches — this is the safe, sanctioned, sustainable input. No scraping, no ToS violations, no waking up to a banned account. This lesson teaches you how to construct exactly the feed your scout needs, and what data comes out the other end.

## What you'll learn

- How Upwork's search and RSS system works.
- How to construct a query URL.
- How to convert a saved search into an RSS feed URL.
- What fields the feed gives you (and what's missing).
- What to do if/when Upwork removes RSS.

## The lesson

### The basic shape

Upwork has two related URLs you'll care about:

1. **Search results URL** — \`https://www.upwork.com/search/jobs/?q=...\` (human-readable, for you).
2. **RSS feed URL** — \`https://www.upwork.com/ab/feed/jobs/rss?...\` (machine-readable, for Claude).

The RSS URL is derived from the search URL with the same parameters. You build the search; Claude fetches the feed.

### Constructing a search

Open \`https://www.upwork.com/nx/search/jobs/\` in your browser. Build the search you want using the filters:

- **Query keywords** — \`q=claude OR automation OR scraper\`.
- **Hourly rate** — \`hourly_rate=30-150\`.
- **Job type** — \`t=0,1\` (fixed and hourly, or pick one).
- **Budget** — \`amount=200-5000\` (for fixed-price).
- **Country of client** — \`location=United States\` if you want.
- **Workload, duration, experience level** — also filterable.

After you've filtered, copy the URL from the address bar. That's your search URL.

Example:

\`\`\`
https://www.upwork.com/nx/search/jobs/?q=chrome%20extension&t=0&amount=200-5000&sort=recency
\`\`\`

### Converting to RSS

Upwork exposes RSS for saved searches. The pattern:

1. Save the search in Upwork (top-right of the results page → "Save search").
2. Go to your saved searches.
3. Each saved search has an RSS icon / link. Right-click → copy URL.

The URL looks like:

\`\`\`
https://www.upwork.com/ab/feed/jobs/rss?...&securityToken=...&userUid=...&orgUid=...
\`\`\`

The \`securityToken\` makes the feed personal to you. **Treat it as a secret.** Don't paste it in screenshots or commit it to git. If it leaks, regenerate it by deleting the saved search and recreating it.

If your Upwork plan doesn't show RSS links, ask support. Upwork has toggled this UI on and off for various plan tiers over the years, so your account might need it enabled.

### What's in the feed

The RSS feed gives you, for each job, roughly:

- Job title.
- Job description (sometimes truncated).
- Posted time.
- Job URL.
- Category.
- Skills (tags).
- Budget (when stated as a fixed amount or range).
- Country of client.

What's NOT in the RSS:

- Client's full hire history.
- Client's payment-verification status.
- Number of proposals already submitted.

For those, the scout has to either (a) follow the job URL and parse the page (technically against ToS — risky), or (b) defer them to your review step, where you check those signals manually before applying.

We default to **option (b)** — the scout filters on what's in the feed; you check the rest. Safe, fast, and you stay in Upwork's good graces.

### Multiple feeds at once

You'll want 2-4 feeds covering your niche:

- One narrow (your primary keywords).
- One broader (your secondary keywords).
- One specific (e.g., "AI chatbot" if that's a hot sub-area for you).

The scout pulls from all of them, de-duplicates by URL, and processes. Don't overthink the boundaries — if you catch 80% of your niche across three feeds, you're doing fine.

### Fallback: CSV export

If RSS isn't available, fallback option one: manually visit the search page, click "Export to CSV" (when available), drop the CSV into the scout's \`input/\` folder. Rest of the pipeline is the same.

If even that's not available, fallback option two: the scout has a "manual paste" mode where you copy-paste 10-20 job titles + URLs and Claude pulls full details by visiting each URL via Playwright MCP. Slow, but it works.

### Other sources to consider

The scout architecture isn't Upwork-specific. The same pipeline works for Contra, Toptal, WeWorkRemotely, AngelList — anywhere with an RSS feed or CSV export. If you ever diversify off Upwork (Module 8), the scout adapts. For now, Upwork-only is fine.

### Rate limits and politeness

Hit the RSS endpoint at most once or twice per day. The scheduled morning run is enough — new jobs arrive overnight, and you check them in the morning. Don't poll every 5 minutes thinking you'll get an edge; you'll just get rate-limited or banned.

The scout code we install in Lesson 6.4 has built-in rate limiting and de-duplication, so accidental over-fetching won't happen.

## The build step

Do this now:

1. Go to Upwork and build a saved search that matches your niche (use the filters).
2. Save the search.
3. Find the RSS link for it (in your saved searches list).
4. Copy the URL. **Don't share it.**
5. Open the URL in a browser — you should see XML/RSS content. That's the feed.

Save the URL somewhere private (notes app, password manager). You'll paste it into the scout's \`config.yaml\` in Lesson 6.4.

Build 2-3 feeds if your niche has sub-areas. The scout will combine them. Start with one if you're not sure yet — you can always add more later.

## Common traps

- **"Upwork's UI keeps changing — I can't find the RSS link."** Use the search box in Upwork's help center. Or message support. Or use the fallback CSV approach. Don't spend more than 10 minutes on this.
- **"My RSS URL leaked publicly."** Regenerate it: delete the saved search, recreate it. The token rotates.
- **"My feed shows old jobs."** Upwork's RSS sometimes lags. The scout de-duplicates by URL across runs, so old jobs don't get re-scored. Not a problem.
- **"My feed is empty."** Your search filters might be too narrow. Broaden the query, or check that you saved the search correctly.

## Check yourself

1. What's the relationship between a saved search and an RSS feed URL?
2. Why must you treat the \`securityToken\` as a secret?
3. What's in the RSS feed and what's missing?

## Next lesson

→ [6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric](06-03-scout-design.md)
`,on=`# 6.3 — Designing the scout: filters, scoring, and your personal "fit" rubric

## Why this matters

The scout is only as good as its rubric. Plug in a vague rubric and it surfaces noise. Plug in a sharp one and the morning digest is gold. This lesson is where you write yours. The actual installation (Lesson 6.4) just plugs your rubric into the prebuilt pipeline.

## What you'll learn

- The difference between hard filters and soft scores.
- The 8-dimension rubric template.
- How to weight dimensions for your situation.
- How to test the rubric on a handful of real jobs.
- When to update it.

## The scout pipeline at a glance

Before we go deep on the rubric, here's the whole pipeline this rubric plugs into. Keep this diagram in your head — every other piece of Module 6 is one of these boxes.

\`\`\`text
   ┌──────────────────┐
   │  Upwork RSS      │   pull every N minutes (Lesson 6.2)
   │  + saved feeds   │
   └────────┬─────────┘
            │  raw job posts
            ▼
   ┌──────────────────┐
   │  fetch_jobs.py   │   dedupe by URL, store in jobs.jsonl
   └────────┬─────────┘
            │  candidates
            ▼
   ┌──────────────────┐
   │  HARD FILTERS    │   pass/fail — "budget < $100? gone"
   │  (this lesson)   │
   └────────┬─────────┘
            │  survivors
            ▼
   ┌──────────────────┐
   │  score_jobs.py   │   8-dim rubric, 0–100 fit score
   │  + your rubric   │   (this lesson — the part you write)
   └────────┬─────────┘
            │  scored jobs
            ▼
   ┌──────────────────┐
   │ draft_proposals  │   Claude drafts a tailored proposal
   │ .py              │   per top-N scored job (Lesson 6.6)
   └────────┬─────────┘
            │  drafts
            ▼
   ┌──────────────────┐
   │  send_digest.py  │   one email at 8am: top jobs +
   │  → your inbox    │   drafts you can paste-and-send
   └──────────────────┘
\`\`\`

The rubric you write below sits in the SCORE box. It decides what gets to the drafts box, and from there to your inbox. Everything upstream is mechanical (already built for you). Everything downstream is decision-light (auto-draft, auto-send). The rubric is where your judgment goes — so spend the time here.

## The lesson

### Hard filters vs. soft scores

**Hard filters** are pass/fail. If the job fails, it's gone. Examples:

- "Client must have verified payment." (Not in RSS — checked at review time.)
- "Budget under $100 → skip." (Verifiable from feed if budget stated.)
- "Job posted more than 7 days ago → skip." (Week-old jobs get 50+ applicants; you're competing against the herd, not the early birds.)
- "Job contains 'WordPress' in description → skip." (If you've decided you don't take WP jobs.)

**Soft scores** are degrees. The scout gives a 0-10 number on each dimension, then averages or weights them.

Hard filters cut volume fast — often by 70-80% before you even start scoring. Soft scores rank what's left.

### The 8-dimension rubric template

Score each on 0-10. Higher = better fit. Think of this as your personal scoring card — you'll tune it to match your gut, then let Claude apply it consistently across hundreds of posts so you don't have to.

1. **Niche fit** — how close is this to your declared niche?
2. **Tool/stack match** — does the job mention tools you've used (Claude, Python, Vercel, etc.)?
3. **Scope clarity** — is the post specific or vague?
4. **Budget signal** — does the budget look fair for the scope?
5. **Timeline realism** — is the deadline plausible?
6. **Client signals** — does the post read like the client is sophisticated?
7. **Differentiator** — is this a job where Claude gives you a 5x advantage?
8. **Personal interest** — would you actually enjoy the work?

Add them. /80 score. Above 56 (70%) = strong candidate. 40-55 = maybe. Below 40 = skip.

You can weight dimensions if some matter more to you. Niche fit at 2x, for instance, pulls jobs closer to your sweet spot. Budget signal at 0.5x if you're optimizing for experience over income. The scout doesn't care; it just does the math.

### Worked example

Job post: "Need a Chrome extension that adds a 'price tracker' feature to Amazon. When user views a product, the extension queries our backend API and shows the price history. We've been using a clunky setup with Selenium scripts; want to upgrade."

Scoring:

- Niche fit (Chrome extensions): 10.
- Tool match (Claude, JS — yes): 8.
- Scope clarity (specific, with a "currently doing X" anecdote): 9.
- Budget signal (not stated → 5).
- Timeline realism (not stated → 6 default).
- Client signals (sophisticated wording, mentions their current tooling): 8.
- Differentiator (Chrome ext is a Claude strength): 9.
- Personal interest (sounds fun): 8.

Sum: 63/80 → apply. Boost if early.

### Writing your rubric as a prompt

Your rubric becomes the body of a skill the scout invokes. This is where the 8 dimensions above turn into instructions Claude can actually run. The skill prompt looks like:

\`\`\`markdown
You are scoring an Upwork job post for fit. Score 0-10 on each dimension and total.

Dimensions:
1. Niche fit (10 if Chrome extensions / AI chatbots / scrapers; 0 if outside).
2. Tool/stack match (10 if mentions Python, JS, Claude, Vercel; 0 if mentions PHP, WordPress, .NET).
3. Scope clarity (10 if scope is crisp; 3 if vague).
4. Budget signal (10 if stated and >$300; 5 if "open to fair quotes"; 0 if "looking for cheap").
5. Timeline realism (10 if realistic; 2 if "ASAP urgent").
6. Client sophistication (10 if reads sharp; 3 if reads templated).
7. Claude advantage (10 if I can use Claude for 80%+ of the work; 0 if not).
8. Personal interest (10 if this excites me; 5 if neutral).

Output JSON:
{
  "scores": { ... },
  "total": N,
  "verdict": "apply" / "skip",
  "one_line_reason": "..."
}

Be honest. Don't inflate.
\`\`\`

The scout reads each job and calls Claude with this prompt + the job's title and description. Claude returns the JSON. The scout filters and sorts.

### Testing the rubric

Before you trust the scout for daily ops, calibrate the rubric. You're teaching Claude your taste — this is where you check it learned correctly.

1. Hand-pick 10 jobs from yesterday's Upwork browsing (5 you'd apply to, 5 you'd skip).
2. Run them through your rubric prompt manually in Claude Code.
3. Did the scores match your gut?

If the scout is scoring "skip" jobs as 7/10, your rubric isn't strict enough. Tighten.

If it's scoring "apply" jobs as 4/10, you're being too harsh. Loosen.

Do this for two days before trusting the scout to deliver your digest unsupervised. Two calibration rounds beats two weeks of wondering why you're applying to the wrong jobs.

### When to update

Your rubric isn't set in stone. Update it when:

- Your niche shifts (post Module 8).
- A pattern of bad scores keeps showing up (e.g., scout keeps flagging WordPress jobs as "apply" when you don't want them — add a hard filter).
- You realize you're not interested in a category you originally said yes to.

A monthly review during the tune-up (Lesson 9.2) keeps it sharp. Most people touch the rubric 3-4 times in the first month, then leave it alone for months once it's dialed in.

### Things to be honest about in the rubric

The rubric is for you, not for show. Be honest about:

- **Personal interest.** Jobs that bore you take 3x longer because you avoid opening the file. Don't pretend otherwise.
- **Hard nos.** If WordPress is "skip," make it skip. No "maybe if the budget is high enough" exceptions — those turn into regrets.
- **Your actual bandwidth.** Part-time vs. full-time, solo vs. team, deadline-sensitive vs. flexible. A 60-hour project doesn't fit a 10-hour-week schedule no matter how much you want the income.

## The build step

Write your rubric today. Open a notes file:

1. List your hard filters (3-5 bullets).
2. Write your 8-dimension scoring template (adapt the one above to your niche).
3. Calibrate: run it on 5 real jobs manually. Adjust until the scores match your gut.

Save as \`rubric.md\` somewhere you can find. You'll paste it into \`~/upwork-claude-course/scout-agent/skills/scout-score.md\` in Lesson 6.4.

## Common traps

- **"I'll just let Claude judge — no rubric needed."** Inconsistent. Claude's judgments vary run-to-run. A rubric makes them stable.
- **"My rubric is 30 dimensions long."** Too many. Stick to 6-10. Each one should genuinely separate good from bad.
- **"I scored every dimension 10 because I want to apply to a lot of jobs."** That's not scoring; that's wanting. Be honest. Volume is not the goal.
- **"My rubric matches my gut but I'm getting fewer applies than expected."** That's working as intended. You're applying to fewer, better jobs.

## Check yourself

1. What's the difference between a hard filter and a soft score?
2. Why must you calibrate the rubric before trusting it?
3. What's one dimension to weight 2x if your niche is "Chrome extensions"?

## Next lesson

→ [6.4 — Building the scout with Claude Code](06-04-building-the-scout.md)
`,sn=`# 6.4 — Building the scout with Claude Code (using the prebuilt repo)

## Why this matters

Building a scout from scratch would take a week. We're not doing that. You're installing a ready-to-configure version that lives at \`~/upwork-claude-course/scout-agent/\`, plugging in your rubric, and watching it run. By the end of this lesson, your scout hits your saved-search feeds, scores jobs, and emails you a digest. Tomorrow morning, you'll have it in your inbox.

## What you'll learn

- What's in the prebuilt scout repo.
- How to install, configure, and test it.
- How to plug in your rubric and your \`/proposal\` skill.
- How to verify each stage works before relying on it.

## The lesson

### The repo, briefly

The repo (\`~/upwork-claude-course/scout-agent/\`) has 5 working pieces:

- **\`fetch_jobs.py\`** — pulls fresh jobs from your RSS feeds, runs the hard filters, writes \`state/jobs_today.jsonl\`.
- **\`score_jobs.py\`** — runs each job through the rubric skill, writes \`state/scored_today.jsonl\`.
- **\`draft_proposals.py\`** — drafts a proposal for any job above your threshold, writes \`state/digest.json\`.
- **\`send_digest.py\`** — emails the digest.
- **\`run_scout.sh\`** — runs all four in order with logging.

Plus config (\`config.yaml\`), the rubric skill (\`skills/scout-score.md\`), and a troubleshooting guide.

### Step 1 — Copy the repo into your projects area

\`\`\`
cp -R ~/upwork-claude-course/scout-agent ~/claude-projects/02-scout-agent
cd ~/claude-projects/02-scout-agent
git init
git add .
git commit -m "initial scout repo"
\`\`\`

You now own a local copy. Edit it. Make it yours.

### Step 2 — Install Python dependencies

**Always use a virtualenv.** Modern macOS (Homebrew Python) and most Linux distros refuse raw \`pip install\` to protect the system Python (PEP 668 — "externally managed environments"). The venv path is the only path that reliably works:

\`\`\`
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
\`\`\`

You only run \`python3 -m venv .venv\` once. After that, just \`source .venv/bin/activate\` in any shell where you want to run the scout manually. The \`run_scout.sh\` script auto-activates the venv on scheduled runs.

Verify the install:

\`\`\`
python -c "import feedparser, yaml, anthropic; print('OK')"
\`\`\`

If you see \`OK\`, you're set. If you see a \`ModuleNotFoundError\`, your venv isn't activated — check the prompt; it should start with \`(.venv)\`.

### Step 3 — Configure

Copy the example config and edit it:

\`\`\`
cp config.example.yaml config.yaml
\`\`\`

Open \`config.yaml\` in your editor. Fill in:

- **\`feeds:\`** — paste the RSS URLs you generated in Lesson 6.2. (At least one. Up to four.)
- **\`filters.exclude_keywords:\`** — words/phrases that should hard-skip a job. Defaults are a starting point.
- **\`apply_threshold:\`** — 56/80 is the default. Lower to see more drafts; raise to be pickier.
- **\`email:\`** — your SMTP credentials. For Gmail, this is an App Password (16-character code from your Google account security settings, NOT your regular Gmail password) — see Lesson 4.2.
- **\`claude_mode:\`** — keep \`"code"\` if Claude Code is installed and you have a Max subscription. Switch to \`"api"\` if you want to use API credits instead.

\`config.yaml\` is gitignored — credentials stay local.

### Step 4 — Plug in your rubric

Open \`skills/scout-score.md\`. The file ships with a default 8-dimension rubric. Replace it with **your** rubric from Lesson 6.3. Keep the same JSON output shape — the scoring script depends on it.

### Step 5 — Confirm \`/proposal\` exists

The scout invokes the \`/proposal\` skill you wrote in Lesson 3.7. Make sure it lives at:

\`\`\`
~/.claude/skills/proposal.md
\`\`\`

If not, go back to Lesson 3.7 and finish it before running the scout.

### Step 6 — Test one stage at a time

Don't run the whole pipeline first. It'll fail and you won't know where. Test piece by piece.

**Test fetch:**

\`\`\`
python3 fetch_jobs.py
cat state/jobs_today.jsonl | head
\`\`\`

You should see job objects. If empty, your feed URL or filters are wrong — check \`TROUBLESHOOTING.md\`.

**Test scoring:**

\`\`\`
python3 score_jobs.py
cat state/scored_today.jsonl | head
\`\`\`

Each line should be a job with a score and verdict. If you see \`"score": 0\` everywhere, the rubric isn't returning valid JSON — run a single job manually through Claude Code with the rubric prompt and see what's wrong.

**Test drafting:**

\`\`\`
python3 draft_proposals.py
cat state/digest.json | head -50
\`\`\`

For top-scoring jobs you should see drafts. If drafts are empty or contain errors, check that \`/proposal\` works in Claude Code first.

**Test email:**

\`\`\`
python3 send_digest.py
\`\`\`

Check your inbox.

### Step 7 — Run the whole thing

When each stage works:

\`\`\`
bash run_scout.sh
\`\`\`

Watch the output. Log is saved to \`logs/YYYY-MM-DD.log\`. Inbox should have a digest within 2-5 minutes.

### Step 8 — Tune the rubric (calibration round)

The first time you run the scout, you'll get a digest. Look at it like you're grading the rubric, not the jobs:

- Did it surface obviously bad jobs as "top"? Your rubric is too generous. Tighten dimensions.
- Did it skip jobs you'd have applied to? Your rubric is too strict. Loosen.

Iterate over 3-5 days. By day 5, the digest should match your gut. After that, you'll only touch the rubric monthly.

### What to do when the scout has a bad day

Some mornings you'll get 0 top matches. That's not a bug. That's your niche being quiet. Don't lower the threshold to force matches — you'll waste Connects.

Some mornings you'll get 10. Read the top 3-4. Don't apply to all 10 even if scores look good. Connect economics still apply.

### Customizing further

Common modifications:

- **Add a third filter source** (e.g., Indeed RSS for staff jobs). Add another fetcher script.
- **Score by category** instead of overall (split into "automation," "scraping," "chatbot" buckets). Edit the rubric.
- **Send the digest to Slack** instead of email. Replace \`send_digest.py\` with a Slack webhook call (~30 lines).
- **Generate Loom-script suggestions** for jobs you apply to. Bolt on another stage.

The repo is small and readable — fork it for your needs.

## The build step

Do all 8 steps above. End of this lesson:

- [ ] Scout copied to \`~/claude-projects/02-scout-agent/\`.
- [ ] \`config.yaml\` filled in.
- [ ] \`skills/scout-score.md\` reflects your rubric from Lesson 6.3.
- [ ] \`~/.claude/skills/proposal.md\` exists (from Lesson 3.7).
- [ ] Each Python script tested individually.
- [ ] One full run of \`run_scout.sh\` completed.
- [ ] One digest email received.

Don't schedule it yet — that's Lesson 6.5.

## Common traps

- **"I ran the whole pipeline and got cryptic errors."** Test each stage individually first. Errors are much easier to localize.
- **"My RSS feed is empty but the URL looks right."** Open the URL in a browser. If you see "please log in," your saved-search session expired. Regenerate.
- **"Drafts use the example voice from the skill, not mine."** You haven't updated \`~/.claude/skills/proposal.md\` with your real examples. Go back to Lesson 3.7 and put your voice in.
- **"\`pip install\` fails."** Most often your virtualenv isn't activated — re-run \`source venv/bin/activate\` (or \`.\\venv\\Scripts\\Activate.ps1\` on Windows) and try again. If \`pip\` resolves to a system Python, use \`python -m pip install -r requirements.txt\`.

## Check yourself

1. What are the 4 Python scripts and what does each do?
2. Where do you put your rubric, and what shape must its output be?
3. Why test each stage individually before running the full pipeline?

## Next lesson

→ [6.5 — Scheduling it: cron, launchd, or \`/herobrine\`](06-05-scheduling-the-scout.md)
`,an=`# 6.5 — Scheduling the scout: cron, launchd, or \`/herobrine\`

## Why this matters

A scout that runs only when you remember to run it is no better than manual triage. The whole point is "runs while I sleep, digest waits in my inbox." This lesson sets up the schedule. 5 minutes to install, runs every day forever.

## What you'll learn

- The 3 scheduling options.
- A working cron entry (Mac/Linux/WSL).
- A working launchd plist (macOS).
- How \`/herobrine\` does it (claudemaxxing).
- How to verify the schedule and debug silent failures.

## The lesson

### Pick your scheduler

| Option | Where | Pros | Cons |
|---|---|---|---|
| **cron** | Linux / WSL / macOS | Simple, universal | Finicky on Mac sleep |
| **launchd** | macOS only | Native, survives sleep, robust | macOS only, plist syntax is ugly |
| **\`/herobrine\`** | Anywhere Claude Code runs | Skill-based, no plist | Requires the Maxxing stack |
| **Vercel cron** | Cloud (free Hobby tier) | Truly free, off your laptop, reliable | Needs API mode (no CLI in cloud) |
| **GitHub Actions cron** | Cloud (free for public repos) | Free, reliable | Secrets in GitHub |

For most readers: **Vercel cron on the free Hobby tier** if you don't want your laptop running overnight. Cron jobs are included on Vercel's Hobby tier as of 2026 (verified at the time of writing) — confirmed at \`vercel.com/pricing\`. The function-execution budget (4 CPU-hours/month + 1M invocations) more than covers a once-a-day scout run. Whole thing runs in the cloud while you sleep.

If you'd rather keep it local: **launchd on Mac**, **cron on WSL**. Your laptop has to be awake at 7am, but the setup is simpler.

### Option 1 — cron (Linux/WSL/Mac)

The universal option. Works everywhere, installed by default. Edit your crontab:

\`\`\`
crontab -e
\`\`\`

Add this line (replace the path with your actual scout location):

\`\`\`
0 7 * * * cd /home/youruser/claude-projects/02-scout-agent && /bin/bash run_scout.sh >> logs/cron.log 2>&1
\`\`\`

Translation: "At minute 0 of hour 7 (7:00am) every day, run the scout."

Save and exit. Check it's loaded:

\`\`\`
crontab -l
\`\`\`

### Option 2 — launchd (macOS)

The Mac-native way. More robust than cron if your laptop sleeps — launchd will run the job when it wakes. Create a plist file at \`~/Library/LaunchAgents/com.scout.daily.plist\`:

\`\`\`xml
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key>
  <string>com.scout.daily</string>
  <key>ProgramArguments</key>
  <array>
    <string>/bin/bash</string>
    <string>/Users/YOURUSER/claude-projects/02-scout-agent/run_scout.sh</string>
  </array>
  <key>StartCalendarInterval</key>
  <dict>
    <key>Hour</key><integer>7</integer>
    <key>Minute</key><integer>0</integer>
  </dict>
  <key>StandardOutPath</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent/logs/launchd.out.log</string>
  <key>StandardErrorPath</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent/logs/launchd.err.log</string>
  <key>WorkingDirectory</key>
  <string>/Users/YOURUSER/claude-projects/02-scout-agent</string>
</dict>
</plist>
\`\`\`

Replace \`YOURUSER\` with your actual macOS username. Save the file. Load it:

\`\`\`
launchctl load ~/Library/LaunchAgents/com.scout.daily.plist
\`\`\`

To verify it's loaded:

\`\`\`
launchctl list | grep com.scout
\`\`\`

To trigger a test run immediately:

\`\`\`
launchctl start com.scout.daily
\`\`\`

To unload (e.g., if you want to disable temporarily):

\`\`\`
launchctl unload ~/Library/LaunchAgents/com.scout.daily.plist
\`\`\`

### Option 3 — \`/herobrine\`

If you installed the Claude Maxxing skills (Lesson 3.3), \`/herobrine\` wraps schedule creation:

\`\`\`
/herobrine schedule "scout digest" at 7:00 daily, run ~/claude-projects/02-scout-agent/run_scout.sh
\`\`\`

It creates the launchd entry for you. Behind the scenes it's the same as Option 2, but you don't write the plist by hand. The specific command syntax depends on the \`/herobrine\` version you have — check \`/help herobrine\`.

### Option 4 — Vercel cron (free, cloud-hosted)

Best if you don't want to depend on your laptop being on, and don't want to deal with GitHub Actions YAML. The scout runs in Vercel's cloud on the free Hobby tier.

Vercel's Hobby tier includes scheduled functions (cron) at no cost. You deploy the scout as a Vercel project; Vercel calls your function on schedule. No credit card required, no usage charges.

Quick setup:

1. Push the scout-agent repo to a **private** GitHub repo.
2. In your project root, add a \`vercel.json\`:

   \`\`\`json
   {
     "crons": [
       { "path": "/api/scout", "schedule": "0 7 * * *" }
     ]
   }
   \`\`\`

3. Create \`api/scout.py\` (a small wrapper that calls your existing pipeline):

   \`\`\`python
   from fetch_jobs import main as fetch
   from score_jobs import main as score
   from draft_proposals import main as draft
   from send_digest import main as send

   def handler(request):
       fetch(); score(); draft(); send()
       return {"statusCode": 200, "body": "ok"}
   \`\`\`

4. Set environment variables in Vercel's project dashboard:
   - \`ANTHROPIC_API_KEY\` (since you'll use API mode here, not the local \`claude\` CLI).
   - All SMTP variables (server, port, user, pass, recipient).
   - Your feed URLs.

5. Deploy: \`vercel --prod\`.

The cron runs daily at 7am UTC. **Vercel cron is always UTC** — no local-time option (verified at \`vercel.com/docs/cron-jobs\`). So if you want 7am in UTC+4 (Dubai), set \`0 3 * * *\`. If 7am Eastern (UTC-5 / UTC-4 DST), set \`0 12 * * *\` or \`0 11 * * *\`. 

Two more constraints worth knowing:
- Standard 5-field cron format only — no \`MON\`/\`SUN\`/\`JAN\` alternates.
- You can't set both day-of-month and day-of-week at once.

Whole thing free under Hobby tier limits (4 CPU-hours and 1M invocations/month; one daily run uses a tiny fraction). You're not even close to the ceiling.

In \`config.yaml\`, set \`claude_mode: "api"\` for this option since the cloud doesn't have your \`claude\` CLI session.

### Option 5 — GitHub Actions (cloud-hosted)

Best if you're already living in GitHub and don't want to depend on your laptop being on. Push the scout-agent repo to a **private** GitHub repo. Add \`.github/workflows/scout.yml\`:

\`\`\`yaml
name: Daily Scout
on:
  schedule:
    - cron: '0 7 * * *'  # 7:00 UTC daily
  workflow_dispatch: {}

jobs:
  run-scout:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.12'
      - run: pip install -r requirements.txt
      - name: Write config from secrets
        run: |
          cat > config.yaml <<EOF
          \${{ secrets.SCOUT_CONFIG_YAML }}
          EOF
      - run: bash run_scout.sh
        env:
          ANTHROPIC_API_KEY: \${{ secrets.ANTHROPIC_API_KEY }}
\`\`\`

Add three repo secrets in GitHub:

- \`SCOUT_CONFIG_YAML\` — the full content of your \`config.yaml\` (with \`claude_mode: "api"\`).
- \`ANTHROPIC_API_KEY\` — Anthropic API key.

The scout now runs in the cloud at 7am UTC daily. Set the cron to your timezone (GitHub uses UTC).

### Verifying it actually runs

The morning after you schedule it, check two things:

- Your inbox for the digest.
- \`logs/cron.log\` or \`logs/launchd.out.log\` (depending on which scheduler) for proof it ran.

If the scheduler ran but no email arrived, read the log. Errors usually mean SMTP config, missing credentials, or expired RSS token. Fixable in 5 minutes.

If the scheduler didn't run at all:

- **cron:** the cron daemon might not be running, or your crontab line is malformed. Check with \`crontab -l\` and \`grep CRON /var/log/syslog\` (Linux).
- **launchd on Mac:** check the plist syntax is valid (\`plutil -lint ~/Library/LaunchAgents/com.scout.daily.plist\`).
- **macOS Power Nap:** if your Mac is asleep at 7am and Power Nap is off, jobs won't run. Either enable Power Nap or switch to Vercel/GitHub Actions.

### Privacy note

Logs contain job titles, partial descriptions, and any API errors. Don't commit \`logs/\` to a public repo. The \`.gitignore\` already excludes \`state/\` and \`config.yaml\`; add \`logs/\` too if you haven't.

## The build step

Pick one scheduler (cron, launchd, herobrine, or GitHub Actions) and install. Verify with a test trigger:

- **cron / launchd:** trigger manually and watch the log.
- **GitHub Actions:** click "Run workflow" in the Actions tab.

Then wait one real morning. When the digest arrives in your inbox without you doing anything, take a screenshot. That's the moment your scout is alive.

## Common traps

- **"It ran at 7am UTC, which is 11pm my time."** Always think in the timezone of your scheduler. cron and launchd use local time; GitHub Actions and Vercel use UTC.
- **"My laptop was closed; it didn't run."** Yes. Either keep it open / use Power Nap, or move to Vercel or GitHub Actions.
- **"It worked yesterday, didn't run today."** Check the log. Common cause: a transient SMTP error. The next day it usually recovers. Don't panic.
- **"I want it to run twice a day."** Two cron entries. Or change the cron schedule to \`0 7,15 * * *\` for 7am AND 3pm.

## Check yourself

1. What's the cron syntax for "run at 7:00am daily"?
2. What's the advantage of GitHub Actions over local cron?
3. How do you verify a launchd job is actually loaded?

## Next lesson

→ [6.6 — The proposal-generator skill](06-06-proposal-generator-skill.md)
`,rn=`# 6.6 — The proposal-generator skill: from job post to tailored draft

## Why this matters

The scout's drafts are only as good as the \`/proposal\` skill they invoke. You wrote v1 of that skill in [3.7 — Writing your own skill](03-07-writing-your-own-skill.md) — this lesson sharpens it for scout-context (which is slightly different from interactive use) and adds two helper skills that turn scout drafts into polished applications.

## What you'll learn

- Why the scout-context version of \`/proposal\` needs minor tweaks.
- A \`/refine-proposal\` skill for editing scout drafts in 30 seconds.
- A \`/loom-script\` skill for delivery walkthroughs.
- The full chain: scout → draft → refine → apply.

## The lesson

### Why scout-drafts differ from interactive drafts

When you write a proposal interactively, you have context Claude doesn't:

- You've checked the client's profile (hires, reviews, timezone).
- You've thought about your current capacity.
- You may have noticed something specific about the post that you want to call out.

The scout's \`/proposal\` invocation lacks all of that. So its draft is **structurally correct, voice-matched, and 80% of the way there** — but it can't include the bits only you know.

That's fine. The refinement step is yours.

### Sharpening \`/proposal\` for scout use

Open \`~/.claude/skills/proposal.md\` (from [3.7 — Writing your own skill](03-07-writing-your-own-skill.md)). Add this block at the top of the body, just below the heading:

\`\`\`markdown
## Context note (for scout use)
You may be invoked by an automated scout agent with only the job title, description, and stated budget. You do NOT have access to the client's profile history. Therefore:
- Don't make assumptions about the client's experience.
- Don't reference "your past projects" specifically — keep claims to general patterns.
- End with a question that helps clarify scope, since you can't yet know what they've already discussed.
- Keep word count to 130-170 (slightly shorter than interactive, since the user will edit).
\`\`\`

This shifts the drafts from "ready to send" to "ready to edit and send in 60 seconds."

### Build \`/refine-proposal\`

Create \`~/.claude/skills/refine-proposal.md\`:

\`\`\`markdown
---
name: refine-proposal
description: Polish a scout-generated proposal draft. Adds personalization based on details the scout couldn't see (client history, my current capacity, specific value props). Use after the scout produces a draft.
---

# Refine Proposal

You are polishing a draft proposal. Inputs:

1. The original job description.
2. The scout's draft proposal.
3. Optional: details I add (client history, what I've shipped recently, capacity).

Your job:

- Tighten the draft. Cut filler. Make it sharper.
- Add one personal touch I supply (if any) — never invent personal details.
- Make sure the opening line is observation, not introduction.
- Make sure the closing question is genuinely useful (not "let me know if you have any questions").
- Match my voice: direct, conversational, no clichés.

Output the refined proposal. No commentary. Plain text. 130-180 words.
\`\`\`

Now when the digest arrives, your workflow per top job is:

\`\`\`
/refine-proposal

[paste original job description]

[paste scout's draft]

Personal touches: I just wrapped a similar scraper for a Dubai client. Available to start Monday.
\`\`\`

You get a polished draft in 10 seconds. Apply.

### Build \`/loom-script\`

When you actually deliver work later (Module 7), you'll want a Loom walkthrough. Create \`~/.claude/skills/loom-script.md\`:

\`\`\`markdown
---
name: loom-script
description: Generate a 60-90 second Loom walkthrough script from the contents of a project folder. Use before recording the delivery video.
---

# Loom Script

You are writing a 60-90 second Loom walkthrough script for a freelance project delivery. Read the project folder's files (README.md if present, any other context). Produce a script that:

1. **Opens** with one line of context: who I am, what this project is for the client.
2. **Shows** the working result first (not the code).
3. **Walks** through what the client cares about (the outcome), not what I built (the implementation).
4. **Mentions** what would happen if something breaks and how to reach me.
5. **Closes** with a concrete next step: "If you want changes, reply on Upwork. If it's good, I'd love a quick review."

Voice: my normal voice, conversational, no script-y phrasing. Write at speaking pace, not reading pace. Use line breaks for natural pauses.

Output just the script. No stage directions. No timing markers unless asked.
\`\`\`

You'll use this in [7.5 — Loom walkthroughs](07-05-loom-walkthroughs.md).

### The full chain

Tying it together:

1. **6am** — scout runs (cron/launchd).
2. **7am** — you open inbox. Read digest.
3. **For each top job (5 min each):**
   - Click the Upwork link, read the post in context.
   - Check client profile (verified payment, hire history, reviews).
   - If you're going to apply: \`/refine-proposal\` with the draft + your personal touches.
   - Paste into Upwork. Set fixed-price quote per [5.5 — Pricing](05-05-pricing.md). Send.
4. **30-45 min total** to apply to 5-8 well-fit jobs.

Compare to the unmaxxed alternative: 90-120 min, fewer applications, lower quality.

### When to throw out the draft entirely

Sometimes the scout's draft is just wrong. Maybe the job is more nuanced than the description suggested, or the client requires a different angle. Don't fight a bad draft — start over:

\`\`\`
[paste job]

Write me a proposal from scratch using the /proposal skill, focused on [the angle the scout missed].
\`\`\`

The scout buys you a starting point. You're not chained to it.

## The build step

1. Update \`~/.claude/skills/proposal.md\` with the scout-context note.
2. Create \`~/.claude/skills/refine-proposal.md\` from the template above.
3. Create \`~/.claude/skills/loom-script.md\` from the template above.
4. Run the scout, get a digest, and walk through the full chain on one top job — even if you don't actually apply. Feel the rhythm.

## Common traps

- **"The scout drafts feel too generic now."** They should feel "80% there." If they're worse than that, your \`/proposal\` skill examples need work — go back to [1.3 — Examples over instructions](01-03-examples-over-instructions.md) and [3.7 — Writing your own skill](03-07-writing-your-own-skill.md).
- **"I'm spending too much time on each refinement."** You're overworking. The point of the refinement is a 30-second polish, not a full rewrite. If you're rewriting, the draft is bad — improve the skill, don't fight it daily.
- **"My loom scripts sound rehearsed."** Add this line to the skill: "Write fragments. Allow incomplete sentences. Match how I actually speak."

## Check yourself

1. Why does the scout-context version of \`/proposal\` differ from the interactive one?
2. What's the purpose of \`/refine-proposal\`?
3. What's the goal time for processing one top job from digest to applied?

## Next lesson

→ [6.7 — Your daily 30-minute Upwork routine](06-07-daily-routine.md)
`,ln=`# 6.7 — Your daily 30-minute Upwork routine

## Why this matters

A skill is just instructions until it becomes a habit. The scout, the proposal skill, the refinement skill — none of them matter if you don't sit down at 8am and run the routine. This lesson is the ritual. Print it, screenshot it, post it on your wall. Run it daily for 30 days and the freelance income becomes inevitable.

## What you'll learn

- The 30-minute morning routine.
- A 5-minute evening close-out.
- Weekly habits (10 min on Sunday).
- The signs you should adjust the routine.

## The lesson

### The 30-minute morning routine

Time it. Don't go over. Speed is part of the discipline.

**0:00 - 0:05 — Triage the digest (5 min).**

Open the scout digest. For each top job:

- Glance at score and reason.
- Click the Upwork link.
- Verify: payment verified? Hire history good? Proposals under 25?

Decide: apply, skip, or defer. Don't deliberate. Trust the rubric.

**0:05 - 0:25 — Apply to 3-5 jobs (20 min).**

For each "apply" job:

- Open the Upwork job page.
- Run \`/refine-proposal\` with the scout's draft + any personalization (client history insight, your capacity).
- Paste into Upwork.
- Set quote per Lesson 5.5 (floor/fair/fishing).
- Send.

That's ~4 min per application. 5 applications fits in 20 minutes.

**0:25 - 0:30 — Check messages (5 min).**

Reply to urgent messages with a one-liner. Schedule longer replies for later.

**Done. 30 minutes.** Total budget per day for new business development.

### The 5-minute evening close-out

Before logging off:

1. **Check responses.** Did any clients reply to applications? Reply with a one-line acknowledgment + a clarifier question if needed.
2. **Update your tracking sheet.** New applications, responses, hires for the day.
3. **Note one thing you learned** about your niche or proposals. Add to your \`learnings.md\` file — it compounds over months.

5 minutes max.

### Weekly habits (Sunday, 10 min)

Once a week:

- **Review your tracking sheet.** How many applications → how many responses → how many hires? What's the conversion?
- **Recalibrate the rubric.** Were there scout-scored 65 jobs that turned out bad? Or skipped 45s that you'd have wanted? Adjust.
- **Check your Connects spend.** On track or bleeding?
- **Look at your profile.** Any new portfolio item to add? Any tweak to the headline based on what's working?

### What about the rest of your day?

The 30-minute routine isn't the whole job. Most of your time is **delivering** for active clients (Module 7) and **building** your portfolio (Module 4). New business is the smallest slice — 30 minutes a day, max.

Counterintuitively: spending *more* than 30 minutes a day on new business is usually a sign your delivery is broken. If you have 5 active clients and you're spending 2 hours hunting for new ones, something's wrong with how you're treating the 5 you have.

### The "no new business" day

Once you have 3-5 active clients, you can take a "no apply" day occasionally. The scout still runs. You still glance at the digest in case something obvious shows up. But you don't apply to anything that day — you focus entirely on delivery.

Pace yourself. The marathon view.

### Signs to adjust the routine

- **Routinely going over 30 min:** you're not trusting the rubric. Apply faster, or your rubric is too loose.
- **Conversion is bad** (under 10% of applications get a response): your proposals aren't good. Go back to Lesson 1.3, 3.8, 6.6.
- **You're skipping the routine:** something in it is failing you. Adjust the schedule or the email format.
- **You're applying to "maybe" jobs out of FOMO:** your pipeline is too thin. Either narrow your niche more, or invest more in inbound (portfolio, profile, LinkedIn — Module 8).

### The 30-day promise

Run this routine — exactly this — for 30 consecutive working days.

Track:

- Applications sent.
- Responses received.
- Interviews / DMs.
- Contracts won.

At day 30, you'll have real conversion data and a replicable process you can tune. The freelancers who don't make it on Upwork are the ones who quit before they generate that data. Don't be one of them.

## The build step

Today:

1. Block 30 minutes on your calendar for the morning routine. Daily, recurring.
2. Print or screenshot this routine. Stick it where you'll see it tomorrow.
3. Tomorrow morning, run the routine. Time it. Stop at 30 min even if you're not done.
4. Track for 30 days in a Notion table or Google Sheet.

## Common traps

- **"30 minutes isn't enough."** It is. Trust the scout to prefilter. Trust your skills to draft. Discipline > effort.
- **"I'll do the routine on my schedule, not in the morning."** Mornings are when clients post jobs (their morning, often US-aligned). Being early matters. If your timezone makes morning impossible, find your equivalent "fresh-jobs" window.
- **"I'll apply to 20 jobs/day for the first week to ramp."** Don't. Quality > quantity. The algorithm punishes scattershot. 3-5 well-fit applications beats 20 generic.
- **"I missed two days and quit."** Don't quit. Re-start the next day. 30-day streak resets, but consistency over months beats perfection for a week.

## Check yourself

1. What are the 3 time blocks of the daily routine, and how long is each?
2. What's the weekly habit, and what does it do for you?
3. What are 3 signs you should adjust the routine?

## Next lesson

→ Module 7 begins: [7.1 — The first call: scoping a job before you ever quote a number](07-01-scoping-call.md)
`,hn=`# 7.1 — The first call: scoping a job before you ever quote a number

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

\`\`\`
Read this transcript / my notes from a client call. Produce:
1. A clean summary email I can send (4-7 bullets).
2. A list of any ambiguities or follow-up questions I should resolve before quoting.
3. An hour estimate for the full scope.

Notes:
[paste]
\`\`\`

Use the Estimator pattern from [1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md).

## The build step

Imagine a client just accepted your proposal for the landing page from [4.1 — Build your first landing page](04-01-landing-page-build.md). Before quoting:

1. Draft the 7-question pre-call message.
2. Draft a sample 30-minute call script (your opening, your questions, your closing).
3. Draft the post-call summary template.

Save these as \`~/.claude/skills/scope.md\` if you want — though this is one of those skills you'll iterate on heavily, so a draft is fine.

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

**See it in action**: A complete client engagement — scout flag → proposal → scoping call → SOW → build → delivery → retainer pitch — is walked through end-to-end in [\`research/worked-example-client-engagement.md\`](../research/worked-example-client-engagement.md). Read it before your first real contract.

## Next lesson

→ [7.2 — Writing the SOW and getting it signed in DMs](07-02-sow.md)
`,cn=`# 7.2 — Writing the SOW and getting it signed in DMs

## Why this matters

A Statement of Work (SOW) is a short, written agreement of what you're building and for how much. On Upwork, the SOW often lives inside the contract description — not a separate signed document. But the *content* of a clear SOW is what protects you in disputes, sets client expectations, and makes the project run cleanly. This lesson teaches what goes in it.

## What you'll learn

- The 6 sections of a tight SOW.
- How to translate the scoping call (Lesson 7.1) into a SOW.
- The change-request clause that saves you from scope creep.
- Where the SOW lives on Upwork specifically.
- A reusable SOW template.

## The lesson

### The 6 sections of a SOW

1. **Project overview** — 2-3 sentences. What this is, for whom, why.
2. **Deliverables** — bullet list. What you're shipping. Specific.
3. **Timeline** — milestones with dates. Not just "2 weeks total."
4. **Acceptance criteria** — how we'll know it's done. Verifiable.
5. **Pricing & payment** — total, milestone splits, payment terms.
6. **Change requests** — what happens if scope changes mid-project.

Keep it under 400 words. Long SOWs feel like contracts and scare clients. Short SOWs feel like agreements and ship.

### A reusable template

Here's the shape. Copy-paste this for every contract:

\`\`\`markdown
# Statement of Work: [Project name]

**Client:** [name]
**Freelancer:** [you]
**Date:** [date]

## Project overview
[2-3 sentences describing the goal and the deliverable.]

## Deliverables
1. [Specific deliverable 1]
2. [Specific deliverable 2]
3. [Specific deliverable 3]
4. [Specific deliverable 4]

Out of scope (for clarity):
- [Things explicitly NOT included]

## Timeline
- Day 0: contract signed, kickoff.
- Day [X]: first review (showing [Y]).
- Day [X+N]: revision round (if needed).
- Day [Z]: final delivery.

## Acceptance criteria
The project is "done" when:
- [Concrete criterion 1]
- [Concrete criterion 2]
- [Concrete criterion 3]

## Pricing
Total: $[X] fixed.
- 50% on contract acceptance.
- 50% on final delivery and acceptance.
- All payments via Upwork escrow.

## Change requests
Scope changes after this SOW is signed require a written addendum and adjusted pricing. Up to 2 small revisions (≤30 min each) within scope are included free.

## Communication
- Daily one-line update from me (even if "nothing new today, still on track").
- Async via Upwork messages. Calls scheduled as needed.
- Response time during weekdays UTC+4: under 2 hours.
\`\`\`

### A complete worked SOW (with real numbers)

Here's the template filled out for the Bloom Skincare project from \`research/worked-example-client-engagement.md\`. Every section is real — no "[TBD]" placeholders.

---

> # Statement of Work: Shopify → Klaviyo migration
>
> **Client:** Bloom Skincare (Lina, Founder)
> **Freelancer:** Sam
> **Date:** 2026-05-19
>
> ## Project overview
> Replace Bloom Skincare's Shopify → Zapier → Klaviyo automation with a hosted Node webhook on Vercel. The Zapier setup has broken twice in the last month; this migration removes Zapier from the path entirely and preserves the existing custom cart-abandon-after-discount-code event that the previous freelancer never finished.
>
> ## Deliverables
> 1. Vercel-hosted webhook receiving Shopify order/cart events.
> 2. Direct integration with the Klaviyo Track API — no Zapier.
> 3. Re-implementation of the cart-abandon-after-discount-code custom event, verified across 5 test cases.
> 4. README.md in the source repo documenting how to update the webhook and rotate Klaviyo/Shopify credentials.
> 5. 90-second Loom walkthrough delivered on completion.
>
> **Out of scope** (for clarity):
> - Redesign of any Klaviyo email templates.
> - Creation of new email flows beyond the existing 3 (welcome, abandoned-cart, post-purchase).
> - Copy or creative changes.
> - Multi-language support.
> - Migration of historical event data — only forward events from cutover onwards.
>
> ## Timeline
> - **Day 0** (2026-05-19, today): SOW approved, contract signed, kickoff.
> - **Day 2** (2026-05-21): First preview — webhook live in staging, events firing into a Klaviyo test list. Client reviews.
> - **Day 3** (2026-05-22): Revision round if needed; client signs off on staging behavior.
> - **Day 4** (2026-05-23): Cutover to production. Old Zapier flow disabled by 12:00 UTC+4. Loom delivered. Final acceptance.
>
> ## Acceptance criteria
> The project is "done" when ALL of these are verifiable:
> 1. All 3 Klaviyo lists (welcome, abandoned-cart, post-purchase) have received events for at least 24 consecutive hours with zero missed firings.
> 2. Custom cart-abandon-after-discount-code event has been verified to fire correctly across 5 specific test scenarios (documented in the test file).
> 3. README is committed to the repo and covers: credential rotation, log access, troubleshooting steps.
> 4. Loom walkthrough has been delivered and viewed by the client.
>
> ## Pricing
> - **Total: $600 USD fixed.**
> - Milestone 1 (on contract acceptance): $300 funded to Upwork escrow today.
> - Milestone 2 (on delivery and acceptance per criteria above): $300, released on Day 4.
> - All payments via Upwork escrow. No off-platform invoicing during this contract.
>
> ## Change requests
> Scope changes after this SOW is signed require a written addendum (Upwork message thread is fine) and adjusted pricing before any new work begins. Up to 2 small revisions (≤ 30 minutes each) within the original scope are included free.
>
> ## Communication
> - Daily one-line update from me regardless of progress, via Upwork message.
> - Response time during 9am-6pm UTC+4 (Dubai): under 2 hours.
> - All sales/scope discussions stay on Upwork until contract is closed.
>
> ---
>
> Reply "looks good" on Upwork and I'll send the milestone contract. Any edits, let me know and I'll revise.

---

Notice what the SOW *deliberately* includes that beginners skip:

- **Specific dates, not "Day 1 / Day 2"** — dates make the timeline real.
- **An "Out of scope" list at the same prominence as the in-scope list** — this is the section that protects you from scope creep mid-project.
- **Acceptance criteria that are verifiable** — "24 consecutive hours with zero missed firings" is testable; "works well" is not.
- **The change-request clause as a numbered section, not a footnote.**

For your first 5 contracts, write SOWs that long and that specific. After 5, they get faster — but never less specific.

### Where the SOW lives on Upwork

Upwork's contract page has fields for:

- **Job title.**
- **Description.** This is where you paste the SOW.
- **Milestones / payment schedule.**

When you send a contract proposal, you fill these in. The client accepts. The SOW is now part of the record. If a dispute happens later, Upwork sees what was agreed.

**Important:** the description field is where the SOW lives. Don't leave it empty or use the original job post. Replace it with your SOW.

### Translating the scoping call into a SOW

After the scoping call (Lesson 7.1), you have notes. Run them through Claude:

\`\`\`
Convert these scoping-call notes into a tight SOW (≤ 400 words) using the template I've saved at ~/templates/sow.md.

Notes:
[paste]
\`\`\`

Claude produces a draft SOW. Edit. Send to client for sign-off.

You can also create a \`/sow\` skill:

\`\`\`markdown
---
name: sow
description: Generate a Statement of Work from scoping-call notes. Output follows my SOW template — overview, deliverables, timeline, acceptance, pricing, change-request clause.
---

# SOW

Input: scoping-call notes from the user.

Output: a Statement of Work using my standard template. Sections:
1. Project overview (2-3 sentences).
2. Deliverables (bullet list, specific).
3. Timeline (milestones with dates).
4. Acceptance criteria (verifiable, 3-5 items).
5. Pricing (fixed + milestones + Upwork escrow).
6. Change requests (≤2 small revisions included; further scope changes billed separately).

Length: ≤ 400 words. Skip empty sections. Use real numbers from the notes — don't invent any.

[paste 1-2 sample SOWs here for reference]
\`\`\`

### The change-request clause is the most important section

Scope creep kills more contracts than missed deadlines. The change-request clause sets the expectation up front:

> Scope changes after this SOW is signed require a written addendum and adjusted pricing. Up to 2 small revisions (≤30 min each) within scope are included free.

When a client asks for something out of scope mid-project, you point at this clause:

> "Happy to add that — quick note that since it's outside our original scope, it'd be a $150 add-on. Want me to send a change request via Upwork?"

In practice, most clients say "yes, send it" or "actually never mind." Either is fine.

### The "we already agreed by chat" trap

Some clients want to skip a formal SOW. "We agreed by chat, just deliver."

Don't. Paste the SOW into the contract description anyway. If you're already in an active contract without one, send a "putting our agreement in writing" message:

> Quick housekeeping — adding a written summary of what we agreed so we're aligned for the next steps:
> [SOW]

Most clients appreciate it. The 10% who push back are exactly the ones you need this for.

### Milestones on Upwork

Upwork lets you split fixed-price contracts into milestones. Each milestone is funded to escrow separately and released when you mark it complete — so you get paid as you ship, not all at the end.

Defaults that work:

- **50/50 split** — for projects under 1 week. Half up front, half on delivery.
- **30/40/30 split** — for 1-3 week projects with a clear review point in the middle.
- **4+ milestones** — diminishing returns. Three is usually enough unless the client has a specific reason to split further.

Match the milestones to the timeline in the SOW. If your SOW has three review points, use three milestones.

## The build step

Take the imaginary landing-page project from Lessons 4.1 and 7.1. Write a full SOW using the template. Be specific about deliverables and acceptance.

Then create \`~/.claude/skills/sow.md\` with the body from above. Test it by feeding it your scoping-call notes (real or imagined). Iterate until the output is clean enough you'd send it without edits.

## Common traps

- **"My SOW is so long the client won't read it."** Trim. Under 400 words. Cut the legal-sounding fluff.
- **"The client says 'just trust me, no SOW needed.'"** That client is exactly why the SOW exists. Send it anyway, framed as "for both our protection."
- **"I forgot to include something and the client demanded it free."** Send a change request. Hold the line politely. If they refuse to pay extra, you're not obligated to build it.
- **"Upwork's contract dispute went against me."** Most losses happen because the freelancer didn't have a clear SOW in the contract description. Don't be that freelancer.

## Check yourself

1. What are the 6 sections of a tight SOW?
2. Where does the SOW live on Upwork specifically?
3. What's the wording of a good change-request clause?

## Next lesson

→ [7.3 — Building fast with Claude Code without setting your hair on fire](07-03-building-fast-safely.md)
`,un=`# 7.3 — Building fast with Claude Code without setting your hair on fire

## Why this matters

Speed is your edge on Upwork. But careless speed produces buggy deliverables and angry clients. This lesson teaches the rhythm of moving fast *and* safely — using everything from Modules 1-3 in the right combination during a real client build. The work itself isn't hard; it's the pacing and the checkpoints that separate "done in 3 hours" from "broken in 3 hours".

## What you'll learn

- The 5-phase build rhythm for a typical client job.
- When to use each mode (Ask / Accept Edits / yolo / Plan).
- Git habits that let you sprint without fear.
- The "10-minute checkpoint" rule.
- When to slow down.

## The lesson

### The 5-phase rhythm

A typical 2-8 hour client build has these phases. You'll use this structure whether you're building a landing page, a scraper, or a simple integration.

**Phase 1 — Brief (5-10 min).** Set up the project folder, write CLAUDE.md from the SOW, scaffold the basic structure. Mode: Ask. You're setting up guardrails before the sprint.

**Phase 2 — Generate (20-60 min).** Have Claude produce a first-pass implementation. Mode: Accept Edits. This is where most of the code gets written, and you're mostly watching.

**Phase 3 — Iterate (30-90 min).** Refine with the Iterator pattern ([1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md)). Mode: Accept Edits. Still fast, still letting Claude do the work, but you're steering.

**Phase 4 — Polish (15-30 min).** QA pass. Critique pattern. Mode: Ask — you want to read every change now. This phase catches the bugs that lose you 5-star reviews.

**Phase 5 — Deliver (15-30 min).** Loom walkthrough, README, hand-off message. Mode: Ask. The packaging that makes a $300 job feel like $800 of value.

Total: 1.5-4 hours for most landing pages, scrapers, and integrations. Some bigger projects span 2-3 sessions.

### Phase 1 — Brief

\`\`\`
mkdir -p ~/claude-projects/clients/2026-05-acme-landing
cd ~/claude-projects/clients/2026-05-acme-landing
git init
\`\`\`

Create CLAUDE.md by pasting the SOW + your conventions. Set permission mode to **Ask** while you set things up — you're defining the boundaries before the fast part starts. Then commit:

\`\`\`
git add .
git commit -m "scaffold"
\`\`\`

That first commit takes 30 seconds and gives you a clean rollback point if the next phase goes sideways.

### Phase 2 — Generate

Switch to **Accept Edits** mode (\`Shift+Tab\`). Now you're ready for speed. Give Claude the first big task:

\`\`\`
Read CLAUDE.md. Build the landing page per the SOW. One index.html with inline CSS. No JS. Deliver to v0 standard — we'll iterate after.
\`\`\`

Claude scaffolds files. You watch. When done, commit:

\`\`\`
git add . && git commit -m "v0"
\`\`\`

This commit is your safety net. If Phase 3 goes sideways, you have a clean v0 to roll back to. Most people skip this and regret it 40 minutes later.

### Phase 3 — Iterate

Still **Accept Edits** mode. Iterator pattern ([1.4 — Ten prompt patterns](01-04-ten-prompt-patterns.md)) — short, specific feedback:

- "Tighten the hero — too long, too generic."
- "Bigger contrast on the CTA button."
- "Make the testimonial section less dense."

After every 3-5 changes, commit:

\`\`\`
git add . && git commit -m "v1 — tighter hero, contrast"
\`\`\`

This is the **10-minute checkpoint rule**: every ~10 minutes of work, commit. If something breaks, you lose 10 minutes max. Most people who say "Claude broke my project" skipped this step.

### Phase 4 — Polish

Switch back to **Ask** mode. Now you want eyes on every change. This phase is the difference between "it works" and "it looks professional".

Critique pattern:

\`\`\`
Review index.html as if you were a senior designer doing QA. Find 5 things that would bother a paying client. Rank by impact.
\`\`\`

Fix the top 3-4. Commit after each.

QA pass ([7.4 — QA checklist](07-04-qa-checklist.md)):

\`\`\`
Open index.html in Playwright at 375x800 and 1440x900. Take screenshots. Report 3 issues at each viewport. Then fix.
\`\`\`

Final commit:

\`\`\`
git add . && git commit -m "v2 — polish pass"
\`\`\`

### Phase 5 — Deliver

Loom script via \`/loom-script\` ([6.6 — Proposal generator skill](06-06-proposal-generator-skill.md)). Record the Loom. Write the README. Hand-off message in Upwork.

Final commit + tag:

\`\`\`
git tag v1.0-delivered
\`\`\`

### When to use yolo mode

Almost never on client work. The exception: a throwaway feature you'd rebuild if it went wrong, or inside a Ralph loop ([3.5 — Ralph pattern](03-05-ralph-pattern.md)) for a well-defined scope where you've already mapped the blast radius.

For 95% of client work, **Accept Edits** is the right balance of speed and safety. yolo feels faster until something breaks and you spend 30 minutes figuring out what changed.

### Git habits that let you sprint

**Commit before every major task.** Cheap insurance. **Use \`git diff\` between phases** to see exactly what changed and catch surprises before they compound. **Branch when experimenting** — \`git checkout -b experiment-X\` lets you try something risky, and \`git checkout main\` returns you to safety if it doesn't work. **Tag deliveries** with \`git tag v1.0-delivered\` after each handoff so you can navigate back easily when the client comes back three months later asking for changes.

### The "10-minute checkpoint" rule

Set a 10-minute timer (or just be aware of time). At each tick, commit your in-progress work, glance at what's been built, and decide: continue, redirect, or roll back?

This prevents the "I've been working for 90 minutes and now nothing works" disaster. The maximum damage zone is 10 minutes. You'll skip it at first because it feels like overhead. It's not — it's the habit that lets you sprint without fear.

### Signs to slow down

Move fast by default. Slow down when **you're tired** — speed without judgment produces mistakes, and you'll spend more time fixing them than you saved. Slow down when **the scope changed mid-build**; don't sprint into new territory without pausing to replan first. Slow down when **you're past the original time estimate by 50%** — something's wrong, and plowing forward won't fix it. Slow down when **you catch yourself ignoring small errors**; "it probably doesn't matter" is the cry of someone about to ship a bug. Slow down when **client feedback is contradictory** — don't pile changes on changes; re-align with the client first.

### When the build hits a wall

Sometimes Claude generates code that doesn't work and you can't figure out why. The fast path: **re-state the problem clearly** (often the issue is in your prompt, not Claude's output), **roll back to the last known good commit** (\`git reset --hard HEAD~1\`), and **try a different approach** — different phrasing, different library, different structure. If you're stuck for 30+ minutes, ask Claude "what's the most likely thing going wrong" using the Critique pattern. Thrashing for an hour is expensive; rolling back and trying again takes 10 minutes.

### Don't deliver tired

A surprising number of bad reviews come from a client opening the delivery, finding an obvious bug, and being livid. You missed it because you delivered at 2am after a 6-hour sprint.

Default: never ship in the last hour of a long work day. Sleep on it. Ship in the morning after a fresh QA pass. The extra 8 hours costs you nothing and saves you from refund requests.

## The build step

This is mostly a mindset lesson. The build step: take one of your portfolio projects from Module 4 (or a real client job) and rebuild it following the 5-phase rhythm exactly. Time each phase. Note where you wanted to skip a step — you will want to skip the checkpoints, the commits, the polish phase. Resist.

After you've done this once deliberately, the rhythm becomes default. You'll stop thinking about it and just do it.

## Common traps

- **"I'll skip the commit because it's a small change."** Then small changes compound into unreviewable diffs. Commit anyway.
- **"I'll skip Phase 4 because I'm in a rush."** Phase 4 is the most important phase. Skip Phase 3 before you skip Phase 4.
- **"I'll deliver without a Loom because it's a small project."** A Loom is your differentiator. 60 seconds of you walking the client through what you built converts a 4-star review into a 5-star one.
- **"yolo mode would make me faster."** Until something breaks. Stay in Accept Edits.

## Check yourself

1. What are the 5 phases of a typical build?
2. What's the "10-minute checkpoint rule"?
3. When is yolo mode appropriate for client work?

## Next lesson

→ [7.4 — QA before delivery: the 10-minute checklist](07-04-qa-checklist.md)
`,dn=`# 7.4 — QA before delivery: the 10-minute checklist

## Why this matters

A 10-minute QA pass before delivery prevents most of the "this is broken" emails that destroy reviews. Most freelancers skip this step. Doing it consistently is what separates 4-star and 5-star averages.

## What you'll learn

- The universal 10-minute pre-delivery checklist.
- Specific add-ons for each project type (landing pages, scrapers, extensions, chatbots).
- How to automate parts of the checklist with Claude + Playwright.
- The "fresh-eyes test" — and why it matters.

## The lesson

### The universal 10-minute checklist

Regardless of what you built:

1. **Does it run from scratch?** Clean folder, follow the README, does it work?
2. **Does it match the SOW?** Open the SOW. Tick off each deliverable.
3. **Spelling and grammar.** Run through any copy.
4. **Console errors.** Open browser DevTools. Any red?
5. **Mobile viewport.** Does it work at 375px wide?
6. **Edge cases.** Empty inputs. Long names. Special characters. Slow connections.
7. **Secrets check.** No API keys in code or repo. \`.env\` in \`.gitignore\`.
8. **Personal info check.** No "test@yae.com" or your personal data left in.
9. **README is accurate.** Does it describe what you actually built?
10. **One thing you'd add if you had more time** — note it for the delivery message ("future improvement").

You don't need to be obsessive. Speed through. 10 minutes max.

### Automating with Claude

Make a \`/qa\` skill. Create \`~/.claude/skills/qa.md\`:

\`\`\`markdown
---
name: qa
description: Run the pre-delivery QA checklist against the current project. Outputs a structured report.
---

# QA

Run a 10-minute pre-delivery QA pass. Open relevant files, use Playwright when available, and produce a report covering:

1. Project runs from scratch (yes/no/uncertain — describe the test).
2. Match against SOW (read CLAUDE.md or SOW.md if present; tick each deliverable).
3. Spelling/grammar — list any issues found in user-visible text.
4. Console errors when running locally — paste any errors.
5. Mobile viewport (375px wide) — describe visual issues.
6. Edge cases tested — list which ones and the results.
7. Secrets check — confirm no keys or \`.env\` content leaks.
8. Personal info check — confirm no leftover test data.
9. README accurate — does it match the actual project? Note discrepancies.
10. One future-improvement note — what would I do with another hour?

Output as a Markdown report with checkboxes. Be honest. Don't say "all good" if you didn't actually check.
\`\`\`

Run before delivery:

\`\`\`
/qa
\`\`\`

Claude produces a checklist. You read it. Fix the failures.

### Specific add-ons by project type

**Landing pages:**

- Lighthouse score: open Chrome DevTools → Lighthouse → Run. Aim for 90+.
- Image weights: any image over 500KB?
- Contact form actually delivers (not just clicks).
- All CTAs go somewhere (no \`href="#"\`).
- Open Graph tags for social sharing.

**Scrapers / scheduled scripts:**

- Runs end-to-end on actual production input.
- Handles empty input.
- Handles malformed input.
- Logs go somewhere readable.
- Doesn't crash on first error — retries appropriately.
- Cron entry actually fires (run it manually once).

**Chrome extensions:**

- Works in a fresh browser profile.
- Permissions in manifest are minimal.
- No console errors on background or content scripts.
- Icons load (16x16, 48x48, 128x128).
- Works on the 3-5 sites the client cares about most.

**AI chatbots / RAG:**

- Asks 5 representative questions from the client's intended use case.
- Says "I don't know" when the answer isn't in the index.
- Doesn't hallucinate.
- Cites sources (if that's part of scope).
- Embed widget loads on the client's actual site (test the staging build).

**Integrations / webhooks:**

- End-to-end test with real payloads.
- Failure modes: what happens if the destination is down?
- Logging visible to client (or you).
- Test the "100 fast events in a row" scenario.

### A worked QA report (what \`/qa\` actually produces)

Here's what running \`/qa\` against a real client project (Sam's Bloom Skincare migration from the worked example) outputs. Read it once so you know what to expect — and what a "passing" report looks like vs. one that flags real issues.

\`\`\`
## QA Report — Bloom Klaviyo Migration
### Generated: 2026-05-22, end of Day 3

1. **Project runs from scratch**
   ✅ Cloned fresh from GitHub, \`npm install\`, \`vercel dev\` — webhook responds 200 on /health.
   Test: sent a sample Shopify order via curl with valid HMAC signature → received in Klaviyo test list within 2 seconds.

2. **Match against SOW**
   ✅ Deliverable 1: Vercel-hosted webhook — live at https://bloom-klaviyo.vercel.app
   ✅ Deliverable 2: Direct Klaviyo Track API — no Zapier in path.
   ✅ Deliverable 3: Custom event re-implementation — verified 5/5 scenarios in tests/custom-event.test.js.
   ⚠️ Deliverable 4: README.md exists but is missing the "rotating Shopify webhook secret" steps. ACTIONABLE.
   ⚠️ Deliverable 5: Loom not yet recorded. Scheduled for tomorrow.

3. **Spelling/grammar**
   ✅ No user-facing text in this project (it's a webhook); only log strings and one error response, both clean.

4. **Console errors when running locally**
   ✅ \`vercel dev\` logs show 0 errors across 20 test events.
   ⚠️ One warning: "Klaviyo rate limit approaching" fired once during burst testing. Expected behavior, retry logic handles it — but log message could be clearer. NICE-TO-HAVE.

5. **Mobile viewport (375px)**
   ✅ N/A — this project has no UI.

6. **Edge cases tested**
   ✅ Empty cart payload: returns 400 with clear error message.
   ✅ Malformed JSON: returns 400, logs the bad payload for debugging.
   ✅ Klaviyo API 429 (rate limit): retries with backoff, completes within 3 attempts.
   ✅ Klaviyo API 500: retries 3x, then logs failure and returns 500 to Shopify (Shopify will retry).
   ⚠️ Klaviyo API key invalid: currently retries 3 times before failing. Should fail immediately on 401. ACTIONABLE.

7. **Secrets check**
   ✅ \`grep -ri "klav-" .\` → no matches outside .env (which is .gitignored).
   ✅ \`grep -ri "shopify_" .\` → no matches outside .env.
   ✅ No Vercel env vars leaked into source files.

8. **Personal info check**
   ✅ No test emails or names of the freelancer left in code.
   ⚠️ README example uses "test@example.com" — could be customized to client domain. COSMETIC.

9. **README accurate**
   ⚠️ See item 2 — missing credential rotation section. Also: README says "supports 3 Klaviyo lists" but technically the code supports any number; only the documented 3 are configured. Should clarify. ACTIONABLE.

10. **Future-improvement note**
    With another hour: would add a Slack notification on webhook failures, plus a basic dashboard endpoint showing event count over the last 24h.

### Summary
- ✅ 6 pass
- ⚠️ 4 items flagged: 3 actionable (~30 min total), 1 cosmetic.
- 🚫 0 hard blockers.

Recommended: fix the 3 actionable items before delivery. Total: ~30 min.
\`\`\`

Notice the structure. Each item has ✅ / ⚠️ / 🚫. Each ⚠️ has a severity tag (ACTIONABLE / COSMETIC / NICE-TO-HAVE) so you know what's worth fixing before delivery vs. what can ship.

Most QA reports will look like this — a few real issues, mostly fine. The point of \`/qa\` is to catch the **few real issues**, not produce a clean checklist. If \`/qa\` ever returns "everything ✅" on a non-trivial project, distrust it — push back with "find 3 issues you missed."

### The "fresh-eyes test"

Sometimes the best QA is **closing the project and opening it tomorrow.** Things you missed at 11pm jump out at 7am.

For client work, build a buffer into your timeline so you can sleep before delivery. Even one night. Massive return on quality.

If the timeline doesn't allow, find a willing eye (a friend, a peer, your partner). 60 seconds of "what's the first thing you notice?" catches a surprising amount.

### "What if the SOW says something Claude didn't build?"

This is the most common QA failure. Don't ship anyway and hope.

Options:

1. **Build the missing piece** if the time exists.
2. **Tell the client** before the deadline: "Realized we missed [X] from the SOW. Two options: deliver tomorrow with it included, or deliver today without and add it in a small follow-up." Most clients pick the delayed-but-complete option.

What you don't do: deliver, hope they don't notice, then deal with their disappointment.

### The "secret leak" check

Run this from your project folder before any commit / delivery:

\`\`\`
grep -r "sk-ant-" .
grep -r "sk-proj-" .
grep -r "AKIA" .
grep -ri "password" . | grep -v ".gitignore"
\`\`\`

Any hits? Investigate. Remove. Rotate the leaked secret with the provider.

Most secret leaks happen during the move from local dev to delivery — you forgot to scrub a \`.env\` file you used for testing. The check above is mechanical and takes 30 seconds.

### Don't skip QA on small projects

Counter-intuitive: small projects are where you skip QA most often, *and* where small bugs hit the client immediately because there's less surface area. A 1-bug 5-file project might have a 100% bug-encounter rate. QA both ways.

## The build step

Take one of your portfolio projects. Run the 10-minute checklist on it. Fix what fails. Run again. Commit the improvements.

Then create the \`/qa\` skill from above. Save to \`~/.claude/skills/qa.md\`. Test it on a different project.

By the end of this lesson, you have a one-command QA pass for every future delivery.

## Common traps

- **"I'm sure it's fine, no need to QA."** Famous last words. 10 minutes of QA is the cheapest insurance you'll ever buy.
- **"QA found nothing, so I wasted 10 minutes."** No — you confirmed quality. That's the win, not the bugs found.
- **"I'll QA next time, just need to ship this one."** Habit forms one ship at a time. Skip once and you'll skip forever.
- **"My QA report says 'all good' even when there are issues."** Tighten the skill: tell it to be ruthless and never default to "all good."

## Check yourself

1. What are 3 items on the universal 10-minute checklist?
2. Why is the "fresh-eyes test" so effective?
3. What command checks for leaked API keys in your project?

## Next lesson

→ [7.5 — Loom walkthroughs that turn delivery into upsell](07-05-loom-walkthroughs.md)
`,pn=`# 7.5 — Loom walkthroughs that turn delivery into upsell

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

"One thing to know — if you edit the headline, it's in \`index.html\` line 24. I dropped a comment so it's easy to find. If anything ever breaks, send me a message on Upwork and I'll fix within 24 hours."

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

Don't script word-for-word. Use a \`/loom-script\` skill from Lesson 6.6 to generate **bullet points** of what to cover. Read them once. Press record.

If you stumble, don't stop — Loom lets you trim. Get to the end. Then trim 1-2 awkward moments at the start and end. 90% of Looms are usable in the first take if you don't aim for perfect.

If you really stumble: re-record. Total time for the second take is 2 minutes (you know what you're saying).

### A complete 90-second script (use as a starting frame)

Here's an actual Loom script for a delivered project — the Bloom Skincare Shopify→Klaviyo migration from \`research/worked-example-client-engagement.md\`. Read it out loud. Time yourself. You should land around 80-95 seconds.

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

You don't have to follow this script word-for-word. Generate yours with the \`/loom-script\` skill (Lesson 6.6), tweak in your voice, record. Aim for the same shape.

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
`,mn=`# 7.6 — Asking for the review, the referral, and the next job

## Why this matters

The work is delivered. Most freelancers stop here and leave money on the table. The five minutes after a successful delivery are when reviews are most likely, referrals are most natural, and the door to the next job is widest open. This lesson is the script for all three.

## What you'll learn

- The "post-delivery 5 minutes" routine.
- How to ask for a review without being awkward.
- How to ask for a referral without being needy.
- How to position the *next* project — sometimes the client doesn't even know they want one yet.
- How to handle silence after delivery.

## The lesson

### The post-delivery 5 minutes

After you've sent the delivery message + Loom ([7.5 — Loom walkthroughs](07-05-loom-walkthroughs.md)), do these three things, in this order, within the same hour:

**1. Make sure the client received it.**

A brief "Just sent over the delivery. Loom included. Take a look when you have 5 min and let me know how it lands?" If you already wrote that in the delivery message, skip this.

**2. Wait for their first reaction.**

Don't push. Don't follow up an hour later. They saw it — they'll respond when they're ready. Could be 10 min, could be 2 days.

**3. When they respond positively, ask.**

The response will be one of:
- "Looks great, thanks!" → time to ask.
- "Few small things..." → fix first, ask after.
- Silence → wait 24-48h, then nudge once.

For positive responses, your reply:

> "Glad it landed. Two quick favors if it was a good experience:
>
> 1. A short review on the Upwork contract page would really help my profile.
> 2. If you ever know someone else who could use [the kind of work you did], I'd love an intro.
>
> And if there's anything I can keep helping with — happy to scope a follow-up. Thanks again, [name]."

That's it. Three asks, embedded naturally:

- **Review.**
- **Referral.**
- **Repeat business.**

### The "review" ask, deconstructed

- **Frame it as a favor**, not an obligation. They feel agency.
- **Specify what to do** (review on contract page). Reduces friction.
- **Conditional on a good experience.** Builds trust. If it wasn't good, they'll tell you instead of leaving a bad review.

Most satisfied clients will leave a review when asked directly like this. Without the ask, many won't remember or won't bother — they're busy and your contract is one of fifty things they closed that week. Some still won't follow through after you ask. That's fine.

### The "referral" ask, deconstructed

- **"If you ever know someone..."** — non-pressuring. Lets the client think about it organically.
- **Be specific about the kind of work** ("for landing pages" / "for AI chatbots") so they remember when the situation arises.
- **No commission or kickback talk.** Keep it pure.

Most referrals come weeks or months later, not the same day. The ask plants the seed.

### The "next job" positioning

Don't ask "do you have more work?" That's needy.

Do say "happy to scope a follow-up if there's anything I can keep helping with." That's confident. It invites without demanding. Most clients won't have a next project queued up that instant — but now they know you're available, and when something does come up, you're top of mind.

Variations for specific situations:

- If you noticed something during the project: "While I was in there, noticed your contact form is missing X. Quick fix, would take 30 min. Want me to do it as part of this contract, or scope as a follow-up?" (The "noticed while I was in there" framing is gold — it's consultative, not sales-y.)
- If they have a clear next phase: "You mentioned wanting Y at some point — I have time week of [date]. Want me to send a small SOW?"
- If they're in a niche you want more of: "I've been thinking about offering [related service] as a package. If you ever want to do that, you'd be one of my favorite clients to do it with." (This one plants a seed and makes them feel special — works surprisingly well.)

### Handling silence

Sometimes the delivery message gets no response. Wait 24-48 hours, then send a one-line nudge:

> "Hey — just checking in. Did the delivery come through okay?"

Friendly. Not pushy. If still silent another 48 hours:

> "Following up on the delivery from [date]. Want to make sure you got everything. If anything's not landing right, happy to address."

If still silent 5+ days:

> "Hey — sending a final note. I'll close the milestone on my end soon since the work is delivered, but want to make sure you saw it. If something came up on your end, totally understand — let me know either way."

Upwork allows you to release escrow on your side if the client goes truly dark. Don't rush this — give them a generous window first. Most silent clients eventually respond; they're just busy or forgot to hit send.

### Handling bad reviews

Most reviews will be 4.5-5 stars. Sometimes you get a 4 you think should be a 5. Wait a day, then message:

> "Hey — saw your review, thanks for the time you took. Out of curiosity, what would have moved it from 4 to 5 stars for you? Genuine feedback is gold for me."

Three outcomes:

1. They tell you something specific. Use it.
2. They feel slightly bad and edit the review up. Less common, but happens.
3. They don't respond. No loss.

If you get a 3-star or lower review you think is unjust, don't fight in writing. Address the feedback respectfully in a single reply, then move on. Public arguments hurt you more than the bad review ever will.

### Building the "client diary"

After every contract closes, write 5 minutes of notes in a file like \`~/claude-projects/02-scout-agent/client-diary.md\`:

- Client name + Upwork link.
- What you built.
- What went well.
- What went badly.
- Whether you'd work with them again.
- Anything you'd quote differently if a similar job came in.

After 20 contracts you have a compounding database of your own pattern-recognition. You'll spot red flags in job posts before you waste a Connect. You'll price faster because you've seen the shape before. Worth its weight in gold.

### Re-engagement, 3 months later

For your best clients, schedule a "checking-in" message 90 days after closing the contract:

> "Hey [name] — checking in. How's [the thing I built] performing? Anything I can help tune up? I've been working on [adjacent thing] too if it ever becomes useful."

Most won't respond. Some will say "all good, thanks." A few will have a follow-up project they've been meaning to scope — your message is the nudge that makes it happen. Set a calendar reminder; don't trust yourself to remember.

## The build step

Three things:

1. **Write your own version** of the "post-delivery ask" template above. In your voice. Save as a reusable note or skill. The template in this lesson works, but you'll deliver it more naturally if it sounds like you.

2. **Set up a tracking system.** Notion table, Google Sheet, whatever. Columns: Client, Contract, Date Closed, Review (Y/N), Referral Asked (Y/N), 90-day Follow-up Date. Takes 5 minutes to set up; you'll use it for years.

3. **For each previously closed contract** (when you have any), set a 90-day follow-up reminder.

This tiny system, run for a year, turns a one-and-done freelance business into a compounding one.

## Common traps

- **"Asking for reviews feels desperate."** It's professional, not desperate. Clients are busy — without the ask, they'll close the tab and move on. With the ask, they remember.
- **"I'm afraid to ask for a referral, what if they don't have one?"** Then they say "I don't have one right now." Nothing lost. The seed is planted.
- **"I'll wait a while before asking for the next project."** Strike while warm. Within a week of closing, not a month later when they've forgotten your name.
- **"I lost a 5-star to 4 because of one weird thing — I'm going to argue."** Don't. Ask for feedback. Move on. A pattern of 4.8+ doesn't suffer from a single 4.

## Check yourself

1. What's the 3-part ask after a positive delivery response?
2. What's the cadence for nudging a silent client?
3. What's the "client diary" and why do it?

## See it played out

The retainer pitch attached to the delivery message — the move where this lesson actually lands a recurring revenue stream — is shown in context in [\`research/worked-example-client-engagement.md\`](../research/worked-example-client-engagement.md). The "Friday evening — Client closes contract" section is the specific moment. Worth reading to see how the ask flows naturally when wired into a real delivery message.

## Next lesson

→ Module 8 begins: [8.1 — From freelancer to operator: when to start saying no](08-01-freelancer-to-operator.md)
`,yn=`# 8.1 — From freelancer to operator: when to start saying no

## Why this matters

Most freelancers cap out somewhere between $3k-$8k/month not because demand dries up, but because they stay in "yes mode" too long. Saying yes to everything keeps you a freelancer. Saying no strategically is what turns you into an operator with leverage. This module is about the leap.

## What you'll learn

- The 3 mindset shifts from freelancer to operator.
- The 4 categories of "no" you'll start using.
- A simple framework for deciding what to say no to.
- The signals that you're ready to make this shift.

## The lesson

### The 3 mindset shifts

**Shift 1 — From "I do everything" to "I do these 3 things."**

Freelancers take whatever pays. Operators have a tight service catalog and decline jobs outside it. The narrower the catalog, the higher the margins.

**Shift 2 — From "more hours" to "more leverage."**

Freelancers grow income by adding hours. Operators grow income by packaging, productizing, retainering, and (eventually) hiring.

**Shift 3 — From "best price" to "best fit."**

Freelancers compete on price. Operators compete on fit, speed, and trust. They walk away from clients who only see them as a price line.

### The 4 categories of "no"

**No to off-niche jobs.** Even if they pay.

The opportunity cost of an off-niche job is the on-niche job you couldn't take. Plus the review for an off-niche job doesn't help your niche search rank.

**No to bad-fit clients.** Even if they're on-niche.

Some clients are red-flag-heavy in the scoping call. Difficult clients eat your time, your energy, and often your reviews. Decline early.

**No to low rates.** Even if you have capacity.

Once you have 5+ reviews, accepting low rates trains the algorithm to keep showing you low-rate jobs. Hold the floor.

**No to scope creep.** Even from good clients.

Polite hold. Refer to the change-request clause ([7.2 — SOW](07-02-sow.md)). Either bill or decline.

### A framework for deciding

For any new opportunity, ask 3 questions:

1. **Does this job sit in my top 3 service categories?** If no → no.
2. **Will this client be a 5-star experience to work with?** If no → no.
3. **Is this rate at or above my current floor?** If no → no.

3 yes-es → take it. 2/3 → borderline; decide based on capacity. 1/3 → no.

Used on every new lead, this framework is the single fastest way to stop trading hours for bad-fit projects.

### Signals you're ready to make the shift (concrete checklist)

Don't decide based on vibes. Check the boxes:

- [ ] **15+ completed contracts on Upwork**, mostly 5-star reviews.
- [ ] **Job Success Score above 90.**
- [ ] **Inbound DMs** at least once per week from clients who found your profile (vs. you applying to theirs).
- [ ] **You can describe your niche in one sentence** without hedging or "and also."
- [ ] **You've delivered the same shape of project at least 5 times.** Patterns are emerging.
- [ ] **Booking 2+ weeks out** consistently (more demand than capacity).
- [ ] **You've raised rates at least once** since you started, and the higher rate is sticking.
- [ ] **At least one repeat client** has come back for a second project.
- [ ] **You're profitable** — gross revenue minus tooling/taxes covers your fixed expenses.

If 7+ of those are checked: this module is your next 90 days. If under 7: finish Modules 5-7 and revisit. Most beginners overestimate how ready they are.

If you check 5-6: you're close, but the operator move is premature. Spend the next month consolidating (more reviews, repeat clients) before adding the complexity of productization and saying no.

### The first "no" feels terrifying

You'll have a moment, around month 4-6, where a $400 job comes in. Off-niche. Client seems iffy. You have capacity. Old you says "take it." New operator you says "no, this isn't a fit."

Saying no feels like leaving money on the table.

It isn't. Saying no makes room for the better-fit, better-paying yes that comes the next week. The freelancers who never learn to say no get stuck in the $3k-$5k/month ceiling forever.

### How to say no, politely

To a job lead:

> "Thanks for thinking of me. This one's outside my niche — I focus specifically on [your niche]. If you ever have something in that lane, I'd love to take a look. For this project, you might try [generic suggestion like 'Upwork's catalog' or a friend's name if you have one]."

To a current client asking for off-niche follow-on work:

> "Glad you liked the work. This new ask is a bit outside what I usually do well. Want to know if I can find someone good — happy to make an intro — or were you set on me specifically?"

Polite. Specific. Door open.

### When to break your own rules

You can take an "off-niche" job once in a while if:

- It pays exceptionally well (2-3x your normal rate).
- It will produce a portfolio piece in a new direction you're considering.
- The client is exceptional and likely to bring you back for in-niche work.

Don't break rules often. Once a quarter, maybe.

### The capacity question

Most operators feel comfortable at 60-80% capacity (i.e., 30-32 hours/week of paid work + 8-10 hours of business development + slack). Anything over 85% capacity for more than 2 weeks risks burnout and quality drops.

When you're at 85%+ utilization, the operator move is **raise prices**, not work more.

## The build step

Three things:

1. **Write your top 3 service categories.** Each one: what it is, what it costs, what it includes. These are your only services from here on.

2. **Update your Upwork profile** to reflect those 3 categories. Trim out anything else.

3. **Audit your current pipeline.** Anything in there that doesn't match the 3? Decline politely or finish and close. Don't add more.

This audit alone changes your trajectory more than any pricing trick.

## Common traps

- **"I'll niche down once I have 'enough' clients."** The niching is what gets you to "enough." Reverse causation.
- **"What if I say no and no other work comes?"** It will. You've built the scout, you've built the portfolio. Inbound + Upwork pipeline keep coming. Trust the system.
- **"Off-niche work pays my bills."** Right now. In 6 months, on-niche work at higher rates will pay them faster.
- **"This feels arrogant."** Pricing yourself and choosing your clients isn't arrogant. It's professional.

## Check yourself

1. What are the 3 mindset shifts from freelancer to operator?
2. What's the 3-question framework for deciding to take a job?
3. When can you break your own off-niche rule?

## Next lesson

→ [8.2 — Productizing your top 3 services](08-02-productizing.md)
`,fn=`# 8.2 — Productizing your top 3 services (fixed scope, fixed price, fast delivery)

## Why this matters

A productized service is the same engagement, every time. Same scope, same price, same delivery time, same process. Once you have one, clients buy without negotiating, you deliver in your sleep, and margins are at their highest. This is the single most powerful move an Upwork operator makes.

## What you'll learn

- What productization actually means.
- The 5-element template for a productized service.
- How to build one from your top-3 categories (Lesson 8.1).
- Where to list it (Upwork Catalog, your site, both).
- When to *de*productize (yes, sometimes).

## The lesson

### What productization is

A custom service: every engagement is bespoke. Quote, scope, build, deliver — fresh each time.

A productized service: a fixed package. The client clicks "buy." You execute the same playbook. Done.

Example:

- **Custom:** "I build landing pages." (Variable scope, variable price, variable timeline.)
- **Productized:** "The 5-day landing page sprint: 4 sections + contact form + mobile-perfect + deployed to your domain. $700. Ships day 5 from kickoff. One revision included."

The productized version is easier to sell, easier to deliver, easier to repeat.

### The 5-element template

Every productized service needs the same five ingredients. Get these right and you stop negotiating, stop guessing, stop doing custom quotes for every inquiry.

1. **Name.** Memorable. Describes the value. "5-Day Landing Sprint" beats "Landing Page Service."
2. **Scope.** Specific list of what's included. And — crucially — what's NOT included.
3. **Price.** Fixed. One number. No "starting at" weasel.
4. **Timeline.** Concrete. "5 days from kickoff." Not "1-2 weeks."
5. **Process.** Your repeatable playbook: discovery → build → review → deliver.

Write all 5 on one page. That's your service.

### Example: 3 productized services for a Claude-powered freelancer

**Service 1: 5-Day Landing Sprint — $700**

> Scope: 4-section landing page (hero, benefits, social proof, CTA + form). Mobile-perfect. Deployed to your domain. One revision round.
> Out of scope: copywriting (we use what you provide), branding, animations, multi-page sites.
> Timeline: Day 1 = kickoff, Day 4 = first preview, Day 5 = delivery.
> Process: 30-min kickoff call → I build → preview at Day 4 → revisions → delivery Day 5.

**Service 2: Zapier Killer Setup — $400**

> Scope: replace one Zapier workflow with a custom script. Hosted on your Vercel account (or mine + $20/mo).
> Out of scope: multi-step branching workflows, OAuth-heavy services, ongoing maintenance (separate retainer).
> Timeline: 3 days from kickoff.
> Process: kickoff (you describe the workflow) → I build → I deploy → handover Loom + Sheet of credentials needed.

**Service 3: Niche AI Chatbot — $1500**

> Scope: RAG chatbot trained on one knowledge source (up to 100 pages). Widget embed on your site. Source-cited answers.
> Out of scope: multi-language, OAuth-gated content, custom UI work beyond standard widget styling.
> Timeline: 7 days.
> Process: kickoff → indexing → testing → widget styling → deployment → 30-day bug-fix included.

Three services. Total revenue if you sell 1/month of each: $2,600. Two of each: $5,200. The point is the linear scaling: every new sale is the same scoped delivery you've already optimized.

Now you need to put them somewhere clients can find them.

### Where to list

**1. Upwork Project Catalog.** Upwork's section for fixed-price productized services. Clients browse and buy without negotiating — no proposal dance, no "can you adjust the scope," just click and pay. List each service as its own catalog item.

**2. Your portfolio site.** A "Services" page with the 5-element template for each. Include a contact form for inbound inquiries that don't come through Upwork. Half your clients will land here before they ever see your Upwork profile.

**3. Your social profile.** LinkedIn bio mentions the 3 services. So does the pinned tweet (if you tweet). Don't hide the work you do.

The productized service exists everywhere your audience might encounter you.

### How to price the productized version

Start with your cost, then add a premium for the fact that the client doesn't have to negotiate, scope-creep, or wonder when it'll ship.

Formula: **Per-engagement effort × hourly rate × 1.2.**

The 1.2 is your "predictability premium" — clients pay slightly more for the fixed-everything experience. They're buying certainty as much as they're buying the deliverable.

Example: a custom landing page costs you 4-6 hours at $100/hr effective = $400-$600. Productized version: $700-$900. Same work, more revenue, less negotiation.

### The "free tier" trap

Don't offer a free intro service to "get the relationship started." 95% of free-intro clients aren't going to convert; you've just given away your time.

Exception: a 15-minute "fit call" before booking, where the *client* qualifies in. That's not free work — it's qualification.

### The "discount for repeat clients" question

Some operators discount repeat clients. Some don't. Both are valid. Arguments for: builds loyalty, lowers churn. Arguments against: rewards them for what they were going to do anyway, eats margin.

Personal recommendation: **don't discount on price, do throw in a freebie.** "Same $700, but I'll also throw in [small add-on]." Same effect, no price erosion, and the client still feels special.

### When to de-productize

A productized service stops working when:

- The market shifts (the service is no longer in demand).
- Your skills evolve and the service feels beneath you.
- The 1.2 premium isn't holding (everyone else productized the same thing).
- You hate doing it.

At that point: kill it. Pivot. The whole point of productizing is leverage — when it stops giving leverage, it's anti-pattern.

### A note on bundles

Once you have 3 productized services, you can offer bundle pricing:

> "Landing + Chatbot + Integration package: $2200 (save $400 vs. ala carte)."

Bundles convert well at the high end — useful for clients launching a full product who want the whole stack at once.

## The build step

For each of your top 3 service categories (Lesson 8.1):

1. Fill in the 5-element template. Be specific. No weasel words.
2. Pick a price. One number. Use the formula above.
3. List on Upwork Project Catalog. Or, if not approved yet, list on your portfolio site.
4. Update your Upwork profile overview to mention "I also offer these as fixed packages: [list]."

This is a 2-3 hour exercise that compounds for months.

## Common traps

- **"I'll productize later, after I have more reviews."** Now is fine. Productizing makes selling easier, which gets you reviews faster. Don't wait.
- **"My scope keeps changing."** That's why you write down what's OUT of scope. Anything not in scope = not in this engagement. Say it out loud on the kickoff call.
- **"Clients want to negotiate the fixed price."** Hold. The fixed price is the value of the service. If they want less, they want a different service. Don't dilute.
- **"What if I forget to include something important in the scope?"** First few engagements you'll learn. Update the package over time. Iteration is expected.

## Check yourself

1. What's the 5-element template for a productized service?
2. Why don't you offer free intro services?
3. What's the "predictability premium" and roughly how big is it?

## Next lesson

→ [8.3 — Retainers and repeat clients: the boring money](08-03-retainers.md)
`,gn=`# 8.3 — Retainers and repeat clients: the boring money

## Why this matters

Project work is exciting but volatile. Some months you have 4 projects, some months you have 1. Retainers smooth that out: a fixed monthly fee for ongoing access to you. Boring revenue. Predictable. The thing that lets you sleep at night and turn down bad-fit projects. Most freelancers ignore retainers because they're not as "fun" as new builds. That's exactly why you should pursue them.

## What you'll learn

- What a retainer actually is (and isn't).
- Three retainer structures that work for Claude-powered freelancers.
- How to convert a one-off client into a retainer.
- The right price for a retainer.
- How to manage retainer scope creep.

## The lesson

### What a retainer is

A retainer is a recurring monthly fee a client pays you for ongoing work. The work varies, but the rhythm and the relationship are stable.

It's NOT a magic "they pay, you do nothing" arrangement. They're paying for **access + execution** within a defined scope.

It's also NOT a salary. You're still a contractor. You still have multiple clients (usually).

### Three retainer structures

**Structure 1 — Maintenance & support.**

The client has something you built (an automation, a chatbot, a scraper). They pay you a small monthly fee to keep it running, fix anything that breaks, and make small tweaks.

- Typical price: $50-$200/month per system.
- Your effort: 0-2 hours/month on average.
- Best for: Clients with multiple of your builds in production.

Example pitch: "I'll keep the scraper running, fix anything that breaks within 24 hours, and include up to 30 minutes/month of tweaks. $100/month."

**Structure 2 — Block of hours.**

Client buys X hours per month for whatever they need. Use it or lose it.

- Typical: 5-20 hours/month.
- Price: hour count × your effective rate (often discounted 10-20% for the predictability).
- Best for: Clients with ongoing varied needs (mid-sized businesses with internal AI tooling).

Example pitch: "10 hours/month at $90/hour = $900/month. We can use it for anything in my wheelhouse — small fixes, new features, advisory."

**Structure 3 — "Fractional" engagement.**

You're the client's part-time technical person. Strategic + tactical.

- Typical: $1500-$5000/month.
- Effort: 5-15 hours/week, mix of work and advisory.
- Best for: Startup founders or SMB owners who can't afford a full hire but need ongoing technical leadership.

This is the highest-leverage retainer if you can land one. They're rare and require trust. Often only happen after 6+ months of project work together.

### How to convert a one-off client into a retainer

After delivering 1-3 successful projects with a client, propose:

> "Hey — you've had me build [X, Y]. There's usually upkeep on these and small things that come up. Would a small monthly retainer make sense? $[N] gets you [scope]. Predictable, easier than firing up a new contract each time."

Time it 30-60 days after the last successful delivery. Client has felt the value. The proposal feels obvious.

In practice, expect roughly 1 in 3 satisfied clients to say yes to a small retainer. Even at that rate, after 10 satisfied clients you have 3 retainers running silently in the background.

### Pricing a retainer

For maintenance retainers:

\`\`\`
Time you actually spend per month × your effective rate × 1.3 retainer markup
\`\`\`

The 1.3 markup accounts for the always-available aspect — you're committing capacity even if you don't use it.

For block-of-hours retainers:

\`\`\`
Hours × hourly rate × 0.85 volume discount
\`\`\`

For fractional engagements: negotiate. Anchor at $3000-$5000/month for 5-10 hours/week of access. Adjust to the relationship.

### Managing scope creep

Retainers attract scope creep because the client feels "they're paying you anyway, so they can ask for anything."

Defenses:

1. **Define the scope in writing.** Every retainer has its own mini-SOW.
2. **Track hours.** Even if you're not billing hourly, log time. When the client asks for more, you have data: "We've used 4.5 of the 5 hours this month."
3. **Hard cap.** "Anything over [scope] is billed at [rate]/hour outside the retainer."
4. **Quarterly check-ins.** Review what's actually been used and adjust the retainer if needed.

If a client consistently exceeds the retainer scope without agreeing to upgrade: terminate the retainer politely.

### When to terminate a retainer

- Client is using <30% of capacity for 2+ months and refuses to scale down. You're holding capacity for no reason; offer either to scale up usage or scale down price.
- Client is using >130% and refusing to pay more. Same conversation, harder.
- The relationship has soured for any reason. Don't grit your teeth through it.
- You're scaling and want to focus on bigger work.

Always give 30 days notice. Hand off cleanly.

### Building toward retainers

You can't start with retainers. You build to them. Roughly:

- **Months 1-3:** project work only. Build reviews, build trust.
- **Months 3-6:** offer maintenance retainers on completed projects. Start filling the recurring slot.
- **Months 6+:** propose block-of-hours retainers to your best clients. Refer the worst-fit project work out.
- **Year 2+:** fractional engagements possible with the right relationships.

The progression is gradual. Don't rush.

### Tracking retainer revenue separately

Once you have 2-3 retainers, separate them in your tracking:

- Project revenue (one-off, variable).
- Retainer revenue (recurring, predictable).

The retainer line is your floor. The project line is upside. Most operators feel financially safe when retainer revenue covers their fixed expenses (rent, subscriptions, tooling, food). At that point, project revenue is purely growth.

## The build step

For any closed contract you have (real or hypothetical), draft a retainer proposal. Use the maintenance structure (it's easiest to land).

5 elements:

- Name: e.g., "Care Package for [project name]."
- Scope: what's covered.
- Out of scope: what isn't.
- Price: monthly fee.
- Process: how requests work (Upwork message? Slack? Email? Response time?).

Save as a template. When the next client closes a successful project, send this within 60 days.

## Common traps

- **"My clients won't pay for maintenance."** Some won't. Some will. Ask. The 30% who say yes are gold.
- **"I'll feel obligated to over-deliver."** Build in a hard scope ceiling. Track time. The retainer is a service, not bondage.
- **"$50/month is too small to bother with."** 5 of them = $250/month for ~5 hours of work. That's $50/hour effective with zero acquisition cost. Worth it.
- **"What if I have a slow month and they're paying for nothing?"** That's why they're paying — predictability. Not your problem.

## Check yourself

1. What's the difference between a maintenance retainer and a block-of-hours retainer?
2. How do you convert a one-off client into a retainer?
3. What's the test for whether your retainer revenue is "safe enough"?

## Next lesson

→ [8.4 — When and how to raise your rates](08-04-raising-rates.md)
`,wn=`# 8.4 — When and how to raise your rates

## Why this matters

Rates that don't keep moving up stagnate. Every quarter, your skills improved, your portfolio grew, your reviews multiplied. If your rate is the same as 6 months ago, you've effectively given yourself a pay cut (your competitors aren't standing still). This lesson is the discipline of raising rates without losing your client base.

## What you'll learn

- The 4 signals you're underpriced.
- The 3 ways to raise rates with minimal client churn.
- How to talk about a rate increase.
- The "compound rate" mental model.
- When NOT to raise rates.

## The lesson

### The 4 signals you're underpriced

**You're saying yes to every job.** If you're never turning anything down, your rate is too low for your demand. Saying yes to everything means you're cheap enough that everyone can afford you — not the flex you think it is.

**You're booked out 2+ weeks.** Demand outstripping supply = price too low. If people are willing to wait that long, they'll pay more to skip the queue.

**Clients accept your quote without negotiating.** A 90%+ accept rate means you're leaving money on the table. Healthy range: 60-75%. Some pushback is the market telling you you're priced right.

**You're earning less per hour-of-effort than 6 months ago.** Your effort got more valuable (better prompts, better templates, better taste). Price should follow.

If 2+ of these are true, raise rates this week.

### The 3 ways to raise

**Option A — Raise quotes on new jobs.** Easiest path. Existing clients unaffected. You just quote higher on the next batch of applications. 10-20% jumps every 90 days are reasonable. Test it on 5-10 quotes; if your accept rate stays above 50%, you've found the new floor. If it drops below 30%, you went too high — pull back 10% and try again.

**Option B — Notify existing clients in advance.** For retainer clients, send this 30 days out:

> "Quick heads up — starting [date 30 days out], the retainer rate is increasing from $X to $Y. This reflects my updated rates. Everything else stays the same. Let me know if questions."

You'll lose some, keep most. Net income usually goes up, not down.

**Option C — Stop accepting work below the new floor.** This one pairs with Option A. Doesn't churn anyone; just shapes future business. The new floor becomes real only when you actually decline work below it.

In practice, you'll use all three. Option A for new jobs, Option B for retainers when they're due for a bump, Option C as the discipline that makes the first two stick.

### How to talk about a rate increase

Don't apologize. Don't explain in detail. Don't ask permission.

The above message is fine. So is:

> "Heads up: rates going up [%] starting [date]. Your existing contract stays where it is. New work or renewals at the new rate."

If they push back: "I get it. The new rate reflects what I'm worth at this point — happy to keep working at it. If it's not a fit on your side, no hard feelings."

That's it. Don't justify yourself.

### The "compound rate" mental model

Here's why small, regular raises matter more than one big jump. Every 90 days you raise rates, even by 5%, compounds:

Year 0: $50/hr. Year 1 (after 4 raises of 5%): $61/hr. Year 2: $74/hr. Year 3: $90/hr. Year 5: $134/hr.

This is *just* keeping pace with your skill growth and inflation. It looks like a lot at year 5 but the per-quarter steps are tiny — each one feels like barely moving the needle. That's the point. Small raises don't spook clients the way a sudden 50% jump does.

Compare to the freelancer who sets $50/hr in year 0 and never raises: by year 5, they're earning roughly 50% less in real terms. Inflation alone is 15-20% over that period; the rest is opportunity cost from skills that got better while the rate stayed flat.

### Setting the new floor

When you raise your rate, your minimum project size needs to move with it. Old floor: $250 minimum project. New floor (after a 20% bump): $300 minimum project.

Anything below the new floor gets declined — no exceptions, no "just this once" for a friendly client. Sticking to the floor is what makes the bump real. If you keep taking $200 projects because they're "easy money," you haven't actually raised your rates. You've just added a higher number to your profile while still working at the old price.

### When NOT to raise rates

**You're below 5 reviews.** You don't have leverage yet. Get the reviews first, then raise.

**You just lost a client and your pipeline is thin.** Stabilize first. Raising rates when you're desperate for work is a bad bet — you'll either cave on the new rate or starve waiting for someone to accept it.

**You're consistently delivering late or with bugs.** Fix quality before raising price. A rate increase on shaky delivery is how you lose the clients who were tolerating the issues.

**You're in a niche where prices are collapsing.** Translation and simple copywriting saw 40-60% price drops between 2022 and 2025 as AI commoditized the work. If the whole market is moving down, you can't fight it solo — either productize around it or shift niches.

### Talking with a client who can't afford the new rate

If a long-term client genuinely can't afford the new rate but you want to keep them, you have three options:

**Grandfather the old rate for a defined period** (3-6 months). "I can keep you at $X through [date], then we move to $Y." Clear end date, no ambiguity.

**Reduce their scope** to fit the budget. "At the new rate, your current budget gets you [smaller deliverable]. If you want to keep the full scope, we'd need to adjust the budget to match."

**Offer a smaller package** at their old budget. Monthly retainer becomes bi-weekly check-ins. Five-page build becomes a three-page template.

Don't quietly stay at the old rate forever with no conversation. That trains them — and you — that the new rate isn't real.

### The end-of-year rate review

Once a year (December is fine), do a rate review. Takes 20 minutes, prevents a year of accidentally leaving money on the table.

Pull your last 12 months of contracts. Calculate your average rate per hour-of-effort. Calculate where you'd be if 90-day bumps had compounded the way they should have. Compare the two numbers.

If there's a gap — you skipped raises, or your mix shifted toward lower-rate work — set the rate for the next 12 months to close it. This conscious review prevents stagnation by accident.

### The mental block

Most freelancers stay at low rates because raising feels uncomfortable. The discomfort is a feature, not a bug — if it didn't feel risky, everyone would do it. Push through the first 3 raises. By the 4th, it feels normal. By the 8th, you're charging 2-3x what you started at and wondering why you waited so long.

## The build step

This week, not next month:

**Pick your new floor.** 15-20% above current. If that feels scary, good — means you're pricing right.

**Update your Upwork profile rate** to reflect the new floor (or 10% above it, to leave room for negotiation).

**For any new application** this week, quote at the new floor. Don't ease into it with one quote at the old rate "just to see" — that's stalling.

**Track accept rate** for 10 quotes. If it drops under 30%, you went too high — pull back 10%. If it stays over 80%, you're still underpriced — raise another 10% next round.

In 30 days, you'll have a new floor that the market validates. Repeat the whole process in 90 days.

## Common traps

**"I'll raise when I'm 'really busy.'"** "Really busy" never feels real — there's always a reason to wait one more month. Raise on schedule, not by feel.

**"I'm afraid clients will leave."** Some will. Most won't. And the ones who leave over a 15% bump weren't going to stick around long-term anyway. Net income usually goes up, not down.

**"I'll lose visibility on Upwork by raising."** Counter-intuitive but true: higher rates with strong reviews → better placement, not worse. The algorithm rewards total dollars earned per hour, so a $75/hr freelancer with 10 jobs completed outranks a $25/hr freelancer with 30 jobs.

**"My niche has a low ceiling."** Maybe. But test the ceiling before you assume it. If you're genuinely capped after testing, your move isn't raising rates — it's productization ([8.2 — Productizing](08-02-productizing.md)) or a niche shift.

## Check yourself

1. What are the 4 signals you're underpriced?
2. What's a healthy accept rate on your quotes?
3. What's the "compound rate" mental model?

## Next lesson

→ [8.5 — Diversifying off Upwork: your own site, referrals, content](08-05-diversifying.md)
`,bn=`# 8.5 — Diversifying off Upwork: your own site, referrals, content

## Why this matters

Upwork is a great launching pad. It's a dangerous final destination. Single-platform dependence means a policy change, a bad review streak, or an algorithm shift can crater your income overnight. By month 6-12, every operator should be moving 30-50% of their business off Upwork. This lesson is the diversification playbook.

## What you'll learn

- Why diversification is non-negotiable past month 6.
- The 4 channels off Upwork worth building.
- How to ramp them without dropping your Upwork pipeline.
- What "off-Upwork" looks like contractually.
- When to consider going fully off-platform.

## The lesson

### Why Upwork-only is risky

- **Platform risk.** Your account can be suspended for any reason. Reviews can be lost in disputes. Search ranking can change. **Real example: in early May 2026 (about a week before this lesson was written), Upwork had a >24-hour payout outage — freelancers literally could not withdraw their money.** Not catastrophic, but a clean illustration: when your livelihood depends on one platform, you eat their downtime.
- **Fee risk.** The freelancer service fee was 10% as of late 2025; the platform's aggregate take rate (counting both client-side fees and Connects) hit 18.5% in Q2 2025, up from 13.6% in 2020. Platforms tighten fees periodically; you have no say.
- **Algorithmic exposure.** Your visibility depends on the algorithm rewarding the things you do well. If the algorithm changes priorities (which Upwork has done multiple times), your inbound dries up overnight.

These aren't paranoid. They've all happened in the last 5 years. Build for the version of the future where Upwork still works AND the version where it doesn't.

### The 4 off-Upwork channels

**Channel 1 — Your own portfolio site + direct inbound.**

You built this in Lesson 2.8. By month 6, it should be:

- Live on your domain (\`yourname.com\`).
- Listing all your services with prices.
- Featuring 5-10 case studies (with Looms).
- Has a contact form that emails you (and a Slack notification — Lesson 4.3 territory).

How clients find you off-Upwork: your LinkedIn bio links there, your Twitter/X bio links there, your GitHub profile links there, your Upwork profile links there. Anywhere you exist online → portfolio site → contact form.

Quality of inbound: usually higher than Upwork (they've already self-qualified by finding you).

**Channel 2 — Referrals.**

Most under-invested channel. You asked for referrals in Lesson 7.6, but the system needs reinforcement:

- After every 5-star review, you have ~2 weeks of warm referral potential.
- A short "referral page" on your site explains your services and how to introduce someone.
- Periodic "What I'm building lately" updates (newsletter, LinkedIn post) keep your network thinking of you.

Referral leads skip the trust-building phase that cold applications have to grind through — expect them to close far more often, at higher rates, with less back-and-forth.

**Channel 3 — Content.**

A small content footprint compounds enormously. Options, by effort:

- **LinkedIn posts**, 1-2/week. Low cost, decent reach for B2B services.
- **Twitter/X**, 3-5x/week. Best for tech-savvy clients.
- **A blog or newsletter**, 1-2/month. Long-form, slow to build, durable.
- **Demo videos on YouTube**, 1-2/month. Best for "build me a thing" clients who want to see your process.

You don't need all of these. Pick ONE and do it for 6 months before adding another. Compounding requires consistency.

**Channel 4 — Productized services on your own checkout.**

Lesson 8.2 productized your services. Step 2: take payment outside Upwork. The actual stack that works in 2026:

- **Stripe** for payment (2.9% + $0.30 per card transaction; well below Upwork's 10%+).
- **Cal.com** or **Calendly** for the kickoff call booking.
- **PandaDoc** or **DocuSign** for a quick e-signed SOW.
- Your portfolio site (Lesson 2.8) as the landing/sales page.

Client clicks the service → pays via Stripe → books a call → signs the SOW → kickoff. Whole flow runs without Upwork involvement.

This is the highest-margin channel. Save it for once you're confident in your delivery — disputes are harder off-platform (you don't have Upwork's escrow to fall back on). Default to it for repeat clients you trust, not strangers.

### How to ramp without dropping Upwork

Order of operations:

- **Month 3-6:** portfolio site live, contact form working. Just collecting inbounds.
- **Month 6-9:** start a content channel. Post consistently. Link everywhere.
- **Month 9-12:** launch your own checkout for productized services. Drive referrals there first.
- **Month 12+:** track revenue mix. Goal: 30-50% off-Upwork by year end.

Don't accelerate this. Each step compounds. Sprinting kills the compounding.

### What "off-Upwork" looks like contractually

When a client finds you direct (referral or inbound), you have options:

**Option A — Run them through Upwork anyway.** Upwork has "Bring Your Own Client" — you can invite anyone to a contract. You pay Upwork's fee, but get their dispute resolution and payment protection. Good for new clients you don't fully trust.

**Option B — Direct contract.** PandaDoc or DocuSign template. Payment via Stripe. You keep the full fee but lose Upwork's protection. Good for known/trusted clients.

**Option C — Hybrid.** First engagement via Upwork (low risk to client and you). After they're a trusted repeat: shift to direct.

For your first 5-10 off-Upwork clients, default to Option A or C. Get burned once and you'll wish you had Upwork's escrow.

### Why your own checkout pays off

A productized service at $700 on Upwork nets you $630 (after 10% fee).

The same service at $700 on Stripe nets you ~$680 (after Stripe's 2.9% + $0.30).

That's $50 more per sale. At 1 sale/week: $2600/year. At 1 sale/day: $18,000/year. Off the same workload.

Plus: faster payouts, no platform risk, you own the customer relationship.

### Alternative platforms worth knowing (not replacing Upwork — yet)

By month 6-9 you may also want to maintain a presence on 1-2 alternative platforms. As of mid-2026, these are alive and credible:

- **Contra** — commission-free for freelancers (client pays the markup). Strong in design + dev categories. The "no fee on your earnings" pitch is the structural difference.
- **Toptal** — high-end, intensive screening (3-5% acceptance rate). If you get in, the rates are 2-3x Upwork averages but the application process is brutal.
- **Arc.dev** — developer-focused, remote-only, US/EU client base. Cleaner than Upwork for software-only work.
- **Braintrust** — lower fees than Upwork via a token-incentive model. Smaller pool of jobs but better margins.
- **Lemon.io** (EU-leaning), **Communo** (creative/marketing), **Codementor / G2i** (specialized) — round out the list.

**Don't try to be on all of them.** Pick ONE besides Upwork by month 9-12. Same profile, same niche, same proposals. Different platform, different exposure. The compounding cost of running two profiles is low; the diversification benefit is meaningful.

### Reverse referrals (an under-used move)

When you decline an off-niche job, refer it to a fellow freelancer you trust. They may reciprocate when an in-niche job they can't take crosses their desk. You're building a referral network.

Find 3-5 fellow freelancers in adjacent niches. DM them periodically. Send them referrals. Many will return the favor — and the leads from referrals are better than anything else.

### Why not stop Upwork entirely?

Even at the operator stage, keep a presence on Upwork:

- Steady stream of project work (especially during slow months).
- Inbound leads (clients who searched and found your profile).
- Reputation laundering (off-Upwork clients sometimes Google "[name] Upwork" to verify legitimacy).

Don't burn the bridge. Just don't live on it alone.

### Tax and bookkeeping note

Off-platform income changes your tax situation in some jurisdictions. As your direct income grows, talk to an accountant. Module 8.6 has the lightest overview, but get real advice when stakes rise.

## The build step

This week:

1. **Pick one off-Upwork channel** to start with. (Recommended: portfolio site improvements + referral hygiene from Lesson 7.6.)
2. **Make 3 concrete moves** in that channel this week. (Update services page. Send referral asks to 3 past clients. Post once on LinkedIn.)
3. **Track inbounds** by source (Upwork, direct, referral). Spreadsheet column.

In 90 days you'll see the diversification taking shape.

## Common traps

- **"I'll focus on Upwork until I'm 'big enough' to diversify."** Diversifying is what gets you bigger. Reverse causation, again.
- **"Content takes forever to pay off."** True. That's why you start in month 6, not month 12. The lag is real; the compounding is also real.
- **"I'll lose Upwork visibility if I focus elsewhere."** Activity stays the same — you're not abandoning Upwork. Diversification is additive.
- **"Direct clients are too risky."** True early. Less true once you've delivered 20+ projects. Build the muscle gradually.

## Check yourself

1. Why is single-platform dependence risky?
2. What are the 4 off-Upwork channels worth building?
3. What's the difference between Option A (BYOC) and Option B (direct) contracts?

## Sources

Specific platform claims (Contra, Toptal, Arc.dev, etc.), the May 2026 Upwork outage reference, current take-rate numbers, and the off-platform tooling stack (Stripe, Cal.com, PandaDoc) are documented in [\`research/verified-pricing-and-tooling.md\`](../research/verified-pricing-and-tooling.md) with their verification dates. Re-check the load-bearing numbers if you're reading this more than 6 months after May 2026 — platforms move.

## Next lesson

→ [8.6 — Tax, contracts, and not getting screwed (light overview, not legal advice)](08-06-tax-and-contracts.md)
`,kn=`# 8.6 — Tax, contracts, and not getting screwed (light overview, not legal advice)

## Why this matters

The course has gotten you from $0 to a real freelance business. Once income passes a meaningful threshold, the boring back-office stuff starts to matter — and getting it wrong can cost you more than any client ever paid you. This is the lightest, most practical overview to point you in the right direction. **It is not legal or tax advice.** Get a real accountant when stakes rise. This lesson is the "what to even worry about" map.

## What you'll learn

- What jurisdiction you should care about.
- The income thresholds at which tax becomes a real thing.
- What "contractor" status means and the trap it avoids.
- The 3 documents to keep current.
- When to incorporate (and when not to).

## The lesson

### Disclaimer first

I'm not a lawyer or accountant. This is a checklist to help you know what to ask a professional. **Get real advice from a qualified pro in your jurisdiction once you're earning meaningful money** (definitions of "meaningful" vary — see thresholds below). The goal here is to keep you out of trouble, not to make you an expert.

### Jurisdiction matters more than anything

Tax law varies wildly by:

- **Country.** US, UK, EU, GCC, India, Brazil, Australia — all different.
- **State / province / emirate** within a country.
- **Citizenship vs. residency** — they can be different.
- **Income source country** (Upwork is US-based — affects withholding in some cases).

Find the rules for **where you live and work**, not "freelancers in general."

The lesson here is meta: **Google "freelance income tax + [your country/state]"** and read 2-3 official government pages. They're boring but they're free. Then talk to an accountant — they cost money but they're cheaper than fixing mistakes later.

### Income thresholds where it gets real

Rough breakpoints (varies by jurisdiction):

- **Under $5k/year:** usually informal. Track income; maybe declare on a personal return.
- **$5k-$30k/year:** declare as freelance/contractor income. Self-employed tax filing. Possibly quarterly estimated tax payments (US-style).
- **$30k-$100k/year:** seriously talk to an accountant. Track expenses. Consider an LLC / Ltd / equivalent.
- **$100k+/year:** absolutely have an accountant. Optimize tax structure. Consider salaries vs. dividends if incorporated.

Don't wait until you cross a threshold to start tracking. Track from dollar one — future you will be grateful.

### Track 3 things from day one

1. **Income** — every dollar that hits your account. Date, amount, source.
2. **Business expenses** — anything you paid for to run the business (Claude subscription, Vercel, domains, courses, computer, software). Date, amount, vendor, receipt.
3. **Tax set-aside** — a separate savings account where you park 20-30% of every income payment. Don't touch it. This is the account that keeps you from panicking in April.

A simple Google Sheet works for the first year. Anything more elaborate is over-engineered until you have an accountant.

### Contractor status

When you do work for a client, you are a **contractor**, not an employee. This matters because:

- You pay your own taxes (client doesn't withhold).
- You don't have employee benefits (PTO, health insurance, etc.).
- You can deduct legitimate business expenses.
- The client doesn't owe you employment protections.

In some jurisdictions, doing too much work for one client makes you look like a "disguised employee" — and creates legal trouble for both sides. One more reason to spread your client base beyond just income diversification.

### The 3 documents to keep current

1. **A simple contractor agreement** — covers IP ownership, confidentiality, payment terms, termination. Use a template (PandaDoc, DocuSign, or just a Google Doc). For Upwork jobs, their platform handles the basics.

2. **An invoice template** — for off-Upwork work. Includes: your name + address, client's name + address, invoice number, line items, total, payment terms, payment instructions.

3. **A receipts folder** — every business expense receipt, organized by year. Cloud storage is fine. Don't lose them; you may need them for deductions.

### Should you incorporate?

Depends on jurisdiction. General guidance:

- **Below $30k/year:** probably not worth the overhead.
- **$30k-$100k/year:** maybe, for liability protection or tax efficiency. Talk to an accountant.
- **$100k+/year:** usually yes, for tax structure (e.g., LLC + S-corp in US, Ltd + dividends in UK, etc.).

Incorporation has costs (filing fees, ongoing compliance) and benefits (liability shield, tax planning). For a Claude freelancer with no employees and software-only output, the liability case is thin — most of the benefit is tax. Don't incorporate just because it sounds professional. Earn first, optimize later.

### What clients can demand from you

For most freelance work, the client needs:

- **An invoice.** You give them this.
- **Maybe a W-9** (US) or equivalent tax form, for tax reporting on their side.
- **Sometimes a contract.** Most use their own template.

You don't owe them:

- Your personal address (use a business one or PO box if you prefer).
- Your social security number unnecessarily.
- Anything outside the agreed scope.

### The "getting paid late" problem

It happens. Even on Upwork, occasionally. Off-Upwork, more often.

Defenses:

1. **Get paid up front (or 50% up front).** Especially for first-time direct clients. Cash in hand changes the power dynamic.
2. **Net-15 or net-30 terms** on invoices, not "whenever you get to it."
3. **Late fees** in your contract. 1.5%/month is a common benchmark (check what's legal in your jurisdiction).
4. **No new work until current invoice is paid.** This is the line that stops the bleeding.

If a client truly ghosts on payment: small claims court is an option for amounts under a few thousand dollars (varies by jurisdiction). Otherwise, write it off and update your filter — that client is dead to you.

### IP ownership

Default assumption: the client owns the work you deliver. They paid for it.

You retain the right to:

- Show it in your portfolio (mention this in your contract if the client is sensitive).
- Reuse general patterns (you don't have to forget how you built it).
- Reuse code under permissive licenses (e.g., your own template repos).

You don't retain the right to:

- Sell their data.
- Resell the exact codebase to a competitor.
- Use their brand in marketing without permission.

Most of this is common sense, but it's worth getting explicit in your contract — especially the portfolio-use clause, which some clients balk at.

### Bank account separation

Once you're earning $1000+/month freelance, open a separate bank account just for the business. Even if you're not incorporated. Reasons:

- Cleaner bookkeeping.
- Easier to track income/expenses.
- If you incorporate later, you can fold it into the new structure.
- Your accountant will thank you. Mixing personal and business transactions is the #1 bookkeeping nightmare they see.

Costs nothing in most banks. 30 minutes to set up.

### A note for non-US readers

If you're outside the US and working primarily with US clients via Upwork:

- Upwork handles tax forms in many cases.
- For direct work, ask your accountant about the tax treaty between your country and the US.
- Currency conversion costs can be significant — use Wise or Payoneer for better rates than your bank.

### When you actually need a lawyer

For most freelance work, you don't. But you do if:

- A contract dispute could cost you more than $5k.
- A client claims you violated something (IP, NDA, exclusivity).
- You're considering equity in lieu of cash.
- You're hiring subcontractors.

Spending $500 on a lawyer when stakes are real is the cheapest insurance you'll ever buy. Spending $0 because "it'll probably be fine" is how small problems become expensive ones.

## The build step

This week:

1. **Open a tracking spreadsheet** with three tabs: Income, Expenses, Tax Set-Aside.
2. **Set up an auto-transfer of 20-30%** of every income payment to a separate savings account (the same range the lesson body recommends). Start at 25% if you don't know your bracket yet; adjust once you do.
3. **Bookmark 2 government pages** about freelance tax in your jurisdiction. Read them this month.
4. **Set a calendar reminder for 6 months out**: "Hit $X/year? Find an accountant."

That's it. You're not optimizing yet. You're just not setting yourself up for a year-end disaster.

## Common traps

- **"I'll figure out taxes at year-end."** You'll panic and overpay (or worse, underpay and owe penalties). Track from day one.
- **"My client said cash is fine, no invoice."** Insist on the paper trail. Cash is harder to track and creates audit risk for both of you.
- **"I'll just file as personal income, it's small."** Fine, but make sure your jurisdiction agrees. Some countries require declaring even small freelance income separately.
- **"I incorporated immediately because it sounded professional."** Premature. You just bought overhead before you have revenue to justify it. Earn first, optimize later.

## Check yourself

1. What are the 3 things to track from day one?
2. Roughly what percentage of income should you set aside for taxes?
3. When is it worth incorporating?

## Next lesson

→ Module 9 begins: [9.1 — How to stay current without doomscrolling AI Twitter](09-01-staying-current.md)
`,vn=`# 9.1 — How to stay current without doomscrolling AI Twitter

## Why this matters

One Friday in 2025, a Claude update cut a smart freelancer's proposal-drafting time in half overnight — and the freelancers who missed the release spent the next month rebuilding workflows they didn't realize were obsolete. The AI tooling landscape moves like that. If you ignore it, your edge dulls. If you obsess over it, you spend all day reading and nothing shipping. There's a middle path. This lesson is it.

## What you'll learn

How to stay sharp without burning hours: the 20-minute weekly routine, the 5 sources worth tracking, a framework for evaluating new tools without trying every one, the rule-of-three for adoption, and what to deliberately ignore so you can ship instead of read.

## The lesson

### The 20-minute weekly routine

Once a week (Friday afternoon is good — Monday is busy):

- **5 min:** scan the Anthropic changelog (\`https://docs.claude.com/en/release-notes/\`) for new model versions, features, and API changes.
- **5 min:** scan claudemaxxing.org and any community Discord/Slack you've joined for what people are building.
- **5 min:** read one substantive post from your AI newsletter of choice.
- **5 min:** decide if any of it warrants action this week. Write it down. Otherwise: closed.

That's it. 20 minutes. Don't go over. The discipline is in the cap, not the depth.

### The 5 sources worth tracking

**1. Anthropic's official docs and changelog.** Authoritative. Read whenever a new model drops.

**2. Claudemaxxing.org + their community channels.** Community innovations, skill releases, MCPs, patterns. The bleeding edge for Claude users.

**3. One curated AI newsletter.** Pick ONE. Examples: The Rundown AI, Bensbites, Latent Space. Subscribe, read weekly. Cancel after 2 months if it's not useful; try another.

**4. A small Discord or Twitter circle.** 10-30 people whose Claude work you respect. Mute the broader noise; focus on the signal.

**5. Your own client work.** Pay attention to recurring patterns in what clients ask for. New requests are leading indicators of market shifts.

### The 5 sources to deliberately ignore

- **AI Twitter/X feed at large.** Hype, noise, doom in equal measure. Mute liberally. You're not missing the important stuff — it surfaces anyway.
- **"This is the future of work" thinkpieces.** Almost always wrong on specifics. Readable, but not actionable.
- **Cryptobro-style AI accounts.** Sales pitches dressed as insights. If you see "10x your productivity" in the bio, skip.
- **YouTube "AI news" channels.** Slow, padded, designed for view-time. The 12-minute video has 90 seconds of substance.
- **Reddit r/singularity etc.** Vibes-driven, not actionable. Fun for entertainment, terrible for staying current.

If you find yourself doomscrolling: that's the signal you're in the wrong info diet. Cut it.

### Evaluating new tools

Every week a new tool or model claims to be the next big thing. Most aren't. Here's the framework that keeps you from chasing shiny things:

1. **Did 3+ people I respect try it and report positively?** If yes, worth a look. If no, skip this week, revisit if it sticks around.

2. **Does it solve a problem I have right now?** If no, defer. New tools without a present problem are just clutter.

3. **What's the switching cost?** Sometimes the value is real but the switch costs more than the gain. Stay until the math flips.

4. **Can I try it in 30 minutes?** If yes, try. If no, skip — the cost is too high for an unproven win.

### The rule of three

Adopt a new tool only after seeing it succeed in **3 contexts**:

- Someone you trust recommended it.
- You tried it once and it helped.
- A second use case proved it wasn't a fluke.

Until then, take notes and move on. This filter alone will save you 10+ hours a month of tool-chasing.

### Model migration moments

When a new Claude model ships (every 3-6 months):

1. Read the release notes.
2. Test it on 3-5 of your common prompts. Does output quality improve? Speed? Cost?
3. If clear win: switch.
4. If marginal: stay on the previous model until the next bigger jump.

Don't switch on day one without testing. New models occasionally have regressions on specific tasks.

### Skills and MCPs drift

Your installed skills and MCPs may go stale. New best practices emerge. APIs change. Lesson 9.2 covers the monthly tune-up where you prune and update.

### When the field changes more than expected

Every 18-24 months, something happens that genuinely shifts the field — a new model class, a new paradigm, a new platform. Examples from 2023-2026: Claude Code, Cursor, MCP, agents, Cache Components in Next.js.

When this happens:

- Don't ignore it.
- Don't panic-pivot either.
- Reserve a weekend to experiment seriously.
- Decide: incorporate, ignore, or wait.

Most paradigm shifts take a year to mature. You can usually wait 3-6 months without losing ground.

### The "I missed something big" panic

Will happen. Some month, a tool comes out you didn't see for 3 weeks and now everyone's talking about it. You'll feel behind.

Here's the truth:

- 3 weeks is nothing. You catch up in 2 hours of focused study.
- Most "big things" have a 6-12 month window before they're mainstream.
- Other people are also panicking; you're not behind.

Most of your competitive edge comes from depth in what you already do, not breadth across what's new.

## The build step

1. **Subscribe to one newsletter.** Just one. Pick from the list above or find your own. Cancel it in 2 months if it's not useful.
2. **Bookmark the Anthropic changelog.** You'll check it weekly.
3. **Block 20 minutes on Friday afternoons** in your calendar. Label it "Weekly current-keeping" so you remember what it's for when it pops up.
4. **Unfollow / mute 5 AI accounts** that produce more noise than signal. Do it now. You won't miss them.

Run this routine for 3 months. Adjust sources if any aren't earning their slot. Most people find the rhythm clicks after 4-6 weeks.

## Common traps

- **"I'm afraid I'll fall behind."** You won't, with 20 min/week. You'll fall behind if you read 4 hours a day and never ship.
- **"This newsletter is so good I have to read every post."** No. Skim. Bookmark for later if needed.
- **"My competition is reading everything."** They're not. They're posting, not learning.
- **"What if a new model breaks my workflow overnight?"** It won't break — it might shift. You have time to adapt.

## Check yourself

1. What's the 20-minute weekly routine?
2. What's the rule of three for adopting a new tool?
3. Why ignore most AI Twitter content?

## Next lesson

→ [9.2 — The monthly tune-up](09-02-monthly-tuneup.md)
`,Tn=`# 9.2 — The monthly tune-up: refreshing your skills, MCPs, and profile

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

\`\`\`
ls ~/.claude/skills/
\`\`\`

For each one, three questions:

- **When did I last use it?** (\`stat\` or just open and check.) If 30+ days: it's a candidate for deletion.
- **Did it actually help when I used it?** If meh: rewrite or delete.
- **Has my workflow changed?** Maybe the skill assumes an old habit you've dropped.

Don't be sentimental. Skills you don't use are clutter that crowds the autocomplete menu and slows down the right skill from surfacing. Delete liberally.

Keep around 5-10 well-honed skills max. Quality beats quantity.

### Item 3 — Auditing MCPs

\`\`\`
/mcp
\`\`\`

(In Claude Code, this lists installed MCPs.)

Same questions as skills: still used? Earning its keep?

Common cruft: MCPs you installed to try once and forgot about. Especially anything with auth tokens — those are security debt sitting in your config. Remove what you don't use.

### Item 4 — CLAUDE.md updates

Open your global CLAUDE.md (\`~/.claude/CLAUDE.md\`). Three checks:

- Is the "About me" still accurate? Changed niches? New tools you now use by default?
- Are the defaults still defaults? Maybe you've shifted from Python to Node, or vice versa.
- Anything new you've been re-explaining in chat that should live here instead?

For active project CLAUDE.md files: same questions, narrower scope. Takes 5 minutes. Prevents a month of repeating yourself.

### Item 5 — Scout rubric refresh

Open your scout's \`skills/scout-score.md\` (whatever path you chose in Module 6 — e.g. \`~/claude-projects/scout/skills/scout-score.md\`). Look at the last 30 days of digests:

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
`,Cn=`# 9.3 — When to switch from freelance to building your own product

## Why this matters

This is the final lesson of the course. By now you have a functioning Upwork business that pays you well. Some of you will stay there happily forever — that's a great outcome. But many of you will start to feel the ceiling of services and wonder if you should build a product. This lesson is the honest map for that decision.

## What you'll learn

- The fundamental difference between services and products.
- The 4 signals you're ready to think about a product.
- 3 patterns for going from freelance to product without burning the bridge.
- The realistic timelines and risks.
- Why most freelancers should NOT build a product (and that's fine).

## The lesson

### Services vs. products

**Services** scale with your time. Linear. You earn $X/hour of effort.

**Products** scale with the market. Non-linear. You build once; it earns while you sleep (or doesn't, depending).

Both are valid. The grass on the product side looks greener; it isn't always.

A senior services business earns $200k-$500k/year solo. A successful product earns $0 for 18 months and then either fails (most) or hits $10k-$100k/month MRR (rare). The expected value is debatable. The variance is much higher on the product side.

### The 4 signals you're ready to think about a product

**Signal 1 — You're saying "this would be a great product" weekly.**

If you've delivered the same productized service 30 times and you're now thinking "if I built this as a SaaS, customers could just pay $X/month..." — that's signal. The problem has been validated by your services revenue.

**Signal 2 — You have 6+ months of expenses saved.**

Building a product takes time. Income drops or zeroes for many months. If you'd be in real financial trouble within 90 days of pausing services, you're not ready.

**Signal 3 — You can afford to drop services to 50% time without panic.**

Most freelancers who succeed at the transition do it gradually. They drop to 50% services + 50% product time. This requires either savings or the discipline to keep retainer income alive while doing less project work.

**Signal 4 — You have a genuine market insight, not just "Claude is cool."**

The insight: "I keep delivering [exact same thing] to [exact same type of client] and there should be a way for them to self-serve." Specific. Validated by your services work. Not abstract.

If 2+ signals are absent: stay in services for now. There's no rush.

### 3 patterns for the transition

**Pattern A — Productize harder.**

Before building a SaaS, see if you can productize further. Higher prices, faster delivery, more automation under the hood. Sometimes "what I thought was a product" is actually a $5000-fixed productized service. Same revenue, no transition pain.

**Pattern B — The "side product" model.**

Build the product in evenings and weekends while keeping services as the day job. Slow but safe.

- Year 1: services 100%, product side hustle (~5 hours/week).
- Year 2: services 70%, product 30% if traction.
- Year 3: services 30-50%, product 50-70% if revenue.
- Year 4: pure product if it's working, or fold the product if it isn't.

Most successful product transitions look like this.

**Pattern C — The "burn the boats" model.**

Drop services entirely. Live off savings. Build the product full-time.

- Requires 12+ months of runway.
- Higher variance: faster success if it works; total ruin if it doesn't.
- Best when you have strong conviction + a co-founder + the financial cushion.

Not recommended unless the other patterns clearly don't fit.

### What product to build?

For a Claude-powered freelancer, the natural products are:

- **A SaaS that productizes your service.** You charge $500 per landing page; the SaaS charges $30/month and customers serve themselves. You build the engine.
- **A tool you wished you had.** Often the scout agent or a sharper version of it. Niche, focused, sold to fellow freelancers.
- **A template marketplace.** Pre-built solutions for the common asks (Zapier-killer templates, chatbot templates, scraper templates). Lower margin per sale; higher volume potential.
- **An info product / course.** Teaching what you learned. Highest margin, requires audience.

There are others. Pick what fits your assets — audience, expertise, customer relationships.

### The honest risks

- **You'll earn less for 12-18 months.** This is the most common outcome regardless of eventual success.
- **You'll need to learn skills outside your current toolkit.** Marketing. Customer support. Product strategy. None are taught in this course.
- **Your services brand might suffer.** Clients notice when you're distracted. Communicate clearly.
- **Failure is very possible.** Most products fail. Even good ones from good builders. Plan for it.

### When NOT to build a product

- You love services work and dread "marketing a product."
- You have <6 months of expenses saved.
- You don't have a specific, validated insight.
- You're in a hot rate-growth phase ($3k → $10k/month). Ride the wave.
- You burned out and "build a product" is escapism. Rest first.

There's nothing wrong with running services for 10 years. It's a great business.

### What the next 90 days might look like

If you do decide to start a product, here's a reasonable 90-day shape:

- **Days 1-15:** validate. Talk to 10-20 potential customers. Don't build yet.
- **Days 15-45:** build the simplest possible version. Charge for it from day one even if rough.
- **Days 45-75:** iterate based on first paying users.
- **Days 75-90:** decide. Real traction? Keep going. No traction? Kill it cleanly; return to services.

A clean kill is a win. Don't let a non-working product drain you for 2 years.

### The course-completion note

You finished a 61-lesson course. Most people who buy a course don't finish 5 lessons. Whatever your next move — services forever, product transition, or full pivot — you've done something the vast majority don't.

Two pieces of unsolicited advice for the road:

1. **Ship more than you read.** From here on, less learning, more building. The lessons-to-action ratio matters.

2. **Be patient with the long game.** A great year in services is achievable. A great five-year career — services + maybe product + maybe pivot — is what compounding really buys you. Don't optimize for the next month at the expense of the next decade.

Good luck.

## The build step

A reflection, not a build:

1. Read this lesson twice.
2. Wait a week before deciding anything.
3. After that week, write down: "Right now, my plan is to [keep services / explore product / pause and decide]." Save it to \`~/claude-projects/career-plan.md\` so you can revisit it at your next monthly tune-up (Lesson 9.2).
4. Whatever you decide, commit for 90 days. Then re-evaluate.

That's the entire build step. The rest of your career is the build step.

## Common traps

- **"Products are the only 'real' path."** Not true. Senior services people earn more than 95% of products.
- **"I'll build a product because services are 'beneath' me."** Wrong framing. Both are real businesses. Pick the one that suits your temperament.
- **"I'll build a product to escape clients."** Bad reason. Products have customers, who are clients in a different costume.
- **"I should have started a product months ago."** No, you should have done what you did. The products freelancers build after services experience are usually better than the ones they build cold.

## Check yourself

1. What are the 4 signals you're ready to think about a product?
2. What's the difference between Pattern B and Pattern C?
3. Why is a "clean kill" of a non-working product a win?

## You're done

→ Back to the [Syllabus](../SYLLABUS.md) to see what you've completed. Or — better — go to your terminal and build something.
`,g=e=>`var(--mod-${e})`,M=[{id:"00",number:0,title:"Reality check & setup",goal:"Stop being scared of the terminal, install the tools, get a working Claude Code session.",hook:"The unglamorous foundation. Skip it and nothing else lands.",accent:g("00"),accentVar:"--mod-00",icon:"◐",outcome:"A working Claude Code installation, your first successful conversation, and the mental clarity to know exactly what this tool can (and can't) do for your income."},{id:"01",number:1,title:"Talking to Claude like a pro",goal:"Stop prompting like a ChatGPT user, start prompting like someone who ships.",hook:"The mental model + four-part prompts. Most of your edge starts here.",accent:g("01"),accentVar:"--mod-01",icon:"◇",outcome:"The four-part prompt structure memorized, 10 go-to patterns you'll use daily, and the instinct to show rather than tell when instructing Claude."},{id:"02",number:2,title:"Claude Code: your money maker",goal:"Get comfortable letting Claude write, edit, and run code on your computer.",hook:"The actual tool. The reason this course beats a ChatGPT-based one.",accent:g("02"),accentVar:"--mod-02",icon:"▲",outcome:"Fluency in the terminal, a working CLAUDE.md file for your first project, and the confidence to let Claude edit files, run commands, and commit code on your machine."},{id:"03",number:3,title:"Claude Maxxing: the unfair advantage",goal:"Install the stack that 10x's your output. Skills, MCPs, autonomous loops.",hook:"What separates Claude users from Claude operators.",accent:g("03"),accentVar:"--mod-03",icon:"◈",outcome:"A local skills library, at least one MCP server running, and experience with the Ralph autonomous-loop pattern that lets Claude work while you sleep."},{id:"04",number:4,title:"Building real things",goal:"Build 5 portfolio projects you can re-deliver for clients. Each = a service you can sell.",hook:"The bootcamp. By the end you have 5 things in your portfolio that pay.",accent:g("04"),accentVar:"--mod-04",icon:"◉",outcome:"Five portfolio projects you can demo or re-deliver: a landing page, a scraper-to-report pipeline, a Zapier replacement, a Chrome extension, and a niche chatbot."},{id:"05",number:5,title:"Upwork: the marketplace mechanics",goal:"Stop guessing. Understand the platform like a strategist, not a hopeful applicant.",hook:"Niche, profile, pricing, what to apply to (and not).",accent:g("05"),accentVar:"--mod-05",icon:"◆",outcome:"A polished Upwork profile in your chosen niche, a pricing framework you can defend, and a shortlist of 10 job types you'll apply to (and the ones you'll ignore)."},{id:"06",number:6,title:"The scout agent",goal:"Build an autonomous Claude agent that scouts Upwork for you every morning.",hook:"The 30-minute-day routine. Daily digest, pre-drafted proposals, your inbox by 7am.",accent:g("06"),accentVar:"--mod-06",icon:"✕",outcome:"A working scout agent that runs on a cron schedule, filters Upwork RSS feeds, and emails you a daily digest with pre-drafted proposals ready to personalize."},{id:"07",number:7,title:"Delivering for 5-star reviews",goal:"Take a paid job, deliver it cleanly, turn one client into three referrals.",hook:"Scoping → SOW → build → QA → Loom → review → retainer.",accent:g("07"),accentVar:"--mod-07",icon:"$",outcome:"A repeatable delivery workflow: scoping call template, SOW doc, QA checklist, Loom walkthrough script, and the review-request timing that actually works."},{id:"08",number:8,title:"Scaling",goal:"From freelancer to operator. Productize, retain, diversify, raise rates.",hook:"What the second year looks like.",accent:g("08"),accentVar:"--mod-08",icon:"▣",outcome:"A productized service offer, a retainer pitch template, a rate-raising script, and a diversification plan so you're not dependent on a single platform."},{id:"09",number:9,title:"Continuing education",goal:"Stay current without doomscrolling. Monthly tune-up. Know when to pivot.",hook:"Maintenance and the long game.",accent:g("09"),accentVar:"--mod-09",icon:"△",outcome:"A monthly maintenance checklist, curated information sources that don't waste your time, and the criteria for knowing when to pivot from freelancing to product."}];function xn(e){return M.find(t=>t.id===e)}const Sn=Object.assign({"../../../lessons/00-01-why-this-course.md":fe,"../../../lessons/00-02-chatgpt-vs-claude-vs-claude-code.md":ge,"../../../lessons/00-03-the-money-math.md":we,"../../../lessons/00-04-accounts-and-costs.md":be,"../../../lessons/00-05-install-claude-code.md":ke,"../../../lessons/00-06-first-conversation.md":ve,"../../../lessons/01-01-mental-model.md":Te,"../../../lessons/01-02-prompt-anatomy.md":Ce,"../../../lessons/01-03-examples-over-instructions.md":xe,"../../../lessons/01-04-ten-prompt-patterns.md":Se,"../../../lessons/01-05-beginner-mistakes.md":je,"../../../lessons/02-01-what-is-claude-code.md":Ie,"../../../lessons/02-02-terminal-survival.md":Ae,"../../../lessons/02-03-files-and-projects.md":We,"../../../lessons/02-04-claude-md.md":Pe,"../../../lessons/02-05-permission-modes.md":Ue,"../../../lessons/02-06-git-basics.md":Le,"../../../lessons/02-07-reading-errors.md":Me,"../../../lessons/02-08-first-real-build.md":Re,"../../../lessons/03-01-what-is-claude-maxxing.md":De,"../../../lessons/03-02-skills.md":Ne,"../../../lessons/03-03-installing-skills.md":Ee,"../../../lessons/03-04-mcps.md":Oe,"../../../lessons/03-05-ralph-pattern.md":Ye,"../../../lessons/03-06-cove.md":_e,"../../../lessons/03-07-writing-your-own-skill.md":$e,"../../../lessons/04-01-project-landing-page.md":He,"../../../lessons/04-02-project-scraper-report.md":qe,"../../../lessons/04-03-project-zapier-killer.md":Fe,"../../../lessons/04-04-project-chrome-extension.md":Be,"../../../lessons/04-05-project-niche-chatbot.md":Ge,"../../../lessons/04-06-packaging-projects.md":ze,"../../../lessons/05-01-upwork-mental-model.md":Ve,"../../../lessons/05-02-profile-that-converts.md":Ke,"../../../lessons/05-03-niche-selection.md":Je,"../../../lessons/05-04-reading-job-posts.md":Qe,"../../../lessons/05-05-pricing.md":Xe,"../../../lessons/05-06-first-five-jobs.md":Ze,"../../../lessons/05-07-connects-and-boosts.md":en,"../../../lessons/06-01-why-scout-agent.md":nn,"../../../lessons/06-02-upwork-feeds.md":tn,"../../../lessons/06-03-scout-design.md":on,"../../../lessons/06-04-building-the-scout.md":sn,"../../../lessons/06-05-scheduling-the-scout.md":an,"../../../lessons/06-06-proposal-generator-skill.md":rn,"../../../lessons/06-07-daily-routine.md":ln,"../../../lessons/07-01-scoping-call.md":hn,"../../../lessons/07-02-sow.md":cn,"../../../lessons/07-03-building-fast-safely.md":un,"../../../lessons/07-04-qa-checklist.md":dn,"../../../lessons/07-05-loom-walkthroughs.md":pn,"../../../lessons/07-06-review-and-referral.md":mn,"../../../lessons/08-01-freelancer-to-operator.md":yn,"../../../lessons/08-02-productizing.md":fn,"../../../lessons/08-03-retainers.md":gn,"../../../lessons/08-04-raising-rates.md":wn,"../../../lessons/08-05-diversifying.md":bn,"../../../lessons/08-06-tax-and-contracts.md":kn,"../../../lessons/09-01-staying-current.md":vn,"../../../lessons/09-02-monthly-tuneup.md":Tn,"../../../lessons/09-03-when-to-build-product.md":Cn});function jn(e){const t=e.trim().toLowerCase();return t.startsWith("what you'll learn")?"objectives":t==="the lesson"?"lesson":t==="the build step"?"build":t==="common traps"?"traps":"other"}function In(e){const t=[],i=/^##\s+(.+?)\s*$/gm,l=[];let a;for(;(a=i.exec(e))!==null;)l.push({title:a[1],start:a.index,end:a.index+a[0].length});for(let r=0;r<l.length;r++){const s=l[r],h=l[r+1],o=s.end,p=h?h.start:e.length,c=e.slice(o,p).trim(),u=s.title.trim().toLowerCase();u.startsWith("why this matters")||u!=="check yourself"&&u!=="next lesson"&&t.push({kind:jn(s.title),title:s.title.trim(),body:c})}return t}function An(e){return e.replace(/```[\s\S]*?```/g," ").replace(/`[^`]*`/g," ").replace(/\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/[*_#>\-]/g," ").split(/\s+/).filter(Boolean).length}function Wn(e,t){const l=e.split("/").pop().replace(/\.md$/,""),[a,r]=l.split("-"),s=a,h=parseInt(r,10),p=`${parseInt(a,10)}.${h}`,c=t.match(/^#\s+(.+?)\s*$/m),m=(c?c[1]:l).replace(/^\d+\.\d+\s+[—-]\s+/,""),k=t.match(/##\s+Why this matters[^\n]*\n+([\s\S]+?)(?=\n##\s+|$)/),I=k?k[1].trim().split(/\n\n/)[0].trim():"",R=t.match(/##\s+Check yourself\s*\n+([\s\S]+?)(?=\n##\s+|$)/),D=[];if(R){const J=R[1].split(`
`);for(const Q of J){const E=Q.match(/^\s*\d+\.\s+(.+?)\s*$/);E&&D.push(E[1])}}const V=In(t),N=An(t),K=Math.max(1,Math.round(N/230));return{slug:l,moduleId:s,number:p,lessonNumber:h,title:m,hook:I,body:t,sections:V,readingMinutes:K,wordCount:N,quiz:D}}const y=Object.entries(Sn).map(([e,t])=>Wn(e,t)).sort((e,t)=>e.slug.localeCompare(t.slug));function lt(e){return y.filter(t=>t.moduleId===e)}function ht(e){return y.find(t=>t.slug===e)}function ct(e){const t=y.findIndex(i=>i.slug===e);return t>=0&&t<y.length-1?y[t+1]:void 0}function ut(e){const t=y.findIndex(i=>i.slug===e);return t>0?y[t-1]:void 0}function Pn(){return y.length}const Un=Object.fromEntries(M.map(e=>[e.id,{number:e.number,title:e.title}]));function Ln(){return y.map(e=>{const t=Un[e.moduleId]??{number:0,title:""};return{id:e.slug,slug:e.slug,moduleId:e.moduleId,moduleNumber:t.number,moduleTitle:t.title,number:e.number,title:e.title,hook:e.hook??"",body:e.body,sections:e.sections.map(i=>i.title).join(" · ")}})}let x=null,S=null;function Mn(){return x||(S=Ln(),x=new se({fields:["title","hook","sections","body","moduleTitle"],storeFields:["slug","title","hook","number","moduleId","moduleNumber","moduleTitle"],searchOptions:{boost:{title:4,hook:2,sections:1.5,moduleTitle:.5},prefix:!0,fuzzy:.2}}),x.addAll(S),x)}function Rn(e,t=12){const i=e.trim();return i?Mn().search(i,{combineWith:"AND"}).slice(0,t).map(r=>{const s=S==null?void 0:S.find(h=>h.id===r.id);return{slug:String(r.slug),title:String(r.title),hook:String(r.hook??""),number:String(r.number),moduleId:String(r.moduleId),moduleNumber:Number(r.moduleNumber),moduleTitle:String(r.moduleTitle),score:r.score,snippet:s?Dn(s.body,i):void 0}}):[]}function Dn(e,t){const i=e.toLowerCase(),l=t.toLowerCase().split(/\s+/).filter(o=>o.length>2);let a=-1;for(const o of l){const p=i.indexOf(o);p!==-1&&(a===-1||p<a)&&(a=p)}if(a===-1)return;const r=Math.max(0,a-60),s=Math.min(e.length,a+140);let h=e.slice(r,s).replace(/\s+/g," ").trim();return r>0&&(h="…"+h),s<e.length&&(h=h+"…"),h}function Nn({open:e,onClose:t}){const[i,l]=d.useState(""),[a,r]=d.useState(0),s=d.useRef(null),h=d.useRef(null),o=Z(),p=d.useMemo(()=>Rn(i,12),[i]);return d.useEffect(()=>{if(!e)return;l(""),r(0);const c=window.setTimeout(()=>{var u;return(u=s.current)==null?void 0:u.focus()},30);return()=>window.clearTimeout(c)},[e]),d.useEffect(()=>{r(0)},[i]),d.useEffect(()=>{if(!e)return;function c(u){if(u.key==="Escape"){u.preventDefault(),t();return}if(u.key==="ArrowDown")u.preventDefault(),r(m=>Math.min(p.length-1,m+1));else if(u.key==="ArrowUp")u.preventDefault(),r(m=>Math.max(0,m-1));else if(u.key==="Enter"){const m=p[a];m&&(u.preventDefault(),o(`/lesson/${m.slug}`),t())}}return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[e,p,a,o,t]),d.useEffect(()=>{var u;const c=(u=h.current)==null?void 0:u.querySelector(`[data-idx="${a}"]`);c==null||c.scrollIntoView({block:"nearest"})},[a]),e?n.jsxs("div",{role:"dialog","aria-modal":"true","aria-label":"Search lessons",className:"fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]",onMouseDown:c=>{c.target===c.currentTarget&&t()},children:[n.jsx("div",{"aria-hidden":!0,className:"absolute inset-0",style:{background:"color-mix(in oklab, var(--background) 70%, transparent)",backdropFilter:"blur(6px)"}}),n.jsxs("div",{className:"relative w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl",style:{background:"var(--card)",border:"1px solid var(--border-strong)"},children:[n.jsxs("div",{className:"flex items-center gap-3 px-4 py-3",style:{borderBottom:"1px solid var(--border)"},children:[n.jsx("span",{"aria-hidden":!0,className:"text-[15px]",style:{color:"var(--muted-foreground)"},children:"⌕"}),n.jsx("input",{ref:s,value:i,onChange:c=>l(c.target.value),placeholder:"Search 61 lessons — try “proposal”, “scout”, “pricing”…",className:"flex-1 bg-transparent outline-none text-base",style:{color:"var(--foreground)"},autoComplete:"off",spellCheck:!1}),n.jsx("kbd",{className:"hidden sm:inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] label-mono",style:{borderColor:"var(--border)",color:"var(--muted-foreground)"},children:"Esc"})]}),i.trim()===""?n.jsxs("div",{className:"px-4 py-8 text-sm",style:{color:"var(--muted-foreground)"},children:[n.jsx("div",{className:"label-mono mb-2",children:"Tips"}),n.jsxs("ul",{className:"space-y-1.5",children:[n.jsx("li",{children:"↑ ↓ to navigate, ↵ to open"}),n.jsx("li",{children:"Search lesson titles, hooks, section headings, and full text"}),n.jsxs("li",{children:["Try a phrase like ",n.jsx("em",{children:'"reading job posts"'})," or a single keyword like ",n.jsx("em",{children:"scout"})]})]})]}):p.length===0?n.jsxs("div",{className:"px-4 py-8 text-sm",style:{color:"var(--muted-foreground)"},children:["No matches for ",n.jsx("strong",{style:{color:"var(--foreground)"},children:i}),"."]}):n.jsx("ul",{ref:h,className:"max-h-[60vh] overflow-y-auto py-1",children:p.map((c,u)=>{const m=xn(c.moduleId),k=(m==null?void 0:m.accent)??"var(--primary)",I=u===a;return n.jsx("li",{"data-idx":u,children:n.jsxs(v,{to:`/lesson/${c.slug}`,onClick:t,onMouseEnter:()=>r(u),className:"block px-4 py-3 transition-colors",style:{background:I?"var(--secondary)":"transparent",boxShadow:I?`inset 3px 0 0 ${k}`:void 0},children:[n.jsxs("div",{className:"flex items-baseline gap-3",children:[n.jsx("span",{className:"label-mono tabular-nums",style:{color:k},children:c.number}),n.jsx("span",{className:"font-medium leading-snug text-pretty",children:c.title})]}),c.snippet?n.jsx("div",{className:"mt-1 text-[13px] leading-snug ml-12 text-pretty",style:{color:"var(--muted-foreground)"},children:c.snippet}):c.hook?n.jsx("div",{className:"mt-1 text-[13px] leading-snug ml-12 text-pretty line-clamp-2",style:{color:"var(--muted-foreground)"},children:c.hook}):null,n.jsxs("div",{className:"mt-1 ml-12 label-mono",children:["Module ",c.moduleNumber," · ",c.moduleTitle]})]})},c.slug)})}),n.jsxs("div",{className:"flex items-center justify-between px-4 py-2 text-[11px]",style:{borderTop:"1px solid var(--border)",color:"var(--muted-foreground)"},children:[n.jsxs("div",{className:"flex items-center gap-3",children:[n.jsxs("span",{children:[n.jsx("kbd",{className:"label-mono",children:"↵"})," open"]}),n.jsxs("span",{children:[n.jsx("kbd",{className:"label-mono",children:"↑↓"})," navigate"]})]}),n.jsx("span",{children:"Local search · no requests leave your browser"})]})]})]}):null}const W=typeof navigator<"u"&&/Mac|iPod|iPhone|iPad/.test(navigator.platform);function En(){const{pathname:e}=F(),[t,i]=d.useState(!1),[l,a]=d.useState(!1);d.useEffect(()=>i(!1),[e]),d.useEffect(()=>{function s(h){const o=W?h.metaKey:h.ctrlKey;if(o&&(h.key==="k"||h.key==="K"))h.preventDefault(),a(p=>!p);else if(h.key==="/"&&!o){const p=h.target,c=p==null?void 0:p.tagName;if(c==="INPUT"||c==="TEXTAREA"||p!=null&&p.isContentEditable)return;h.preventDefault(),a(!0)}}return window.addEventListener("keydown",s),()=>window.removeEventListener("keydown",s)},[]);const r=[{to:"/modules",label:"Modules"},{to:"/flashcards",label:"Flashcards"},{to:"/examples",label:"Code"},{to:"/progress",label:"Progress"}];return n.jsxs("header",{className:"site-header sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur",children:[n.jsxs("div",{className:"mx-auto flex max-w-6xl items-center justify-between px-5 py-4",children:[n.jsxs(v,{to:"/",className:"flex items-center gap-2.5",children:[n.jsx("span",{className:"grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-ink font-serif text-sm",style:{background:"var(--primary)",color:"var(--primary-foreground)"},children:"Z"}),n.jsxs("span",{className:"hidden sm:inline text-sm font-medium tracking-tight",children:["Zero to Upwork Income"," ",n.jsx("span",{className:"text-muted-ink",style:{color:"var(--muted-foreground)"},children:"— Claude Edition"})]}),n.jsx("span",{className:"sm:hidden text-sm font-medium",children:"ZTU"})]}),n.jsxs("nav",{className:"hidden md:flex items-center gap-1",children:[r.map(s=>n.jsx(ee,{to:s.to,className:({isActive:h})=>`rounded-md px-3 py-1.5 text-sm transition-colors ${h?"bg-[var(--secondary)] text-[var(--foreground)]":"text-[var(--muted-foreground)] hover:text-[var(--foreground)]"}`,children:s.label},s.to)),n.jsxs("button",{onClick:()=>a(!0),"aria-label":"Search lessons",title:`Search lessons (${W?"⌘":"Ctrl"}K)`,className:"ml-2 inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm transition-colors hover:bg-[var(--secondary)]",style:{borderColor:"var(--border)",color:"var(--muted-foreground)"},children:[n.jsx("span",{"aria-hidden":!0,children:"⌕"}),n.jsx("span",{className:"hidden lg:inline",children:"Search"}),n.jsx("kbd",{className:"hidden lg:inline-flex items-center rounded border px-1 text-[10px] label-mono",style:{borderColor:"var(--border)"},children:W?"⌘K":"Ctrl K"})]}),n.jsx("div",{className:"ml-1",children:n.jsx(H,{})})]}),n.jsxs("div",{className:"flex md:hidden items-center gap-2",children:[n.jsx("button",{onClick:()=>a(!0),"aria-label":"Search lessons",className:"inline-flex items-center justify-center rounded-md border h-9 w-9 text-base",style:{borderColor:"var(--border)",color:"var(--muted-foreground)"},children:n.jsx("span",{"aria-hidden":!0,children:"⌕"})}),n.jsx(H,{}),n.jsx("button",{onClick:()=>i(s=>!s),"aria-label":"Open menu",className:"rounded-md border border-line px-3 py-1.5 text-sm",children:t?"Close":"Menu"})]})]}),n.jsx(Nn,{open:l,onClose:()=>a(!1)}),t&&n.jsx("div",{className:"md:hidden border-t border-line bg-bg",children:n.jsx("div",{className:"mx-auto max-w-6xl px-5 py-3 flex flex-col gap-1",children:r.map(s=>n.jsx(v,{to:s.to,className:"rounded-md px-3 py-2 text-sm hover:bg-[var(--secondary)]",children:s.label},s.to))})})]})}function On(){return n.jsx("footer",{className:"site-footer border-t border-line mt-24",children:n.jsxs("div",{className:"mx-auto max-w-6xl px-5 py-10 text-sm text-[var(--muted-foreground)] flex flex-col sm:flex-row gap-3 justify-between",children:[n.jsx("div",{children:"Free. No accounts. No tracking. Progress lives in your browser."}),n.jsx("div",{className:"label-mono",children:"v1 · 10 modules · 61 lessons"})]})})}const Yn="From Zero to Upwork Income — Claude Edition",_n="A 61-lesson interactive course on using Claude as your unfair advantage on Upwork.";function T(e,t,i){let l=document.head.querySelector(e);if(!l){l=document.createElement("meta");const a=e.match(/^meta\[(name|property)="([^"]+)"\]$/);a&&l.setAttribute(a[1],a[2]),document.head.appendChild(l)}l.setAttribute(t,i)}function $n(e,t){let i=document.head.querySelector(`link[rel="${e}"]`);i||(i=document.createElement("link"),i.setAttribute("rel",e),document.head.appendChild(i)),i.setAttribute("href",t)}function Hn(e){d.useEffect(()=>{if(!e)return;const t=document.title,i=e.title===Yn?e.title:`${e.title} · Zero to Upwork`;document.title=i;const l=e.description??_n;return T('meta[name="description"]',"content",l),T('meta[property="og:title"]',"content",e.ogTitle??e.title),T('meta[property="og:description"]',"content",e.ogDescription??l),T('meta[property="og:type"]',"content",e.ogType??"website"),T('meta[name="twitter:title"]',"content",e.ogTitle??e.title),T('meta[name="twitter:description"]',"content",e.ogDescription??l),e.canonical&&$n("canonical",e.canonical),()=>{document.title=t}},[e==null?void 0:e.title,e==null?void 0:e.description,e==null?void 0:e.ogTitle,e==null?void 0:e.ogDescription,e==null?void 0:e.ogType,e==null?void 0:e.canonical])}function qn(){Hn({title:"From Zero to Upwork Income — Claude Edition",description:"A 61-lesson interactive course on using Claude as your unfair advantage on Upwork. Free, no signup, progress lives in your browser."});const e=re(),t=new Set(e),i=Pn(),l=e.length,a=y.find(s=>!t.has(s.slug))??y[0],r=l>0;return n.jsxs("div",{children:[n.jsx("section",{className:"border-b border-line",children:n.jsxs("div",{className:"mx-auto max-w-6xl px-5 py-20 sm:py-28",children:[n.jsx("div",{className:"label-mono mb-6",children:"Free · No signup · 10 modules · 61 lessons"}),n.jsxs("h1",{className:"font-serif text-5xl sm:text-7xl leading-[1.02] tracking-tight max-w-4xl text-balance",style:{fontWeight:500},children:["Earn freelance income on Upwork.",n.jsx("span",{className:"block",style:{color:"var(--muted-foreground)"},children:"With Claude doing the heavy lifting."})]}),n.jsx("p",{className:"mt-8 max-w-2xl text-lg leading-relaxed text-pretty",style:{color:"var(--muted-foreground)"},children:"A no-fluff course for smart non-technical adults. The boring, repeatable workflow real freelancers use to land clients, deliver work that doesn't sound like AI, and not get scammed."}),n.jsxs("div",{className:"mt-10 flex flex-wrap items-center gap-3",children:[n.jsx(v,{to:`/lesson/${a.slug}`,className:"rounded-lg px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity",style:{background:"var(--primary)",color:"var(--primary-foreground)"},children:r?"Continue where you left off":"Start the course"}),n.jsx(v,{to:"/modules",className:"rounded-lg px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--secondary)]",style:{border:"1px solid var(--border-strong)"},children:"Browse modules"}),r&&n.jsxs("span",{className:"text-sm ml-2",style:{color:"var(--muted-foreground)"},children:[l," / ",i," lessons done"]})]})]})}),n.jsx("section",{className:"mx-auto max-w-6xl px-5 py-20",children:n.jsx("div",{className:"grid sm:grid-cols-3 gap-10",children:[{t:"Read at your pace",d:"61 short lessons. Markdown so plain you'll forget you're on a website."},{t:"Active recall built in",d:"An honest quiz at the end of every lesson. Flashcard decks for the stuff that didn't stick."},{t:"Real workflows",d:"Working prompts, intake docs, and code you can lift into client work today."}].map(s=>n.jsxs("div",{className:"pt-5",style:{borderTop:"1px solid var(--border-strong)"},children:[n.jsx("div",{className:"font-serif text-2xl mb-2",style:{fontWeight:500},children:s.t}),n.jsx("p",{className:"leading-relaxed",style:{color:"var(--muted-foreground)"},children:s.d})]},s.t))})}),n.jsx("section",{className:"border-t border-line",style:{background:"var(--surface)"},children:n.jsxs("div",{className:"mx-auto max-w-6xl px-5 py-20",children:[n.jsxs("div",{className:"flex items-end justify-between mb-10",children:[n.jsx("h2",{className:"font-serif text-4xl tracking-tight",style:{fontWeight:500},children:"The 10 modules"}),n.jsx(v,{to:"/modules",className:"text-sm hover:opacity-100 underline underline-offset-4",style:{color:"var(--muted-foreground)"},children:"See all"})]}),n.jsx("div",{className:"grid sm:grid-cols-2 gap-3",children:M.map(s=>n.jsxs(v,{to:`/module/${s.id}`,className:"group flex items-center gap-5 rounded-xl p-5 transition-colors",style:{border:"1px solid var(--border)",background:"var(--card)"},onMouseEnter:h=>{h.currentTarget.style.borderColor="var(--border-strong)"},onMouseLeave:h=>{h.currentTarget.style.borderColor="var(--border)"},children:[n.jsx("div",{className:"grid h-12 w-12 shrink-0 place-items-center rounded-lg font-serif text-lg",style:{background:`color-mix(in oklab, var(${s.accentVar}) 18%, transparent)`,color:s.accent,fontWeight:500},children:s.number}),n.jsxs("div",{className:"min-w-0 flex-1",children:[n.jsxs("div",{className:"label-mono",children:["Module ",s.number," · ",n.jsx(Fn,{moduleId:s.id,completedSet:t})]}),n.jsx("div",{className:"font-medium mt-0.5 truncate",children:s.title}),n.jsx("div",{className:"text-sm truncate",style:{color:"var(--muted-foreground)"},children:s.hook})]}),n.jsx("div",{className:"transition-colors",style:{color:"var(--muted-foreground)"},children:"→"})]},s.id))})]})}),n.jsxs("section",{className:"mx-auto max-w-3xl px-5 py-20 text-center",children:[n.jsx("div",{className:"label-mono mb-4",children:"The honest part"}),n.jsx("p",{className:"font-serif text-2xl leading-snug",style:{color:"var(--muted-foreground)",fontWeight:400},children:"This isn't a get-rich-quick course. It's the boring, repeatable system that took freelancers from $0 to $4–12k/month over 6–12 months of focused work. Bring patience. Skip if you can't."})]})]})}function Fn({moduleId:e,completedSet:t}){const i=y.filter(r=>r.moduleId===e),l=i.length,a=i.filter(r=>t.has(r.slug)).length;return a>0?n.jsxs(n.Fragment,{children:[a,"/",l," done"]}):n.jsxs(n.Fragment,{children:[l," lessons"]})}const Bn=d.lazy(()=>b(()=>import("./Module-CzOoMviC.js"),__vite__mapDeps([0,1,2,3,4,5])).then(e=>({default:e.Module}))),Gn=d.lazy(()=>b(()=>import("./Lesson--_kqoi6k.js"),__vite__mapDeps([6,1,2,4,5])).then(e=>({default:e.Lesson}))),zn=d.lazy(()=>b(()=>import("./Watch-BETvEwW6.js"),__vite__mapDeps([7,1,2,4,5])).then(e=>({default:e.Watch}))),q=d.lazy(()=>b(()=>import("./FlashcardsPage-Bqel-Uoz.js"),__vite__mapDeps([8,1,2,3])).then(e=>({default:e.FlashcardsPage}))),Vn=d.lazy(()=>b(()=>import("./Examples-DFNwLP4h.js"),__vite__mapDeps([9,1,2,5])).then(e=>({default:e.Examples}))),Kn=d.lazy(()=>b(()=>import("./ModulesIndex-DGFrN9pp.js"),__vite__mapDeps([10,1,2,5])).then(e=>({default:e.ModulesIndex}))),Jn=d.lazy(()=>b(()=>import("./NotFound-OTQXqTyF.js"),__vite__mapDeps([11,1,2])).then(e=>({default:e.NotFound}))),Qn=d.lazy(()=>b(()=>import("./Progress-NFwJiXGW.js"),__vite__mapDeps([12,1,2,5])).then(e=>({default:e.Progress})));function Xn(){const{pathname:e}=F();return d.useEffect(()=>{window.scrollTo({top:0,behavior:"instant"})},[e]),null}function Zn(){return n.jsxs("div",{className:"mx-auto max-w-3xl px-5 md:px-8 py-16",children:[n.jsx("div",{className:"h-8 w-2/3 rounded-md bg-[var(--surface-2)] animate-pulse mb-4"}),n.jsx("div",{className:"h-4 w-1/2 rounded bg-[var(--surface)] animate-pulse mb-10"}),n.jsxs("div",{className:"space-y-3",children:[n.jsx("div",{className:"h-4 rounded bg-[var(--surface)] animate-pulse"}),n.jsx("div",{className:"h-4 rounded bg-[var(--surface)] animate-pulse"}),n.jsx("div",{className:"h-4 w-5/6 rounded bg-[var(--surface)] animate-pulse"})]})]})}function et(){return n.jsxs("div",{className:"min-h-screen flex flex-col",children:[n.jsx("a",{href:"#main",className:"sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:outline-none",style:{background:"var(--primary)",color:"var(--primary-foreground)",boxShadow:"0 4px 12px rgba(0,0,0,0.25)"},children:"Skip to content"}),n.jsx(Xn,{}),n.jsx(En,{}),n.jsx("main",{id:"main",tabIndex:-1,className:"flex-1",children:n.jsx(d.Suspense,{fallback:n.jsx(Zn,{}),children:n.jsxs(ne,{children:[n.jsx(f,{path:"/",element:n.jsx(qn,{})}),n.jsx(f,{path:"/modules",element:n.jsx(Kn,{})}),n.jsx(f,{path:"/module/:id",element:n.jsx(Bn,{})}),n.jsx(f,{path:"/lesson/:slug",element:n.jsx(Gn,{})}),n.jsx(f,{path:"/watch/:slug",element:n.jsx(zn,{})}),n.jsx(f,{path:"/flashcards",element:n.jsx(q,{})}),n.jsx(f,{path:"/flashcards/:deckId",element:n.jsx(q,{})}),n.jsx(f,{path:"/examples",element:n.jsx(Vn,{})}),n.jsx(f,{path:"/progress",element:n.jsx(Qn,{})}),n.jsx(f,{path:"*",element:n.jsx(Jn,{})})]})})}),n.jsx(On,{})]})}P.createRoot(document.getElementById("root")).render(n.jsx(te.StrictMode,{children:n.jsx(oe,{basename:"/upwork-claude-course/".replace(/\/$/,""),children:n.jsx(et,{})})}));export{y as L,M,j as a,rt as b,lt as c,at as d,xn as e,ye as f,re as g,it as i,ht as l,st as m,ct as n,ut as p,z as s,Pn as t,Hn as u};
