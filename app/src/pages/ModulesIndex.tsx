import { Link } from "react-router-dom";
import { MODULES } from "../data/modules";
import { lessonsByModule } from "../data/lessons";
import { getCompletedLessonSlugs } from "../lib/storage";
import { useDocumentHead } from "../hooks/useDocumentHead";

export function ModulesIndex() {
  const completed = new Set(getCompletedLessonSlugs());

  useDocumentHead({
    title: "All modules",
    description: "Browse all 10 modules and 61 lessons in the Zero to Upwork Income course.",
  });

  return (
    <div className="mx-auto max-w-5xl px-5 py-16">
      <div className="label-mono mb-4">10 modules · 61 lessons</div>
      <h1 className="font-serif text-5xl tracking-tight mb-3" style={{ fontWeight: 500 }}>
        The full syllabus.
      </h1>
      <p
        className="max-w-2xl text-lg leading-relaxed"
        style={{ color: "var(--muted-foreground)" }}
      >
        Pick anywhere. The course is linear if you want it to be, but every module stands on its own.
      </p>

      <div className="mt-12 flex flex-col gap-4">
        {MODULES.map((m) => {
          const lessons = lessonsByModule(m.id);
          const done = lessons.filter((l) => completed.has(l.slug)).length;
          const pct = lessons.length ? Math.round((done / lessons.length) * 100) : 0;
          return (
            <Link
              key={m.id}
              to={`/module/${m.id}`}
              className="group rounded-2xl p-6 transition-colors"
              style={{ border: "1px solid var(--border)", background: "var(--card)" }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div className="flex items-start gap-5">
                <div
                  className="grid h-14 w-14 shrink-0 place-items-center rounded-xl font-serif text-2xl"
                  style={{
                    background: `color-mix(in oklab, var(${m.accentVar}) 18%, transparent)`,
                    color: m.accent,
                    fontWeight: 500,
                  }}
                >
                  {m.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="label-mono">Module {m.number}</div>
                    <div className="label-mono">{lessons.length} lessons</div>
                    {done > 0 && (
                      <div className="label-mono" style={{ color: m.accent }}>
                        {done} done
                      </div>
                    )}
                  </div>
                  <h2 className="font-serif text-2xl mt-1" style={{ fontWeight: 500 }}>
                    {m.title}
                  </h2>
                  <p className="mt-1" style={{ color: "var(--muted-foreground)" }}>
                    {m.hook}
                  </p>
                  <div
                    className="mt-4 h-1 w-full rounded-full overflow-hidden"
                    style={{ background: "var(--secondary)" }}
                  >
                    <div
                      className="h-full transition-all"
                      style={{ width: `${pct}%`, background: m.accent }}
                    />
                  </div>
                </div>
                <div className="mt-1" style={{ color: "var(--muted-foreground)" }}>→</div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
