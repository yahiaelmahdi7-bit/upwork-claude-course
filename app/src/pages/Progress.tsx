import { Link } from "react-router-dom";
import { MODULES, type ModuleId } from "../data/modules";
import { LESSONS, totalLessonCount, lessonsByModule } from "../data/lessons";
import { getCompletedLessonSlugs } from "../lib/storage";

export function Progress() {
  const completedSlugs = getCompletedLessonSlugs();
  const completedSet = new Set(completedSlugs);
  const total = totalLessonCount();
  const done = completedSlugs.length;
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;

  return (
    <div className="mx-auto max-w-3xl px-5 md:px-8 py-16 md:py-24">
      {/* Header */}
      <div className="mb-12">
        <div className="label-mono mb-3">Your progress</div>
        <h1
          className="font-serif text-4xl sm:text-5xl tracking-tight mb-4"
          style={{ fontWeight: 500 }}
        >
          {done} of {total} lessons
        </h1>
        <p
          className="text-lg leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          {done === 0 && "You haven't started yet. Jump in whenever you're ready."}
          {done > 0 && done < total && `${pct}% complete. Keep going.`}
          {done === total && "You've completed every lesson. Nice work."}
        </p>
      </div>

      {/* Overall progress bar */}
      <div className="mb-16">
        <div
          className="h-3 rounded-full overflow-hidden"
          style={{ background: "var(--surface-2)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: "var(--primary)",
            }}
          />
        </div>
        <div
          className="mt-2 text-sm text-right"
          style={{ color: "var(--muted-foreground)" }}
        >
          {pct}%
        </div>
      </div>

      {/* Module-by-module breakdown */}
      <h2
        className="font-serif text-2xl tracking-tight mb-6"
        style={{ fontWeight: 500 }}
      >
        By module
      </h2>
      <div className="space-y-3">
        {MODULES.map((m) => (
          <ModuleProgressRow key={m.id} module={m} completedSet={completedSet} />
        ))}
      </div>

      {/* CTA */}
      {done < total && (
        <div className="mt-16 pt-10 border-t border-line">
          <p
            className="text-sm mb-4"
            style={{ color: "var(--muted-foreground)" }}
          >
            {getNextLessonMessage(completedSet)}
          </p>
          <Link
            to={`/lesson/${getNextLessonSlug(completedSet)}`}
            className="inline-block rounded-lg px-5 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            Continue learning
          </Link>
        </div>
      )}
    </div>
  );
}

function ModuleProgressRow({
  module: m,
  completedSet,
}: {
  module: (typeof MODULES)[number];
  completedSet: Set<string>;
}) {
  const moduleLessons = lessonsByModule(m.id as ModuleId);
  const count = moduleLessons.length;
  const completed = moduleLessons.filter((l) => completedSet.has(l.slug)).length;
  const pct = count > 0 ? Math.round((completed / count) * 100) : 0;

  return (
    <Link
      to={`/module/${m.id}`}
      className="group flex items-center gap-4 rounded-xl p-4 transition-colors"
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
      {/* Module number badge */}
      <div
        className="grid h-10 w-10 shrink-0 place-items-center rounded-lg font-serif text-base"
        style={{
          background: `color-mix(in oklab, var(${m.accentVar}) 18%, transparent)`,
          color: m.accent,
          fontWeight: 500,
        }}
      >
        {m.number}
      </div>

      {/* Title + progress bar */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3 mb-2">
          <span className="font-medium truncate text-sm">{m.title}</span>
          <span
            className="text-xs shrink-0"
            style={{ color: "var(--muted-foreground)" }}
          >
            {completed}/{count}
          </span>
        </div>
        <div
          className="h-1.5 rounded-full overflow-hidden"
          style={{ background: "var(--surface-2)" }}
        >
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${pct}%`,
              background: m.accent,
            }}
          />
        </div>
      </div>

      {/* Checkmark or arrow */}
      <div style={{ color: completed === count ? "var(--primary)" : "var(--muted-foreground)" }}>
        {completed === count ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        ) : (
          <span className="text-sm">→</span>
        )}
      </div>
    </Link>
  );
}

function getNextLessonSlug(completedSet: Set<string>): string {
  const next = LESSONS.find((l) => !completedSet.has(l.slug));
  return next?.slug ?? LESSONS[0].slug;
}

function getNextLessonMessage(completedSet: Set<string>): string {
  const next = LESSONS.find((l) => !completedSet.has(l.slug));
  if (!next) return "Pick any lesson to revisit.";
  return `Up next: ${next.number} — ${next.title}`;
}
