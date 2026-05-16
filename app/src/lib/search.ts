import MiniSearch from "minisearch";
import { LESSONS, type Lesson } from "../data/lessons";
import { MODULES } from "../data/modules";

export interface SearchDoc {
  id: string;
  slug: string;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  number: string;
  title: string;
  hook: string;
  body: string;
  sections: string;
}

const MODULE_INDEX: Record<string, { number: number; title: string }> = Object.fromEntries(
  MODULES.map((m) => [m.id, { number: m.number, title: m.title }])
);

function buildDocs(): SearchDoc[] {
  return LESSONS.map((l: Lesson) => {
    const mod = MODULE_INDEX[l.moduleId] ?? { number: 0, title: "" };
    return {
      id: l.slug,
      slug: l.slug,
      moduleId: l.moduleId,
      moduleNumber: mod.number,
      moduleTitle: mod.title,
      number: l.number,
      title: l.title,
      hook: l.hook ?? "",
      body: l.body,
      sections: l.sections.map((s) => s.title).join(" · "),
    };
  });
}

let _engine: MiniSearch<SearchDoc> | null = null;
let _docs: SearchDoc[] | null = null;

function getEngine(): MiniSearch<SearchDoc> {
  if (_engine) return _engine;
  _docs = buildDocs();
  _engine = new MiniSearch<SearchDoc>({
    fields: ["title", "hook", "sections", "body", "moduleTitle"],
    storeFields: ["slug", "title", "hook", "number", "moduleId", "moduleNumber", "moduleTitle"],
    searchOptions: {
      boost: { title: 4, hook: 2, sections: 1.5, moduleTitle: 0.5 },
      prefix: true,
      fuzzy: 0.2,
    },
  });
  _engine.addAll(_docs);
  return _engine;
}

export interface SearchHit {
  slug: string;
  title: string;
  hook: string;
  number: string;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  score: number;
  snippet?: string;
}

export function searchLessons(query: string, limit = 12): SearchHit[] {
  const q = query.trim();
  if (!q) return [];
  const engine = getEngine();
  const results = engine.search(q, { combineWith: "AND" });
  return results.slice(0, limit).map((r) => {
    const doc = _docs?.find((d) => d.id === r.id);
    return {
      slug: String(r.slug),
      title: String(r.title),
      hook: String(r.hook ?? ""),
      number: String(r.number),
      moduleId: String(r.moduleId),
      moduleNumber: Number(r.moduleNumber),
      moduleTitle: String(r.moduleTitle),
      score: r.score,
      snippet: doc ? makeSnippet(doc.body, q) : undefined,
    };
  });
}

function makeSnippet(body: string, query: string): string | undefined {
  const lower = body.toLowerCase();
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length > 2);
  let bestIdx = -1;
  for (const t of terms) {
    const i = lower.indexOf(t);
    if (i !== -1 && (bestIdx === -1 || i < bestIdx)) bestIdx = i;
  }
  if (bestIdx === -1) return undefined;
  const start = Math.max(0, bestIdx - 60);
  const end = Math.min(body.length, bestIdx + 140);
  let snippet = body.slice(start, end).replace(/\s+/g, " ").trim();
  if (start > 0) snippet = "…" + snippet;
  if (end < body.length) snippet = snippet + "…";
  return snippet;
}
