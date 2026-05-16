import { Link } from "react-router-dom";
import { useMemo } from "react";
import { relatedLessons, type RelatedItem } from "../lib/related";
import { moduleById } from "../data/modules";
import { lessonBySlug } from "../data/lessons";

const REASON_LABEL: Record<RelatedItem["reason"], string> = {
  "cross-ref": "Referenced in this lesson",
  topic: "Related topic",
  "module-sibling": "Same module",
};

interface RelatedLessonsProps {
  slug: string;
  accent: string;
}

export function RelatedLessons({ slug, accent }: RelatedLessonsProps) {
  const items = useMemo(() => relatedLessons(slug, 4), [slug]);
  if (items.length === 0) return null;

  return (
    <section
      className="mt-14 pt-8"
      style={{ borderTop: "1px solid var(--border)" }}
      aria-label="Related lessons"
    >
      <div className="label-mono mb-4" style={{ color: accent }}>
        Keep going · or revisit
      </div>
      <ul className="grid sm:grid-cols-2 gap-3">
        {items.map((it) => {
          const lesson = lessonBySlug(it.slug);
          const mod = lesson ? moduleById(lesson.moduleId) : null;
          const itemAccent = mod?.accent ?? accent;
          return (
            <li key={it.slug}>
              <Link
                to={`/lesson/${it.slug}`}
                className="block rounded-xl p-4 h-full transition-colors hover:bg-[var(--secondary)]"
                style={{ border: "1px solid var(--border)" }}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className="label-mono tabular-nums"
                    style={{ color: itemAccent }}
                  >
                    {it.number}
                  </span>
                  <span className="label-mono">{REASON_LABEL[it.reason]}</span>
                </div>
                <div className="mt-1.5 font-medium leading-snug text-pretty">{it.title}</div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
