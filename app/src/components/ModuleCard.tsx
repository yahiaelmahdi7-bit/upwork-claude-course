import { Link } from "react-router-dom";
import type { ModuleTheme } from "../data/modules";
import { difficultyForModule } from "../data/modules";
import { lessonsByModule } from "../data/lessons";
import { getCompletedLessonSlugs } from "../lib/storage";

interface ModuleCardProps {
  module: ModuleTheme;
}

export function ModuleCard({ module: m }: ModuleCardProps) {
  const lessons = lessonsByModule(m.id);
  const completed = new Set(getCompletedLessonSlugs());
  const done = lessons.filter((l) => completed.has(l.slug)).length;
  const pct = lessons.length ? done / lessons.length : 0;
  const difficulty = difficultyForModule(m.number);

  return (
    <Link
      to={`/module/${m.id}`}
      className="group relative block overflow-hidden rounded-3xl glass rim-light p-6 transition-all duration-300 hover:-translate-y-1 hover:bg-zinc-900/70"
      style={{ "--accent": m.accent } as React.CSSProperties}
    >
      {/* Giant number as background art */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-6 -right-2 select-none font-display font-bold leading-none tabular-nums tracking-tighter"
        style={{
          fontSize: "10.5rem",
          color: m.accent,
          opacity: 0.07,
        }}
      >
        {String(m.number).padStart(2, "0")}
      </div>

      {/* Soft accent glow on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(600px 300px at 50% -10%, ${m.accent}24, transparent 60%)`,
        }}
      />

      <div className="relative">
        <div className="flex items-center gap-3 mb-4">
          <div
            className="grid h-11 w-11 place-items-center rounded-xl border text-xl shadow-inner"
            style={{
              background: `linear-gradient(180deg, ${m.accent}28, ${m.accent}10)`,
              borderColor: `${m.accent}55`,
              color: m.accent,
              boxShadow: `0 0 32px -8px ${m.accent}50, inset 0 1px 0 rgba(255,255,255,0.1)`,
            }}
          >
            {m.icon}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[0.18em] text-zinc-500">
              <span style={{ color: m.accent }}>Module {m.number}</span>
              <span className="text-zinc-700">·</span>
              <span>{lessons.length} lessons</span>
              <span className="text-zinc-700">·</span>
              <span
                className="rounded-full px-1.5 py-0.5 text-[0.6rem]"
                style={{
                  background: `${m.accent}1f`,
                  color: m.accent,
                  letterSpacing: "0.12em",
                }}
                title={`Difficulty: ${difficulty}`}
              >
                {difficulty}
              </span>
            </div>
            <h3 className="font-display font-semibold text-xl text-zinc-50 leading-tight mt-0.5 truncate">
              {m.title}
            </h3>
          </div>
        </div>

        <p className="text-sm text-zinc-300/90 leading-relaxed mb-5 max-w-md">{m.hook}</p>

        {/* Progress meter */}
        <div className="flex items-center gap-3">
          <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-zinc-800/70">
            <div
              className="absolute inset-y-0 left-0 rounded-full transition-[width] duration-500"
              style={{
                width: `${pct * 100}%`,
                background: `linear-gradient(90deg, ${m.accent}, ${m.accent}cc)`,
                boxShadow: `0 0 12px ${m.accent}80`,
              }}
            />
          </div>
          <span className="text-xs tabular-nums text-zinc-400">
            {done}/{lessons.length}
          </span>
          <span
            className="text-xs text-zinc-500 transition-all group-hover:translate-x-0.5"
            style={{ color: pct === 1 ? m.accent : undefined }}
          >
            {pct === 1 ? "✓ done" : "→"}
          </span>
        </div>
      </div>
    </Link>
  );
}
