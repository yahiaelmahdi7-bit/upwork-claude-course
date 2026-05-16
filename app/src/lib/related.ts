import { LESSONS, lessonBySlug, type Lesson } from "../data/lessons";

const SLUG_LINK_RE = /\[([^\]]+)\]\((\d{2}-\d{2}-[a-z0-9-]+)\.md(?:#[^)]*)?\)/g;

export interface RelatedItem {
  slug: string;
  title: string;
  number: string;
  reason: "cross-ref" | "module-sibling" | "topic";
  /** Anchor text from the markdown link, if the relation is a cross-ref. */
  via?: string;
}

function extractCrossRefs(body: string): Array<{ slug: string; anchor: string }> {
  const out: Array<{ slug: string; anchor: string }> = [];
  const seen = new Set<string>();
  let m: RegExpExecArray | null;
  SLUG_LINK_RE.lastIndex = 0;
  while ((m = SLUG_LINK_RE.exec(body)) !== null) {
    const anchor = m[1];
    const slug = m[2];
    if (seen.has(slug)) continue;
    seen.add(slug);
    out.push({ anchor, slug });
  }
  return out;
}

const STOPWORDS = new Set([
  "the","a","an","and","or","but","if","then","else","of","to","for","with","on","in","at","by",
  "is","are","was","were","be","been","being","this","that","these","those","it","its","i","you",
  "we","they","he","she","what","when","where","why","how","not","no","so","as","do","does","did",
  "have","has","had","can","will","would","should","could","may","might","just","about","into",
  "from","over","under","up","down","out","than","also","more","most","one","two","three","claude",
  "your","my","our","their","his","her","them","there","very","really","like","using","use","via",
]);

function keywordsOf(text: string): Set<string> {
  const words = text.toLowerCase().match(/[a-z][a-z0-9-]{2,}/g) ?? [];
  const out = new Set<string>();
  for (const w of words) {
    if (STOPWORDS.has(w)) continue;
    if (w.length < 4) continue;
    out.add(w);
  }
  return out;
}

function topicScore(a: Lesson, b: Lesson): number {
  const aw = keywordsOf(a.title + " " + a.hook);
  const bw = keywordsOf(b.title + " " + b.hook);
  let shared = 0;
  for (const w of aw) if (bw.has(w)) shared++;
  return shared;
}

export function relatedLessons(slug: string, limit = 4): RelatedItem[] {
  const current = lessonBySlug(slug);
  if (!current) return [];

  const out: RelatedItem[] = [];
  const taken = new Set<string>([slug]);

  // 1. Explicit cross-refs from the lesson body — strongest signal.
  for (const { slug: targetSlug, anchor } of extractCrossRefs(current.body)) {
    if (taken.has(targetSlug)) continue;
    const target = lessonBySlug(targetSlug);
    if (!target) continue;
    out.push({
      slug: target.slug,
      title: target.title,
      number: target.number,
      reason: "cross-ref",
      via: anchor,
    });
    taken.add(target.slug);
    if (out.length >= limit) return out;
  }

  // 2. Topic-matched lessons from other modules — keyword overlap on title + hook.
  const topicCandidates = LESSONS.filter((l) => !taken.has(l.slug) && l.moduleId !== current.moduleId)
    .map((l) => ({ lesson: l, score: topicScore(current, l) }))
    .filter((c) => c.score >= 2)
    .sort((a, b) => b.score - a.score);

  for (const { lesson } of topicCandidates) {
    if (out.length >= limit) break;
    out.push({
      slug: lesson.slug,
      title: lesson.title,
      number: lesson.number,
      reason: "topic",
    });
    taken.add(lesson.slug);
  }

  // 3. Same-module siblings (not the immediate prev/next) as a final fallback.
  if (out.length < limit) {
    const siblings = LESSONS.filter((l) => l.moduleId === current.moduleId && !taken.has(l.slug));
    for (const sib of siblings) {
      if (out.length >= limit) break;
      out.push({
        slug: sib.slug,
        title: sib.title,
        number: sib.number,
        reason: "module-sibling",
      });
      taken.add(sib.slug);
    }
  }

  return out;
}
