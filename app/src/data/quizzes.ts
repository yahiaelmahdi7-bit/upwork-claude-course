// Quiz data for all 61 lessons.
//
// Two formats:
// - FreeRecall: reader thinks, reveals prompt, self-marks (default for conceptual lessons)
// - MCQ: multiple choice with one correct answer (for factual checks)
//
// If a lesson slug is not in QUIZZES, the Quiz component falls back to
// the questions parsed from the lesson's "## Check yourself" section.

export type QuestionFormat = "recall" | "mcq";

export interface RecallQuestion {
  format: "recall";
  prompt: string;
}

export interface McqQuestion {
  format: "mcq";
  prompt: string;
  choices: string[];
  correctIndex: number;
}

export type QuizQuestion = RecallQuestion | McqQuestion;

export interface LessonQuiz {
  questions: QuizQuestion[];
}

/**
 * Quiz overrides / supplements for lessons.
 * Key = lesson slug (e.g. "01-04-ten-prompt-patterns")
 *
 * For lessons not listed here, Quiz.tsx uses the questions parsed from markdown.
 */
export const QUIZZES: Record<string, LessonQuiz> = {
  // Module 00: Onboarding
  "00-01-why-this-course": {
    questions: [
      { format: "recall", prompt: "What's the core thesis of this course about how to use AI for income?" },
      { format: "recall", prompt: "Why does the course emphasize Claude Code specifically over chat-based AI?" },
    ],
  },
  "00-02-chatgpt-vs-claude-vs-claude-code": {
    questions: [
      { format: "mcq", prompt: "What's the key difference between Claude chat and Claude Code?", choices: ["Claude Code has a bigger context window", "Claude Code can read/write files and run commands", "Claude Code is free", "Claude Code only works on macOS"], correctIndex: 1 },
      { format: "recall", prompt: "Why does Claude Code matter for freelancers specifically?" },
    ],
  },
  "00-03-the-money-math": {
    questions: [
      { format: "recall", prompt: "What's the 10x leverage thesis in the money math?" },
      { format: "mcq", prompt: "If a $500 project takes 50 hours manually but 5 hours with Claude Code, what's your effective hourly rate?", choices: ["$10/hr", "$50/hr", "$100/hr", "$500/hr"], correctIndex: 2 },
    ],
  },
  "00-04-accounts-and-costs": {
    questions: [
      { format: "mcq", prompt: "Which subscription tier gives you access to Claude Code?", choices: ["Free tier", "Claude Pro ($20/mo)", "Claude Max ($100/mo)", "Both Pro and Max"], correctIndex: 3 },
      { format: "recall", prompt: "What does the 'context window' refer to and why does it matter?" },
    ],
  },
  "00-05-install-claude-code": {
    questions: [
      { format: "mcq", prompt: "What command installs Claude Code?", choices: ["brew install claude-code", "npm install -g claude-code", "npm install -g @anthropic-ai/claude-code", "pip install claude-code"], correctIndex: 2 },
      { format: "recall", prompt: "What should you do after installation to verify it's working?" },
    ],
  },
  "00-06-first-conversation": {
    questions: [
      { format: "recall", prompt: "What's the first thing you should do before starting a conversation with Claude Code?" },
      { format: "recall", prompt: "Why is working in a git repository recommended?" },
    ],
  },

  // Module 01: Core Skills
  "01-01-mental-model": {
    questions: [
      { format: "recall", prompt: "What's the key mental model for thinking about Claude — assistant, tool, or junior employee?" },
      { format: "recall", prompt: "Why does treating Claude as a 'junior employee' change how you prompt it?" },
    ],
  },
  "01-02-prompt-anatomy": {
    questions: [
      { format: "recall", prompt: "What are the four parts of the CRTF framework?" },
      { format: "mcq", prompt: "In CRTF, what does the 'T' stand for?", choices: ["Task", "Target", "Type", "Tone"], correctIndex: 0 },
    ],
  },
  "01-03-examples-over-instructions": {
    questions: [
      { format: "recall", prompt: "Why do examples work better than lengthy instructions?" },
      { format: "recall", prompt: "What's the 'one good example' rule?" },
    ],
  },
  "01-04-ten-prompt-patterns": {
    questions: [
      { format: "recall", prompt: "Name at least 5 of the 10 prompt patterns." },
      { format: "mcq", prompt: "Which pattern should you use when you want Claude to find holes in your plan?", choices: ["The Specification", "The Critique", "The Plan", "The Estimator"], correctIndex: 1 },
      { format: "recall", prompt: "What's the difference between The Critique and The Devil's Advocate patterns?" },
    ],
  },
  "01-05-beginner-mistakes": {
    questions: [
      { format: "recall", prompt: "What's the biggest mistake beginners make with Claude?" },
      { format: "recall", prompt: "Why is 'prompting in public' a trap?" },
    ],
  },

  // Module 02: Claude Code Fundamentals
  "02-01-what-is-claude-code": {
    questions: [
      { format: "recall", prompt: "What makes Claude Code different from a regular code editor?" },
      { format: "recall", prompt: "What three things can Claude Code do that Claude chat cannot?" },
    ],
  },
  "02-02-terminal-survival": {
    questions: [
      { format: "mcq", prompt: "What command shows your current directory?", choices: ["dir", "pwd", "cd", "ls"], correctIndex: 1 },
      { format: "recall", prompt: "What's the difference between cd, ls, and pwd?" },
    ],
  },
  "02-03-files-and-projects": {
    questions: [
      { format: "recall", prompt: "Where should you start Claude Code to give it the right context?" },
      { format: "recall", prompt: "Why is project structure important for Claude Code?" },
    ],
  },
  "02-04-claude-md": {
    questions: [
      { format: "recall", prompt: "What is CLAUDE.md and where does it go?" },
      { format: "recall", prompt: "What should you put in CLAUDE.md?" },
    ],
  },
  "02-05-permission-modes": {
    questions: [
      { format: "mcq", prompt: "Which permission mode lets Claude run commands without asking?", choices: ["Plan mode", "Ask mode", "Yolo mode", "Auto mode"], correctIndex: 2 },
      { format: "recall", prompt: "When should you NOT use yolo mode?" },
    ],
  },
  "02-06-git-basics": {
    questions: [
      { format: "mcq", prompt: "What command creates a new git commit?", choices: ["git save", "git push", "git commit", "git add"], correctIndex: 2 },
      { format: "recall", prompt: "Why does working with git matter when using Claude Code?" },
    ],
  },
  "02-07-reading-errors": {
    questions: [
      { format: "recall", prompt: "What's the right way to share an error with Claude?" },
      { format: "recall", prompt: "What information should you include besides the error message?" },
    ],
  },
  "02-08-first-real-build": {
    questions: [
      { format: "recall", prompt: "What's the first thing you should do before building something with Claude Code?" },
      { format: "recall", prompt: "How do you know when a build is 'done'?" },
    ],
  },

  // Module 03: Claude-Maxxing
  "03-01-what-is-claude-maxxing": {
    questions: [
      { format: "recall", prompt: "What does 'claude-maxxing' mean?" },
      { format: "recall", prompt: "What's the goal of claude-maxxing techniques?" },
    ],
  },
  "03-02-skills": {
    questions: [
      { format: "recall", prompt: "What is a Claude Code skill?" },
      { format: "recall", prompt: "How are skills different from regular prompts?" },
    ],
  },
  "03-03-installing-skills": {
    questions: [
      { format: "mcq", prompt: "Where are global skills installed?", choices: ["~/.claude/skills/", "~/.claude-code/skills/", "/usr/local/claude/skills/", "./skills/"], correctIndex: 0 },
      { format: "recall", prompt: "What's the difference between global and project skills?" },
    ],
  },
  "03-04-mcps": {
    questions: [
      { format: "recall", prompt: "What is an MCP server?" },
      { format: "recall", prompt: "Name two things MCP servers can connect Claude to." },
    ],
  },
  "03-05-ralph-pattern": {
    questions: [
      { format: "recall", prompt: "What is the Ralph pattern and what problem does it solve?" },
      { format: "recall", prompt: "What are the key files in a Ralph setup?" },
    ],
  },
  "03-06-cove": {
    questions: [
      { format: "recall", prompt: "What is Cove and when would you use it?" },
      { format: "recall", prompt: "How does Cove differ from regular Claude Code?" },
    ],
  },
  "03-07-writing-your-own-skill": {
    questions: [
      { format: "recall", prompt: "What's the anatomy of a skill file?" },
      { format: "recall", prompt: "When should you write a custom skill vs. using a prompt?" },
    ],
  },

  // Module 04: Project Recipes
  "04-01-project-landing-page": {
    questions: [
      { format: "recall", prompt: "What's the fastest way to get a landing page live with Claude Code?" },
      { format: "recall", prompt: "What should you specify upfront to avoid iteration loops?" },
    ],
  },
  "04-02-project-scraper-report": {
    questions: [
      { format: "recall", prompt: "What are the key components of a web scraper project?" },
      { format: "recall", prompt: "How do you handle sites that block scrapers?" },
    ],
  },
  "04-03-project-zapier-killer": {
    questions: [
      { format: "recall", prompt: "Why might you build a custom automation instead of using Zapier?" },
      { format: "recall", prompt: "What's the typical architecture of a 'Zapier killer' automation?" },
    ],
  },
  "04-04-project-chrome-extension": {
    questions: [
      { format: "recall", prompt: "What files does every Chrome extension need?" },
      { format: "mcq", prompt: "What file defines a Chrome extension's permissions and metadata?", choices: ["config.json", "manifest.json", "package.json", "extension.json"], correctIndex: 1 },
    ],
  },
  "04-05-project-niche-chatbot": {
    questions: [
      { format: "recall", prompt: "What makes a chatbot 'niche' vs. generic?" },
      { format: "recall", prompt: "Where should the chatbot's knowledge come from?" },
    ],
  },
  "04-06-packaging-projects": {
    questions: [
      { format: "recall", prompt: "What should you include when packaging a project for a client?" },
      { format: "recall", prompt: "Why does documentation matter for handoff?" },
    ],
  },

  // Module 05: Upwork Fundamentals
  "05-01-upwork-mental-model": {
    questions: [
      { format: "recall", prompt: "What's the key mental model for understanding how Upwork works?" },
      { format: "recall", prompt: "What do clients actually care about when hiring?" },
    ],
  },
  "05-02-profile-that-converts": {
    questions: [
      { format: "recall", prompt: "What's the most important part of your Upwork profile?" },
      { format: "recall", prompt: "What mistake do most freelancers make in their profile headline?" },
    ],
  },
  "05-03-niche-selection": {
    questions: [
      { format: "recall", prompt: "Why is niching down important on Upwork?" },
      { format: "recall", prompt: "How do you find a good niche?" },
    ],
  },
  "05-04-reading-job-posts": {
    questions: [
      { format: "recall", prompt: "What signals in a job post suggest a good client?" },
      { format: "recall", prompt: "What red flags should make you skip a job post?" },
    ],
  },
  "05-05-pricing": {
    questions: [
      { format: "recall", prompt: "When should you charge hourly vs. fixed-price?" },
      { format: "recall", prompt: "How do you price a fixed-price project?" },
    ],
  },
  "05-06-first-five-jobs": {
    questions: [
      { format: "recall", prompt: "What's the strategy for landing your first five jobs?" },
      { format: "recall", prompt: "Why are the first five jobs different from job six onward?" },
    ],
  },
  "05-07-connects-and-boosts": {
    questions: [
      { format: "mcq", prompt: "What are Upwork connects?", choices: ["Your network contacts", "Currency for applying to jobs", "Client connections", "API integrations"], correctIndex: 1 },
      { format: "recall", prompt: "When is it worth using a boost?" },
    ],
  },

  // Module 06: Scout Agent
  "06-01-why-scout-agent": {
    questions: [
      { format: "recall", prompt: "What problem does the scout agent solve?" },
      { format: "recall", prompt: "How much time can the scout agent save per day?" },
    ],
  },
  "06-02-upwork-feeds": {
    questions: [
      { format: "recall", prompt: "How do Upwork RSS feeds work?" },
      { format: "recall", prompt: "What information does a job feed include?" },
    ],
  },
  "06-03-scout-design": {
    questions: [
      { format: "recall", prompt: "What are the key components of the scout agent design?" },
      { format: "recall", prompt: "How does the scout decide which jobs to surface?" },
    ],
  },
  "06-04-building-the-scout": {
    questions: [
      { format: "recall", prompt: "What's the first step in building the scout?" },
      { format: "recall", prompt: "What tools does the scout use?" },
    ],
  },
  "06-05-scheduling-the-scout": {
    questions: [
      { format: "recall", prompt: "How do you schedule the scout to run automatically?" },
      { format: "recall", prompt: "What's a good schedule for the scout?" },
    ],
  },
  "06-06-proposal-generator-skill": {
    questions: [
      { format: "recall", prompt: "What does the proposal generator skill do?" },
      { format: "recall", prompt: "What inputs does it need to generate a good proposal?" },
    ],
  },
  "06-07-daily-routine": {
    questions: [
      { format: "recall", prompt: "What does a typical daily routine with the scout look like?" },
      { format: "recall", prompt: "How much time should you spend on proposals each day?" },
    ],
  },

  // Module 07: Delivery
  "07-01-scoping-call": {
    questions: [
      { format: "recall", prompt: "What's the goal of a scoping call?" },
      { format: "recall", prompt: "What questions should you always ask?" },
    ],
  },
  "07-02-sow": {
    questions: [
      { format: "recall", prompt: "What should a Statement of Work include?" },
      { format: "recall", prompt: "Why does a written SOW protect both parties?" },
    ],
  },
  "07-03-building-fast-safely": {
    questions: [
      { format: "recall", prompt: "How do you build fast without breaking things?" },
      { format: "recall", prompt: "What's the role of git in safe, fast building?" },
    ],
  },
  "07-04-qa-checklist": {
    questions: [
      { format: "recall", prompt: "What should be on your QA checklist before delivery?" },
      { format: "recall", prompt: "Why is QA your responsibility, not the client's?" },
    ],
  },
  "07-05-loom-walkthroughs": {
    questions: [
      { format: "recall", prompt: "Why are Loom walkthroughs valuable for clients?" },
      { format: "recall", prompt: "What should you cover in a delivery walkthrough?" },
    ],
  },
  "07-06-review-and-referral": {
    questions: [
      { format: "recall", prompt: "When should you ask for a review?" },
      { format: "recall", prompt: "How do you ask for referrals without being pushy?" },
    ],
  },

  // Module 08: Scaling
  "08-01-freelancer-to-operator": {
    questions: [
      { format: "recall", prompt: "What's the difference between a freelancer and an operator?" },
      { format: "recall", prompt: "When should you make the transition?" },
    ],
  },
  "08-02-productizing": {
    questions: [
      { format: "recall", prompt: "What does it mean to productize a service?" },
      { format: "recall", prompt: "What's the benefit of productized services?" },
    ],
  },
  "08-03-retainers": {
    questions: [
      { format: "recall", prompt: "What makes a good retainer arrangement?" },
      { format: "recall", prompt: "How do you pitch a retainer to a client?" },
    ],
  },
  "08-04-raising-rates": {
    questions: [
      { format: "recall", prompt: "When is the right time to raise rates?" },
      { format: "recall", prompt: "How do you communicate a rate increase to existing clients?" },
    ],
  },
  "08-05-diversifying": {
    questions: [
      { format: "recall", prompt: "What are the risks of depending on one platform?" },
      { format: "recall", prompt: "How do you diversify income streams?" },
    ],
  },
  "08-06-tax-and-contracts": {
    questions: [
      { format: "recall", prompt: "What's the basic tax setup for freelancers?" },
      { format: "recall", prompt: "Why do contracts matter even for small jobs?" },
    ],
  },

  // Module 09: Staying Current
  "09-01-staying-current": {
    questions: [
      { format: "recall", prompt: "How do you stay current with AI developments?" },
      { format: "recall", prompt: "What sources are worth following?" },
    ],
  },
  "09-02-monthly-tuneup": {
    questions: [
      { format: "recall", prompt: "What should you review in a monthly tuneup?" },
      { format: "recall", prompt: "How do you update your skills and tools?" },
    ],
  },
  "09-03-when-to-build-product": {
    questions: [
      { format: "recall", prompt: "When is the right time to build a product?" },
      { format: "recall", prompt: "What are the tradeoffs between services and products?" },
    ],
  },
};

/**
 * Get quiz questions for a lesson.
 * Returns from QUIZZES if defined, otherwise converts lesson.quiz strings to recall format.
 */
export function getQuizQuestions(
  slug: string,
  fallbackQuestions: string[]
): QuizQuestion[] {
  const override = QUIZZES[slug];
  if (override) return override.questions;

  // Convert markdown-parsed questions to free-recall format
  return fallbackQuestions.map((prompt) => ({
    format: "recall" as const,
    prompt,
  }));
}
