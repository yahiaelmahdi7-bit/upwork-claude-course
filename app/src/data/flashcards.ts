import type { Flashcard } from "../components/Flashcards";

/**
 * Curated flashcard decks. Each card is a single load-bearing concept from the
 * course, written for active recall.
 *
 * Format: front = a question or scenario, back = the answer in your-own-words.
 * Where useful, the back ends with a pointer to the lesson where the concept lives.
 */

export interface Deck {
  id: string;
  title: string;
  description: string;
  accent: string;
  cards: Flashcard[];
}

const fundamentalsCards: Flashcard[] = [
  {
    id: "f-01",
    deck: "fundamentals",
    lessonSlug: "00-01-why-this-course",
    front: "What is an LLM, in one sentence?",
    back: "A statistical prediction machine that, given some text, predicts what text should come next — token by token. It doesn't 'understand'; it pattern-matches against everything it was trained on.",
  },
  {
    id: "f-02",
    deck: "fundamentals",
    lessonSlug: "00-01-why-this-course",
    front: "What are the 3 levels of AI users?",
    back: "1. The Asker — types questions like Google.\n2. The Prompter — knows a few tricks, saves time on writing.\n3. The Operator — treats AI as infrastructure: skills, MCPs, autonomous loops. This is where the money is.",
  },
  {
    id: "f-03",
    deck: "fundamentals",
    lessonSlug: "00-02-chatgpt-vs-claude-vs-claude-code",
    front: "ChatGPT vs Claude.ai vs Claude Code — when do you use each?",
    back: "ChatGPT / Claude.ai → quick chats, lookups, brainstorming.\nClaude Code → real work: edits your files, runs commands, builds things. Default to this for any client work.",
  },
  {
    id: "f-04",
    deck: "fundamentals",
    lessonSlug: "01-01-mental-model",
    front: "The 'intern model' — what does Claude need to do good work?",
    back: "Treat Claude as a smart intern with amnesia. It needs:\n1. Context — what is this project, what are the rules.\n2. The task — specifically what to produce.\n3. The shape of the output — length, format, tone.",
  },
  {
    id: "f-05",
    deck: "fundamentals",
    lessonSlug: "01-02-prompt-anatomy",
    front: "CRTF — what do the four letters stand for?",
    back: "Context — Role — Task — Format.\nThe four parts of any non-trivial prompt. Skip any of them and the output drifts. Task is the only one you can never skip.",
  },
  {
    id: "f-06",
    deck: "fundamentals",
    lessonSlug: "01-03-examples-over-instructions",
    front: "Why are 3 examples more powerful than a 200-word rule?",
    back: "LLMs are pattern matchers. Describing a style leaves room for interpretation; showing the style is unambiguous. Three examples = sweet spot. More than 5 over-constrains.",
  },
  {
    id: "f-07",
    deck: "fundamentals",
    lessonSlug: "02-04-claude-md",
    front: "What is CLAUDE.md and where does it live?",
    back: "A markdown file at the root of a project (or global at ~/.claude/CLAUDE.md). Claude Code reads it automatically every session — your way of giving a stateless tool persistent project memory.",
  },
  {
    id: "f-08",
    deck: "fundamentals",
    lessonSlug: "02-04-claude-md",
    front: "Claude starts forgetting things mid-session. What's the fix?",
    back: "Type /clear. Wipes the conversation. CLAUDE.md still loads on next message, so project context survives. Use /clear between distinct tasks and whenever quality drops.",
  },
];

const claudeCodeCards: Flashcard[] = [
  {
    id: "cc-01",
    deck: "claude-code",
    lessonSlug: "00-05-install-claude-code",
    front: "What's the 2026 recommended way to install Claude Code on Mac/Linux?",
    back: "curl -fsSL https://claude.ai/install.sh | bash\n\nNative installer, no Node.js required, auto-updates. Homebrew (`brew install --cask claude-code`) also works.",
  },
  {
    id: "cc-02",
    deck: "claude-code",
    lessonSlug: "02-05-permission-modes",
    front: "What does Shift+Tab do in Claude Code?",
    back: "Cycles through permission modes: Ask → Accept Edits → Plan → Ask. Use Accept Edits mid-build to stop approving every file change; switch back to Ask for delivery and polish.",
  },
  {
    id: "cc-03",
    deck: "claude-code",
    lessonSlug: "02-06-git-basics",
    front: "The 5 git commands you'll use 95% of the time?",
    back: "git init — start tracking a folder.\ngit status — what changed.\ngit add . — stage everything.\ngit commit -m \"msg\" — save snapshot.\ngit log — see history.",
  },
  {
    id: "cc-04",
    deck: "claude-code",
    lessonSlug: "02-07-reading-errors",
    front: "Which line of an error message matters most?",
    back: "The summary line (top or bottom — usually the bottom in Python, the top in JS). Plus the first line of the stack trace, which tells you the file + line. Skip the rest. Paste the whole error to Claude.",
  },
  {
    id: "cc-05",
    deck: "claude-code",
    lessonSlug: "01-04-ten-prompt-patterns",
    front: "Name 5 of the 10 prompt patterns you'll use most.",
    back: "Specification (make the thing), Critique (find flaws), Devil's Advocate (push back), Cleanup (tidy a draft), Walk-Through (explain to non-expert), Plan, Schema (structured output), Translator, Estimator, Iterator (small surgical edits).",
  },
];

const maxxingCards: Flashcard[] = [
  {
    id: "m-01",
    deck: "maxxing",
    lessonSlug: "03-01-what-is-claude-maxxing",
    front: "What are the 5 pillars of Claude Maxxing?",
    back: "1. Skills (reusable slash commands)\n2. MCPs (external tools Claude can call)\n3. Autonomous loops (Ralph pattern)\n4. Verification (/verify and CoVe)\n5. Persistent context (CLAUDE.md)",
  },
  {
    id: "m-02",
    deck: "maxxing",
    lessonSlug: "03-02-skills",
    front: "What's the file structure of a Claude Code skill?",
    back: "A markdown file at ~/.claude/skills/<name>.md with YAML frontmatter:\n---\nname: <slug>\ndescription: <when this skill triggers>\n---\n# Body\nThe instructions Claude follows when /<name> is invoked.",
  },
  {
    id: "m-03",
    deck: "maxxing",
    lessonSlug: "03-04-mcps",
    front: "What's the real command to install the Playwright MCP?",
    back: "claude mcp add playwright -- npx @playwright/mcp@latest\n\nThen restart Claude Code. Type /mcp to verify it's registered.",
  },
  {
    id: "m-04",
    deck: "maxxing",
    lessonSlug: "03-05-ralph-pattern",
    front: "What's the Ralph pattern, in one sentence?",
    back: "Run Claude in a loop with --dangerously-skip-permissions: state lives in files (not chat history), so each iteration is 'fresh brain, same project on disk.' Works while you sleep. Always inside a git repo so changes are reversible.",
  },
  {
    id: "m-05",
    deck: "maxxing",
    lessonSlug: "03-06-cove",
    front: "When should you use /verify (CoVe)?",
    back: "Four categories:\n1. API integrations (Claude hallucinates method names)\n2. Crypto / signature verification (silent failures = serious)\n3. Specific library APIs (mixes up similar libraries)\n4. Anything involving money or PII.\nSkip it for brainstorming, copy, or throwaway scripts.",
  },
];

const upworkCards: Flashcard[] = [
  {
    id: "u-01",
    deck: "upwork",
    lessonSlug: "05-01-upwork-mental-model",
    front: "What are the 3 things Upwork's algorithm rewards?",
    back: "1. Activity — are you logging in and applying?\n2. Conversion — of those you apply to, how many do you win?\n3. Quality — once hired, do you get 5-star reviews and repeats?\nSpray-and-pray hurts because it kills conversion.",
  },
  {
    id: "u-02",
    deck: "upwork",
    lessonSlug: "05-02-profile-that-converts",
    front: "The formula for a converting Upwork headline?",
    back: "[Specific skill/tool] + [Specific problem you solve] + [Optional speed/quality cue].\nExample: 'Claude Code Specialist — Automation, scrapers, custom apps. Ship in days.'\nBad: 'Web Developer.'",
  },
  {
    id: "u-03",
    deck: "upwork",
    lessonSlug: "05-03-niche-selection",
    front: "The 4 criteria for a good Claude-powered niche?",
    back: "1. Work is well-scoped (clear deliverables).\n2. Claude is competent at it.\n3. There's a real cost-arbitrage gap (old freelancer charged $X; pure AI can't deliver alone; you sit in the middle).\n4. Skill compression effect applies — beginners can compete with experience.",
  },
  {
    id: "u-04",
    deck: "upwork",
    lessonSlug: "05-03-niche-selection",
    front: "Why are logo design and translation BAD starting niches?",
    back: "Logo design: high-EPOCH (taste, creativity) — clients hire for the human judgment, your Claude edge doesn't apply.\nTranslation: AI substitution is near-complete — no cost-arbitrage left for you to capture.\nEPOCH = Empathy, Presence, Opinion, Creativity, Hope.",
  },
  {
    id: "u-05",
    deck: "upwork",
    lessonSlug: "05-05-pricing",
    front: "Hourly vs fixed pricing — when does each win for a Claude-powered freelancer?",
    back: "Fixed is the default for 80% of jobs — captures all your speed advantage.\nHourly only for: ongoing retainers, true scope-undefined exploration, established trust.\nClient asks hourly rate on a fixed-scope job? Quote the project total and the effective hourly, not your profile rate.",
  },
  {
    id: "u-06",
    deck: "upwork",
    lessonSlug: "05-05-pricing",
    front: "What are 'floor / fair / fishing' prices?",
    back: "Floor — minimum you'd take without regret.\nFair — what the project is genuinely worth given your speed.\nFishing — higher number you'd love to land (use only when client signals budget).\nAnchor 10-30% above fair, hold above floor.",
  },
  {
    id: "u-07",
    deck: "upwork",
    lessonSlug: "05-06-first-five-jobs",
    front: "Why does your first contract's dollar value barely matter?",
    back: "Because the review is worth more than the contract. Upwork's algorithm rewards reviews — first 5 reviews unlock visibility, search rankings, and inbound. Take small jobs at $50-$150, over-deliver, get 5 stars. Reputation compounds; dollars on contract #1 don't.",
  },
];

const deliveryCards: Flashcard[] = [
  {
    id: "d-01",
    deck: "delivery",
    lessonSlug: "07-01-scoping-call",
    front: "What are the 7 questions to answer before quoting?",
    back: "1. What's the goal (not deliverable)?\n2. What exists today?\n3. What's the scope of content?\n4. What's the timeline?\n5. Who decides (sign-off)?\n6. What's the budget?\n7. What does 'done' look like — verifiable?\nUnable to answer all 7? You can't quote responsibly.",
  },
  {
    id: "d-02",
    deck: "delivery",
    lessonSlug: "07-02-sow",
    front: "The 6 sections of a tight SOW?",
    back: "1. Project overview (2-3 sentences).\n2. Deliverables (specific bullets) + Out-of-Scope list.\n3. Timeline (dates not 'Day 1/2').\n4. Acceptance criteria (verifiable).\n5. Pricing + milestones.\n6. Change-request clause.\nUnder 400 words total.",
  },
  {
    id: "d-03",
    deck: "delivery",
    lessonSlug: "07-03-building-fast-safely",
    front: "What are the 5 phases of a typical client build?",
    back: "1. Brief (CLAUDE.md, scaffold) — Ask mode.\n2. Generate (first pass) — Accept Edits mode.\n3. Iterate (refine) — Accept Edits.\n4. Polish (Critique + QA) — Ask mode.\n5. Deliver (Loom + README + handoff) — Ask mode.",
  },
  {
    id: "d-04",
    deck: "delivery",
    lessonSlug: "07-03-building-fast-safely",
    front: "What's the '10-minute checkpoint' rule?",
    back: "Every ~10 minutes of work, git commit. If something breaks you lose 10 minutes max. Prevents the '90 minutes in and nothing works' disaster. Cheaper than any debug session.",
  },
  {
    id: "d-05",
    deck: "delivery",
    lessonSlug: "07-05-loom-walkthroughs",
    front: "Structure of a delivery Loom (60-90 seconds)?",
    back: "0:00-0:10 Frame it (who/what).\n0:10-0:30 Show the result first (not the code).\n0:30-1:05 Walk through value (outcome, not implementation).\n1:05-1:20 Cover one gotcha + how to reach you.\n1:20-1:30 Soft ask (close milestone + leave a review).",
  },
  {
    id: "d-06",
    deck: "delivery",
    lessonSlug: "07-06-review-and-referral",
    front: "The 3-part ask after a positive delivery response?",
    back: "1. Review on the contract page (with 'if it was a 5-star experience' framing).\n2. Referral ('if you know someone needing X').\n3. Repeat business ('happy to scope a follow-up').\nAll embedded naturally in the closing message.",
  },
];

const scoutCards: Flashcard[] = [
  {
    id: "s-01",
    deck: "scout",
    lessonSlug: "06-01-why-scout-agent",
    front: "What does the scout agent do, in 5 stages?",
    back: "1. Fetch new jobs from your Upwork RSS feeds.\n2. Filter out junk (low budget, stale, off-niche).\n3. Score each survivor against your rubric (0-80).\n4. Draft a proposal for any job over the threshold.\n5. Email you a digest by 7am.",
  },
  {
    id: "s-02",
    deck: "scout",
    lessonSlug: "06-02-upwork-feeds",
    front: "Where do scout-agent inputs come from (legally)?",
    back: "Upwork's official RSS feeds for saved searches. NOT scraped from the site (against ToS + bans your account). The feed URL includes a personal securityToken — treat as a secret.",
  },
  {
    id: "s-03",
    deck: "scout",
    lessonSlug: "06-05-scheduling-the-scout",
    front: "Best free option to schedule the scout in the cloud?",
    back: "Vercel cron on the Hobby (free) tier. Add a `crons` block in vercel.json + a small handler function. Free forever under 4 CPU-hours/month. Always UTC — pick your schedule accordingly.",
  },
  {
    id: "s-04",
    deck: "scout",
    lessonSlug: "06-07-daily-routine",
    front: "The 30-minute morning routine?",
    back: "0:00-0:05 Triage the digest (yes/no/defer per job).\n0:05-0:25 Refine drafts with /refine-proposal and apply to 3-5 jobs.\n0:25-0:30 Check messages + reply to any urgent ones.\nTotal budget per day for new business. Don't go over.",
  },
];

const mistakesCards: Flashcard[] = [
  {
    id: "mk-01",
    deck: "mistakes",
    lessonSlug: "05-04-reading-job-posts",
    front: "Client wants to 'just chat on Telegram first' before posting the job. What do you say?",
    back: "Politely refuse. All sales conversation stays on Upwork until the contract is funded. This is the #1 scam pattern — moving off-platform removes Upwork's escrow protection. After contract is active, side comms are fine.",
  },
  {
    id: "mk-02",
    deck: "mistakes",
    lessonSlug: "05-06-first-five-jobs",
    front: "Most common reason freelancers fail at the cold-start?",
    back: "Templated proposals — same copy on every application. Conversion drops below 5%, Upwork's algorithm sees the low close-rate, visibility tanks. 3-5 tailored proposals/day beats 30 generic ones.",
  },
  {
    id: "mk-03",
    deck: "mistakes",
    lessonSlug: "07-02-sow",
    front: "Why does the SOW NEED an 'Out of Scope' list as prominent as the in-scope list?",
    back: "Scope creep kills more contracts than missed deadlines. When client asks for X mid-project, you point to the out-of-scope list and either decline or send a change-request. Without the list, every ask becomes 'free.'",
  },
  {
    id: "mk-04",
    deck: "mistakes",
    lessonSlug: "07-03-building-fast-safely",
    front: "Why never deliver tired?",
    back: "A surprising number of bad reviews come from delivering at 2am with an obvious bug the client spots first thing in the morning. Sleep on it. Do a fresh QA pass. Ship in the morning. The 12-hour delay is worth the 5-star average.",
  },
];

export const DECKS: Deck[] = [
  {
    id: "fundamentals",
    title: "Fundamentals",
    description: "How LLMs work, the intern model, prompt anatomy, CLAUDE.md.",
    accent: "#60a5fa",
    cards: fundamentalsCards,
  },
  {
    id: "claude-code",
    title: "Claude Code mechanics",
    description: "Install, permission modes, git, errors, the 10 prompt patterns.",
    accent: "#34d399",
    cards: claudeCodeCards,
  },
  {
    id: "maxxing",
    title: "Claude Maxxing",
    description: "Skills, MCPs, autonomous loops, verification.",
    accent: "#c084fc",
    cards: maxxingCards,
  },
  {
    id: "upwork",
    title: "Upwork mechanics",
    description: "Algorithm, profile, niche, pricing, the first 5 jobs.",
    accent: "#fbbf24",
    cards: upworkCards,
  },
  {
    id: "delivery",
    title: "Delivery and reviews",
    description: "Scoping, SOW, building safely, QA, Loom, asking for the review.",
    accent: "#fb7185",
    cards: deliveryCards,
  },
  {
    id: "scout",
    title: "The scout agent",
    description: "What it does, where data comes from, how to schedule, the daily routine.",
    accent: "#22d3ee",
    cards: scoutCards,
  },
  {
    id: "mistakes",
    title: "Antipatterns to avoid",
    description: "The mistakes that quietly destroy freelancers.",
    accent: "#f87171",
    cards: mistakesCards,
  },
];

export function deckById(id: string): Deck | undefined {
  return DECKS.find((d) => d.id === id);
}

export function allCards(): Flashcard[] {
  return DECKS.flatMap((d) => d.cards);
}
