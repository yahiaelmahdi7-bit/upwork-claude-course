import { Link, useParams } from "react-router-dom";
import { MODULES, moduleById } from "../data/modules";
import { lessonsByModule } from "../data/lessons";
import { getCompletedLessonSlugs } from "../lib/storage";
import { readQuizConfidence } from "../data/progress";
import { hasLessonVideo } from "../data/lessonVideos";
import { useDocumentHead } from "../hooks/useDocumentHead";

export function Module() {
  const { id } = useParams<{ id: string }>();
  const m = id ? moduleById(id) : undefined;

  useDocumentHead(
    m
      ? {
          title: `Module ${m.number} — ${m.title}`,
          description: m.hook,
        }
      : null
  );

  if (!m) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h1 className="font-serif text-4xl" style={{ fontWeight: 500 }}>
          Module not found.
        </h1>
        <p className="mt-3" style={{ color: "var(--muted-foreground)" }}>
          We don&apos;t have a module with id <code>{id}</code>.
        </p>
        <Link
          to="/modules"
          className="mt-6 inline-block underline underline-offset-4"
          style={{ color: "var(--primary)" }}
        >
          All modules
        </Link>
      </div>
    );
  }

  const lessons = lessonsByModule(m.id);
  const completed = new Set(getCompletedLessonSlugs());
  const done = lessons.filter((l) => completed.has(l.slug)).length;
  const firstIncomplete = lessons.find((l) => !completed.has(l.slug));

  const quizMarks = readQuizConfidence();
  const shakyCount = Object.entries(quizMarks).filter(([k, v]) => {
    const slug = k.split("#")[0];
    return lessons.some((l) => l.slug === slug) && v === "shaky";
  }).length;

  const totalMinutes = lessons.reduce((acc, l) => acc + l.readingMinutes, 0);
  const moduleHasMedia = lessons.length > 0 && hasLessonVideo(lessons[0].slug);

  const prevModule = MODULES.find((x) => x.number === m.number - 1);
  const nextModule = MODULES.find((x) => x.number === m.number + 1);

  const allDone = done === lessons.length && lessons.length > 0;

  return (
    <article>
      {/* Module accent ribbon — subtle top border */}
      <div className="h-1 w-full" style={{ background: m.accent }} />

      <div className="mx-auto max-w-3xl px-5 py-16 sm:py-24">
        {/* Back link */}
        <Link
          to="/modules"
          className="label-mono inline-flex items-center gap-2 hover:text-[var(--foreground)] transition-colors"
        >
          ← All modules
        </Link>

        {/* Module header — large number + title */}
        <header className="mt-12 sm:mt-16">
          {/* Large decorative module number — Stripe-Press style */}
          <div
            className="font-serif text-8xl sm:text-9xl leading-none tracking-tight"
            style={{
              color: m.accent,
              fontWeight: 500,
              opacity: 0.85,
            }}
          >
            {m.number}
          </div>

          <div className="mt-4 sm:mt-6">
            <div className="label-mono">
              Module {m.number} · {lessons.length} lessons · {totalMinutes} min
              {allDone && (
                <span style={{ color: m.accent }}> · complete</span>
              )}
            </div>
            <h1
              className="font-serif text-4xl sm:text-5xl tracking-tight mt-2 text-balance"
              style={{ fontWeight: 500, lineHeight: 1.1 }}
            >
              {m.title}
            </h1>
            <p
              className="text-lg sm:text-xl mt-4 max-w-2xl leading-relaxed text-pretty"
              style={{ color: "var(--muted-foreground)" }}
            >
              {m.goal}
            </p>
          </div>

          {/* CTA row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            {firstIncomplete ? (
              <Link
                to={`/lesson/${firstIncomplete.slug}`}
                className="rounded-lg px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity tap-target"
                style={{
                  background: "var(--primary)",
                  color: "var(--primary-foreground)",
                }}
              >
                {done === 0 ? "Start module" : "Continue"}
              </Link>
            ) : (
              <Link
                to={`/lesson/${lessons[0]?.slug}`}
                className="rounded-lg px-5 py-3 text-sm font-medium border tap-target hover:bg-[var(--surface)] transition-colors"
                style={{ borderColor: "var(--border-strong)" }}
              >
                Review from start
              </Link>
            )}
            {moduleHasMedia && (
              <Link
                to={`/watch/${lessons[0].slug}`}
                className="rounded-lg px-5 py-3 text-sm font-medium border tap-target hover:bg-[var(--surface)] transition-colors"
                style={{ borderColor: "var(--border-strong)" }}
              >
                Watch overview
              </Link>
            )}
            {shakyCount > 0 && (
              <span className="label-mono" style={{ color: "var(--warning)" }}>
                {shakyCount} shaky
              </span>
            )}
          </div>
        </header>

        {/* What you'll have built — the outcome callout */}
        <section
          className="mt-16 rounded-xl p-6 sm:p-8"
          style={{
            background: `color-mix(in oklab, var(${m.accentVar}) 8%, var(--surface))`,
            border: `1px solid color-mix(in oklab, var(${m.accentVar}) 20%, var(--border))`,
          }}
        >
          <div className="label-mono mb-3" style={{ color: m.accent }}>
            What you'll have built
          </div>
          <p
            className="text-base sm:text-lg leading-relaxed"
            style={{ color: "var(--foreground)" }}
          >
            {m.outcome}
          </p>
        </section>

        {/* Lesson list */}
        <section className="mt-16">
          <h2 className="label-mono mb-6">Lessons</h2>
          <div className="flex flex-col">
            {lessons.map((l, i) => {
              const isDone = completed.has(l.slug);
              const isNext = firstIncomplete && firstIncomplete.slug === l.slug && !isDone;
              const lessonQuizMarks = Object.entries(quizMarks).filter(([k]) =>
                k.startsWith(`${l.slug}#`)
              );
              const lessonShaky = lessonQuizMarks.some(([, v]) => v === "shaky");
              return (
                <Link
                  key={l.slug}
                  to={`/lesson/${l.slug}`}
                  className="group flex items-start gap-4 py-5 px-3 -mx-3 rounded-md transition-colors"
                  style={{ borderTop: "1px solid var(--border)" }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "var(--surface)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  {/* Lesson number */}
                  <div
                    className="label-mono w-8 shrink-0 tabular-nums pt-0.5"
                    style={{ color: isDone ? m.accent : "var(--muted-foreground)" }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Lesson content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-medium text-base">{l.title}</span>
                      {isDone && (
                        <span
                          className="inline-flex items-center justify-center w-5 h-5 rounded-full text-xs"
                          style={{
                            background: `color-mix(in oklab, var(${m.accentVar}) 18%, transparent)`,
                            color: m.accent,
                          }}
                        >
                          ✓
                        </span>
                      )}
                      {lessonShaky && (
                        <span className="label-mono" style={{ color: "var(--warning)" }}>
                          shaky
                        </span>
                      )}
                      {isNext && (
                        <span className="label-mono" style={{ color: m.accent }}>
                          up next
                        </span>
                      )}
                    </div>
                    <div
                      className="text-sm mt-1"
                      style={{ color: "var(--muted-foreground)" }}
                    >
                      {l.readingMinutes} min · {l.quiz.length} quiz Qs
                    </div>
                  </div>

                  {/* Arrow */}
                  <div
                    className="pt-0.5 group-hover:text-[var(--foreground)] transition-colors shrink-0"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    →
                  </div>
                </Link>
              );
            })}
            <div style={{ borderTop: "1px solid var(--border)" }} />
          </div>
        </section>

        {/* Prev / next module navigation */}
        <nav className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {prevModule ? (
            <ModuleNavCard module={prevModule} direction="prev" />
          ) : (
            <div />
          )}
          {nextModule ? (
            <ModuleNavCard module={nextModule} direction="next" />
          ) : (
            <Link
              to="/modules"
              className="rounded-xl p-5 text-right transition-colors hover:bg-[var(--surface)]"
              style={{ border: "1px solid var(--border)" }}
            >
              <div className="label-mono">Course end →</div>
              <div className="font-medium mt-1">Back to all modules</div>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}

function ModuleNavCard({
  module: m,
  direction,
}: {
  module: typeof MODULES[number];
  direction: "prev" | "next";
}) {
  const isPrev = direction === "prev";
  return (
    <Link
      to={`/module/${m.id}`}
      className={`group rounded-xl p-5 transition-colors hover:bg-[var(--surface)] ${
        isPrev ? "text-left" : "text-right sm:col-start-2"
      }`}
      style={{ border: "1px solid var(--border)" }}
    >
      <div className="label-mono">
        {isPrev ? "← Previous module" : "Next module →"}
      </div>
      <div className="font-medium mt-1">
        <span className="tabular-nums mr-1" style={{ color: m.accent }}>
          {m.number}.
        </span>
        {m.title}
      </div>
    </Link>
  );
}
