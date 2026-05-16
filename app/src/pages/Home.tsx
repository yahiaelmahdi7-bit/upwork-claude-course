import { Link } from "react-router-dom";
import { MODULES } from "../data/modules";
import { LESSONS, totalLessonCount } from "../data/lessons";
import { getCompletedLessonSlugs } from "../lib/storage";
import { useDocumentHead } from "../hooks/useDocumentHead";

export function Home() {
  useDocumentHead({
    title: "From Zero to Upwork Income — Claude Edition",
    description: "A 61-lesson interactive course on using Claude as your unfair advantage on Upwork. Free, no signup, progress lives in your browser.",
  });

  const completedSlugs = getCompletedLessonSlugs();
  const completedSet = new Set(completedSlugs);
  const total = totalLessonCount();
  const done = completedSlugs.length;
  const startLesson = LESSONS.find((l) => !completedSet.has(l.slug)) ?? LESSONS[0];
  const startedAlready = done > 0;

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-6xl px-5 py-20 sm:py-28">
          <div className="label-mono mb-6">Free · No signup · 10 modules · 61 lessons</div>
          <h1 className="font-serif text-5xl sm:text-7xl leading-[1.02] tracking-tight max-w-4xl text-balance"
              style={{ fontWeight: 500 }}>
            Earn freelance income on Upwork.
            <span className="block" style={{ color: "var(--muted-foreground)" }}>
              With Claude doing the heavy lifting.
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-pretty"
             style={{ color: "var(--muted-foreground)" }}>
            A no-fluff course for smart non-technical adults. The boring, repeatable workflow
            real freelancers use to land clients, deliver work that doesn&apos;t sound like AI,
            and not get scammed.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to={`/lesson/${startLesson.slug}`}
              className="rounded-lg px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              {startedAlready ? "Continue where you left off" : "Start the course"}
            </Link>
            <Link
              to="/modules"
              className="rounded-lg px-5 py-3 text-sm font-medium transition-colors hover:bg-[var(--secondary)]"
              style={{ border: "1px solid var(--border-strong)" }}
            >
              Browse modules
            </Link>
            {startedAlready && (
              <span className="text-sm ml-2" style={{ color: "var(--muted-foreground)" }}>
                {done} / {total} lessons done
              </span>
            )}
          </div>
        </div>
      </section>

      {/* What you get */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid sm:grid-cols-3 gap-10">
          {[
            {
              t: "Read at your pace",
              d: "61 short lessons. Markdown so plain you'll forget you're on a website.",
            },
            {
              t: "Active recall built in",
              d: "An honest quiz at the end of every lesson. Flashcard decks for the stuff that didn't stick.",
            },
            {
              t: "Real workflows",
              d: "Working prompts, intake docs, and code you can lift into client work today.",
            },
          ].map((f) => (
            <div
              key={f.t}
              className="pt-5"
              style={{ borderTop: "1px solid var(--border-strong)" }}
            >
              <div className="font-serif text-2xl mb-2" style={{ fontWeight: 500 }}>{f.t}</div>
              <p className="leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                {f.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Module preview */}
      <section className="border-t border-line" style={{ background: "var(--surface)" }}>
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="flex items-end justify-between mb-10">
            <h2 className="font-serif text-4xl tracking-tight" style={{ fontWeight: 500 }}>
              The 10 modules
            </h2>
            <Link
              to="/modules"
              className="text-sm hover:opacity-100 underline underline-offset-4"
              style={{ color: "var(--muted-foreground)" }}
            >
              See all
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {MODULES.map((m) => (
              <Link
                key={m.id}
                to={`/module/${m.id}`}
                className="group flex items-center gap-5 rounded-xl p-5 transition-colors"
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--card)",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}
              >
                <div
                  className="grid h-12 w-12 shrink-0 place-items-center rounded-lg font-serif text-lg"
                  style={{
                    background: `color-mix(in oklab, var(${m.accentVar}) 18%, transparent)`,
                    color: m.accent,
                    fontWeight: 500,
                  }}
                >
                  {m.number}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="label-mono">
                    Module {m.number} · {/* lesson count is fetched below */}
                    <LessonCountLabel moduleId={m.id} completedSet={completedSet} />
                  </div>
                  <div className="font-medium mt-0.5 truncate">{m.title}</div>
                  <div className="text-sm truncate" style={{ color: "var(--muted-foreground)" }}>
                    {m.hook}
                  </div>
                </div>
                <div
                  className="transition-colors"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Honest disclaimer */}
      <section className="mx-auto max-w-3xl px-5 py-20 text-center">
        <div className="label-mono mb-4">The honest part</div>
        <p
          className="font-serif text-2xl leading-snug"
          style={{ color: "var(--muted-foreground)", fontWeight: 400 }}
        >
          This isn&apos;t a get-rich-quick course. It&apos;s the boring, repeatable system that
          took freelancers from $0 to $4–12k/month over 6–12 months of focused work. Bring
          patience. Skip if you can&apos;t.
        </p>
      </section>
    </div>
  );
}

function LessonCountLabel({ moduleId, completedSet }: { moduleId: string; completedSet: Set<string> }) {
  const moduleLessons = LESSONS.filter((l) => l.moduleId === moduleId);
  const count = moduleLessons.length;
  const completed = moduleLessons.filter((l) => completedSet.has(l.slug)).length;
  if (completed > 0) {
    return <>{completed}/{count} done</>;
  }
  return <>{count} lessons</>;
}
