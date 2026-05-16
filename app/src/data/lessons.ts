// Lesson loader.
//
// Uses Vite's import.meta.glob to bring all 61 lesson markdown files in at build
// time as raw strings. We parse the H1, the first paragraph (as a "subtitle"), and
// the "Check yourself" section for the quiz.

import { MODULES, type ModuleId } from "./modules";

/**
 * Stable identifiers for the section *kinds* our lessons consistently use.
 * Each section gets a different visual treatment in the reader so the lesson
 * doesn't feel like one long page of prose.
 */
export type SectionKind =
  | "objectives"     // "## What you'll learn"
  | "lesson"         // "## The lesson"
  | "build"          // "## The build step"
  | "traps"          // "## Common traps"
  | "other";         // anything else we encounter

export interface LessonSection {
  kind: SectionKind;
  /** The original H2 heading text. */
  title: string;
  /** The section body as markdown (heading stripped). */
  body: string;
}

export interface Lesson {
  /** "01-04" — module + lesson number from filename. */
  slug: string;
  /** "01" / "02" / ... — the module's two-digit id. */
  moduleId: ModuleId;
  /** "1.4" — display number used in headers. */
  number: string;
  /** Just the lesson part (4 from "1.4"). */
  lessonNumber: number;
  /** "The 10 prompt patterns you'll use 90% of the time" — extracted from the H1. */
  title: string;
  /** "Why this matters" paragraph — the lesson's hook. */
  hook: string;
  /** The full markdown body (raw, unmodified). Useful for fallback rendering. */
  body: string;
  /** Lesson body parsed into typed sections, in document order. */
  sections: LessonSection[];
  /** Estimated reading time in whole minutes (≥ 1). */
  readingMinutes: number;
  /** Approximate word count of the lesson body. */
  wordCount: number;
  /** The list of "Check yourself" questions (empty if the lesson has none). */
  quiz: string[];
}

// Eagerly load all .md files in /lessons (at the repo root).
// From this file (app/src/data/lessons.ts) the repo root is three levels up.
// `query: "?raw"` returns the text directly; `eager: true` resolves at build time.
const rawLessons = import.meta.glob("../../../lessons/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

/** Map an H2 heading to one of our known section kinds. */
function classifySection(heading: string): SectionKind {
  const h = heading.trim().toLowerCase();
  if (h.startsWith("what you'll learn")) return "objectives";
  if (h === "the lesson") return "lesson";
  if (h === "the build step") return "build";
  if (h === "common traps") return "traps";
  return "other";
}

/**
 * Walk the markdown and slice it into typed sections by H2.
 *
 * We deliberately *skip* the hero sections that the page renders itself
 * (the H1, "Why this matters", "Check yourself", and the trailing
 * "Next lesson" link) so they don't render twice.
 */
function parseSections(raw: string): LessonSection[] {
  const sections: LessonSection[] = [];

  // Split the doc on H2 boundaries while keeping the heading text.
  const headingRe = /^##\s+(.+?)\s*$/gm;
  const matches: Array<{ title: string; start: number; end: number }> = [];
  let m: RegExpExecArray | null;
  while ((m = headingRe.exec(raw)) !== null) {
    matches.push({ title: m[1], start: m.index, end: m.index + m[0].length });
  }

  for (let i = 0; i < matches.length; i++) {
    const cur = matches[i];
    const next = matches[i + 1];
    const bodyStart = cur.end;
    const bodyEnd = next ? next.start : raw.length;
    const body = raw.slice(bodyStart, bodyEnd).trim();
    const titleLower = cur.title.trim().toLowerCase();

    // Skip sections that have dedicated UI affordances elsewhere on the page.
    if (titleLower.startsWith("why this matters")) continue;
    if (titleLower === "check yourself") continue;
    if (titleLower === "next lesson") continue;

    sections.push({
      kind: classifySection(cur.title),
      title: cur.title.trim(),
      body,
    });
  }
  return sections;
}

/** Strip markdown syntax for a rough word count. Code blocks excluded. */
function approxWordCount(raw: string): number {
  const cleaned = raw
    // Drop fenced code blocks — code shouldn't count toward "reading time."
    .replace(/```[\s\S]*?```/g, " ")
    // Drop inline code, links, bold/italic markers, headings.
    .replace(/`[^`]*`/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[*_#>\-]/g, " ");
  const words = cleaned.split(/\s+/).filter(Boolean);
  return words.length;
}

function parseLesson(filePath: string, raw: string): Lesson {
  // Filename pattern: ".../lessons/01-04-ten-prompt-patterns.md"
  const filename = filePath.split("/").pop()!;
  const slug = filename.replace(/\.md$/, "");

  // First two segments of the filename are <moduleId>-<lessonNumber>-<rest>.
  const [modPart, lessonPart] = slug.split("-");
  const moduleId = modPart as ModuleId;
  const lessonNumber = parseInt(lessonPart, 10);
  const moduleNumber = parseInt(modPart, 10);
  const number = `${moduleNumber}.${lessonNumber}`;

  // Extract H1 title: first line starting with "# ", drop the leading "<num> — "
  const h1Match = raw.match(/^#\s+(.+?)\s*$/m);
  const rawTitle = h1Match ? h1Match[1] : slug;
  const titleNoNumber = rawTitle.replace(/^\d+\.\d+\s+[—-]\s+/, "");

  // Extract the first paragraph after "## Why this matters" as the hook.
  const hookMatch = raw.match(/##\s+Why this matters[^\n]*\n+([\s\S]+?)(?=\n##\s+|$)/);
  const hook = hookMatch ? hookMatch[1].trim().split(/\n\n/)[0].trim() : "";

  // Extract quiz: "## Check yourself" section, numbered list.
  const quizMatch = raw.match(/##\s+Check yourself\s*\n+([\s\S]+?)(?=\n##\s+|$)/);
  const quiz: string[] = [];
  if (quizMatch) {
    const lines = quizMatch[1].split("\n");
    for (const line of lines) {
      const m = line.match(/^\s*\d+\.\s+(.+?)\s*$/);
      if (m) quiz.push(m[1]);
    }
  }

  const sections = parseSections(raw);
  const wordCount = approxWordCount(raw);
  // 230 wpm is a comfortable mid-pace reading speed.
  const readingMinutes = Math.max(1, Math.round(wordCount / 230));

  return {
    slug,
    moduleId,
    number,
    lessonNumber,
    title: titleNoNumber,
    hook,
    body: raw,
    sections,
    readingMinutes,
    wordCount,
    quiz,
  };
}

export const LESSONS: Lesson[] = Object.entries(rawLessons)
  .map(([path, raw]) => parseLesson(path, raw))
  .sort((a, b) => a.slug.localeCompare(b.slug));

export function lessonsByModule(moduleId: ModuleId): Lesson[] {
  return LESSONS.filter((l) => l.moduleId === moduleId);
}

export function lessonBySlug(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

/** Next lesson in course order (across modules). */
export function nextLesson(slug: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  return i >= 0 && i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined;
}

/** Previous lesson in course order. */
export function previousLesson(slug: string): Lesson | undefined {
  const i = LESSONS.findIndex((l) => l.slug === slug);
  return i > 0 ? LESSONS[i - 1] : undefined;
}

export function totalLessonCount(): number {
  return LESSONS.length;
}

export function moduleLessonCount(moduleId: ModuleId): number {
  return lessonsByModule(moduleId).length;
}

// Ensure MODULES is referenced so it doesn't get tree-shaken in a way that breaks
// downstream consumers in dev mode.
void MODULES;
