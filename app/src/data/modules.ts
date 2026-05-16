// Per-module theme + metadata.
//
// Each module gets its own muted earth-tone accent (sand, sage, slate blue,
// mauve, terracotta, moss, dusty teal, lavender, honey, rust). Accents are
// CSS variable references defined in index.css (--mod-00…--mod-09) so they
// can be reused via `var(--mod-NN)` in inline styles or color-mix() blends.

export type ModuleId = "00" | "01" | "02" | "03" | "04" | "05" | "06" | "07" | "08" | "09";

/** Reader difficulty — derived from module number, not arbitrary. 0-2 are
 * foundations (mental models + tooling install). 3-6 are operator-level
 * (Claude Maxxing, project builds, Upwork tactics, scout agent). 7-9 are
 * professional / business-track (delivery, scaling, taxes). */
export type Difficulty = "beginner" | "intermediate" | "advanced";

export function difficultyForModule(n: number): Difficulty {
  if (n <= 2) return "beginner";
  if (n <= 6) return "intermediate";
  return "advanced";
}

export interface ModuleTheme {
  id: ModuleId;
  number: number;
  title: string;
  goal: string;
  /** One-sentence framing shown on the module card. */
  hook: string;
  /** CSS-var reference to the module's accent color, e.g. "var(--mod-03)". */
  accent: string;
  /** The bare CSS variable name, e.g. "--mod-03". Used with color-mix(). */
  accentVar: string;
  /** Decorative icon — keeping these as emoji so we don't need an icon library. */
  icon: string;
  /** Concrete outcome — what the reader will have built or earned by module end. */
  outcome: string;
}

const A = (n: string) => `var(--mod-${n})`;

export const MODULES: ModuleTheme[] = [
  {
    id: "00",
    number: 0,
    title: "Reality check & setup",
    goal: "Stop being scared of the terminal, install the tools, get a working Claude Code session.",
    hook: "The unglamorous foundation. Skip it and nothing else lands.",
    accent: A("00"),
    accentVar: "--mod-00",
    icon: "◐",
    outcome: "A working Claude Code installation, your first successful conversation, and the mental clarity to know exactly what this tool can (and can't) do for your income.",
  },
  {
    id: "01",
    number: 1,
    title: "Talking to Claude like a pro",
    goal: "Stop prompting like a ChatGPT user, start prompting like someone who ships.",
    hook: "The mental model + four-part prompts. Most of your edge starts here.",
    accent: A("01"),
    accentVar: "--mod-01",
    icon: "◇",
    outcome: "The four-part prompt structure memorized, 10 go-to patterns you'll use daily, and the instinct to show rather than tell when instructing Claude.",
  },
  {
    id: "02",
    number: 2,
    title: "Claude Code: your money maker",
    goal: "Get comfortable letting Claude write, edit, and run code on your computer.",
    hook: "The actual tool. The reason this course beats a ChatGPT-based one.",
    accent: A("02"),
    accentVar: "--mod-02",
    icon: "▲",
    outcome: "Fluency in the terminal, a working CLAUDE.md file for your first project, and the confidence to let Claude edit files, run commands, and commit code on your machine.",
  },
  {
    id: "03",
    number: 3,
    title: "Claude Maxxing: the unfair advantage",
    goal: "Install the stack that 10x's your output. Skills, MCPs, autonomous loops.",
    hook: "What separates Claude users from Claude operators.",
    accent: A("03"),
    accentVar: "--mod-03",
    icon: "◈",
    outcome: "A local skills library, at least one MCP server running, and experience with the Ralph autonomous-loop pattern that lets Claude work while you sleep.",
  },
  {
    id: "04",
    number: 4,
    title: "Building real things",
    goal: "Build 5 portfolio projects you can re-deliver for clients. Each = a service you can sell.",
    hook: "The bootcamp. By the end you have 5 things in your portfolio that pay.",
    accent: A("04"),
    accentVar: "--mod-04",
    icon: "◉",
    outcome: "Five portfolio projects you can demo or re-deliver: a landing page, a scraper-to-report pipeline, a Zapier replacement, a Chrome extension, and a niche chatbot.",
  },
  {
    id: "05",
    number: 5,
    title: "Upwork: the marketplace mechanics",
    goal: "Stop guessing. Understand the platform like a strategist, not a hopeful applicant.",
    hook: "Niche, profile, pricing, what to apply to (and not).",
    accent: A("05"),
    accentVar: "--mod-05",
    icon: "◆",
    outcome: "A polished Upwork profile in your chosen niche, a pricing framework you can defend, and a shortlist of 10 job types you'll apply to (and the ones you'll ignore).",
  },
  {
    id: "06",
    number: 6,
    title: "The scout agent",
    goal: "Build an autonomous Claude agent that scouts Upwork for you every morning.",
    hook: "The 30-minute-day routine. Daily digest, pre-drafted proposals, your inbox by 7am.",
    accent: A("06"),
    accentVar: "--mod-06",
    icon: "✕",
    outcome: "A working scout agent that runs on a cron schedule, filters Upwork RSS feeds, and emails you a daily digest with pre-drafted proposals ready to personalize.",
  },
  {
    id: "07",
    number: 7,
    title: "Delivering for 5-star reviews",
    goal: "Take a paid job, deliver it cleanly, turn one client into three referrals.",
    hook: "Scoping → SOW → build → QA → Loom → review → retainer.",
    accent: A("07"),
    accentVar: "--mod-07",
    icon: "$",
    outcome: "A repeatable delivery workflow: scoping call template, SOW doc, QA checklist, Loom walkthrough script, and the review-request timing that actually works.",
  },
  {
    id: "08",
    number: 8,
    title: "Scaling",
    goal: "From freelancer to operator. Productize, retain, diversify, raise rates.",
    hook: "What the second year looks like.",
    accent: A("08"),
    accentVar: "--mod-08",
    icon: "▣",
    outcome: "A productized service offer, a retainer pitch template, a rate-raising script, and a diversification plan so you're not dependent on a single platform.",
  },
  {
    id: "09",
    number: 9,
    title: "Continuing education",
    goal: "Stay current without doomscrolling. Monthly tune-up. Know when to pivot.",
    hook: "Maintenance and the long game.",
    accent: A("09"),
    accentVar: "--mod-09",
    icon: "△",
    outcome: "A monthly maintenance checklist, curated information sources that don't waste your time, and the criteria for knowing when to pivot from freelancing to product.",
  },
];

export function moduleById(id: string): ModuleTheme | undefined {
  return MODULES.find((m) => m.id === id);
}

export function moduleByNumber(n: number): ModuleTheme | undefined {
  return MODULES.find((m) => m.number === n);
}
