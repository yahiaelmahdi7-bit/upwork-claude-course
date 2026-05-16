import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import type { Lesson, LessonSection, SectionKind } from "../data/lessons";
import { LESSONS, nextLesson, previousLesson } from "../data/lessons";
import { moduleById } from "../data/modules";
import { hasLessonVideo, lessonMediaScope, lessonMediaVerb } from "../data/lessonVideos";
import { isLessonComplete, markLessonComplete, getProgress, setProgress } from "../lib/storage";
import { Quiz } from "./Quiz";
import { RelatedLessons } from "./RelatedLessons";
import { readerMarkdownComponents } from "./reader";
import {
  ShortcutHelp,
  ShortcutHint,
  useKeyboardShortcuts,
  useShortcutHelp,
  type Shortcut,
} from "./shortcuts";
import { usePrefs } from "../hooks/usePrefs";
import { useDocumentHead } from "../hooks/useDocumentHead";
import { ReadingModeMenu } from "./ReadingModeMenu";

interface LessonViewProps {
  lesson: Lesson;
}

const SECTION_ICONS: Record<SectionKind, string> = {
  objectives: "◉",
  lesson: "✦",
  build: "▶",
  traps: "!",
  other: "·",
};

function trimLessonHead(raw: string): string {
  return raw.replace(/^#\s+.+?\n+/, "").trim();
}
function slugifyTitle(t: string): string {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

function makeMdLink(): NonNullable<Components["a"]> {
  return ({ href, children, ...rest }) => {
    if (!href) return <a {...rest}>{children}</a>;
    const lessonMatch = href.match(/^([0-9]{2}-[0-9]{2}-[a-z0-9-]+)\.md$/);
    if (lessonMatch) {
      return (
        <Link to={`/lesson/${lessonMatch[1]}`} {...rest}>
          {children}
        </Link>
      );
    }
    const external = href.startsWith("http");
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        {...rest}
      >
        {children}
      </a>
    );
  };
}

const mdComponents: Components = readerMarkdownComponents({ a: makeMdLink() });

function useActiveSection(ids: string[]): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);
  useEffect(() => {
    if (ids.length === 0) return;
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (elements.length === 0) return;
    const visible = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        if (visible.size === 0) return;
        let bestId: string | null = null;
        let bestRatio = -1;
        for (const [id, ratio] of visible) {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }
        if (bestId) setActive(bestId);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function SectionCard({
  section,
  id,
}: {
  section: LessonSection;
  id: string;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2
        className="font-serif tracking-tight leading-tight text-pretty mt-14 mb-5"
        style={{ fontSize: "1.7rem", fontWeight: 500, letterSpacing: "-0.01em" }}
      >
        {section.title}
      </h2>
      <div className="prose-lesson">
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeHighlight]}
          components={mdComponents}
        >
          {section.body}
        </ReactMarkdown>
      </div>
    </section>
  );
}

function TableOfContents({
  items,
  activeId,
  accent,
}: {
  items: Array<{ id: string; title: string; kind: SectionKind }>;
  activeId: string | null;
  accent: string;
}) {
  if (items.length === 0) return null;
  return (
    <nav aria-label="On this page" className="text-sm">
      <div className="label-mono mb-3">On this page</div>
      <ul className="space-y-1">
        {items.map((it) => {
          const active = activeId === it.id;
          return (
            <li key={it.id}>
              <a
                href={`#${it.id}`}
                className="group flex items-start gap-2 rounded-md py-1.5 px-2 -mx-2 transition-colors"
                style={{
                  background: active ? "var(--surface)" : "transparent",
                  boxShadow: active ? `inset 2px 0 0 ${accent}` : undefined,
                  color: active ? "var(--foreground)" : "var(--muted-foreground)",
                }}
              >
                <span
                  className="text-xs select-none"
                  style={{ color: active ? accent : "var(--muted-foreground)" }}
                  aria-hidden
                >
                  {SECTION_ICONS[it.kind]}
                </span>
                <span className="leading-snug text-pretty">{it.title}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function LessonView({ lesson }: LessonViewProps) {
  const theme = moduleById(lesson.moduleId);
  const accent = theme?.accent ?? "var(--primary)";
  const next = nextLesson(lesson.slug);
  const prev = previousLesson(lesson.slug);
  const total = LESSONS.length;
  const idx = LESSONS.findIndex((l) => l.slug === lesson.slug);
  const navigate = useNavigate();
  const { prefs, toggleFocusMode, setFocusMode } = usePrefs();

  const [done, setDone] = useState<boolean>(() => isLessonComplete(lesson.slug));
  useEffect(() => {
    setDone(isLessonComplete(lesson.slug));
  }, [lesson.slug]);

  useDocumentHead({
    title: `${lesson.number} ${lesson.title}`,
    description: lesson.hook || `Lesson ${lesson.number} of the Zero to Upwork course.`,
    ogType: "article",
    canonical: typeof window !== "undefined" ? `${window.location.origin}/lesson/${lesson.slug}` : undefined,
  });

  // Focus mode: manage data-focus-mode attribute on <html> only while on this page
  useEffect(() => {
    const html = document.documentElement;
    if (prefs.focusMode) {
      html.setAttribute("data-focus-mode", "");
    } else {
      html.removeAttribute("data-focus-mode");
    }
    return () => {
      html.removeAttribute("data-focus-mode");
    };
  }, [prefs.focusMode]);

  const sections: LessonSection[] = useMemo(() => {
    if (lesson.sections.length > 0) return lesson.sections;
    return [{ kind: "lesson", title: "The lesson", body: trimLessonHead(lesson.body) }];
  }, [lesson.sections, lesson.body]);

  const tocItems = useMemo(
    () =>
      sections.map((s) => ({
        id: slugifyTitle(s.title),
        title: s.title,
        kind: s.kind,
      })),
    [sections]
  );

  const articleRef = useRef<HTMLElement>(null);
  const activeId = useActiveSection(tocItems.map((t) => t.id));

  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  async function copyAsMarkdown() {
    try {
      await navigator.clipboard.writeText(lesson.body);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1800);
    } catch {
      setCopyState("error");
      window.setTimeout(() => setCopyState("idle"), 2200);
    }
  }

  function toggleComplete() {
    const flipped = !done;
    if (flipped) {
      markLessonComplete(lesson.slug);
    } else {
      // Remove completion by deleting from progress
      const progress = getProgress();
      delete progress.lessons[lesson.slug];
      setProgress(progress);
    }
    setDone(flipped);
  }
  function goNext() {
    if (next) navigate(`/lesson/${next.slug}`);
  }
  function goPrev() {
    if (prev) navigate(`/lesson/${prev.slug}`);
  }
  function scrollToSection(offset: -1 | 1) {
    if (tocItems.length === 0) return;
    const currentIdx = activeId ? tocItems.findIndex((t) => t.id === activeId) : 0;
    const targetIdx = Math.max(
      0,
      Math.min(tocItems.length - 1, (currentIdx < 0 ? 0 : currentIdx) + offset)
    );
    const target = document.getElementById(tocItems[targetIdx].id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const help = useShortcutHelp();
  const shortcuts: Shortcut[] = useMemo(
    () => [
      { keys: ["n", "ArrowRight"], display: ["N", "→"], description: "Next lesson", run: (e) => { e.preventDefault(); goNext(); } },
      { keys: ["p", "ArrowLeft"], display: ["P", "←"], description: "Previous lesson", run: (e) => { e.preventDefault(); goPrev(); } },
      { keys: ["j"], display: ["J"], description: "Jump to next section", run: (e) => { e.preventDefault(); scrollToSection(1); } },
      { keys: ["k"], display: ["K"], description: "Jump to previous section", run: (e) => { e.preventDefault(); scrollToSection(-1); } },
      { keys: ["c"], display: ["C"], description: "Mark this lesson complete", run: (e) => { e.preventDefault(); toggleComplete(); } },
      { keys: ["f"], display: ["F"], description: "Toggle focus mode", run: (e) => { e.preventDefault(); toggleFocusMode(); } },
      { keys: ["Escape"], display: ["Esc"], description: "Exit focus mode", run: (e) => { if (prefs.focusMode) { e.preventDefault(); setFocusMode(false); } } },
      { keys: ["?", "/"], display: ["?"], description: "Show this help", run: (e) => { e.preventDefault(); help.setOpen(true); } },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [next, prev, done, activeId, tocItems, prefs.focusMode]
  );
  useKeyboardShortcuts(shortcuts);

  return (
    <article ref={articleRef} className="relative">
      <ShortcutHelp open={help.open} onClose={() => help.setOpen(false)} shortcuts={shortcuts} />

      {/* Module accent ribbon */}
      <div className="h-1 w-full" style={{ background: accent }} />

      <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_220px] gap-x-12">
        <div className="min-w-0 max-w-3xl">
          {/* Breadcrumb + focus mode toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={`/module/${lesson.moduleId}`}
                className="label-mono hover:text-[var(--foreground)]"
                style={{ color: accent }}
              >
                ← M{theme?.number ?? lesson.moduleId} · {theme?.title}
              </Link>
              <span className="label-mono">
                Lesson {idx + 1} of {total}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <ReadingModeMenu />
              <button
                onClick={copyAsMarkdown}
                className="focus-dimmed inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 min-h-[44px] text-xs transition-colors"
                style={{
                  border: "1px solid var(--border)",
                  background: copyState === "copied" ? `color-mix(in oklab, ${accent} 18%, transparent)` : "transparent",
                  color: copyState === "copied" ? accent : "var(--muted-foreground)",
                }}
                title="Copy this lesson as Markdown to your clipboard"
                aria-live="polite"
              >
                <span aria-hidden>{copyState === "copied" ? "✓" : copyState === "error" ? "!" : "⧉"}</span>
                <span className="hidden sm:inline">
                  {copyState === "copied" ? "Copied" : copyState === "error" ? "Failed" : "Copy MD"}
                </span>
              </button>
              <button
                onClick={toggleFocusMode}
                className="focus-dimmed inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 min-h-[44px] text-xs transition-colors"
                style={{
                  border: "1px solid var(--border)",
                  background: prefs.focusMode ? "var(--primary)" : "transparent",
                  color: prefs.focusMode ? "var(--primary-foreground)" : "var(--muted-foreground)",
                }}
                title={prefs.focusMode ? "Exit focus mode (Esc)" : "Focus mode (F)"}
              >
                <span aria-hidden>{prefs.focusMode ? "◉" : "○"}</span>
                <span className="hidden sm:inline">Focus</span>
              </button>
            </div>
          </div>

          {/* Title */}
          <h1
            className="mt-5 font-serif tracking-tight leading-[1.05] text-balance text-[1.75rem] sm:text-[clamp(2rem,4.5vw,3.2rem)]"
            style={{ fontWeight: 500 }}
          >
            <span className="tabular-nums mr-3" style={{ color: accent }}>
              {lesson.number}
            </span>
            {lesson.title}
          </h1>

          {/* Lede / hook */}
          {lesson.hook && (
            <p
              className="mt-4 text-lg leading-relaxed"
              style={{ color: "var(--muted-foreground)" }}
            >
              {lesson.hook}
            </p>
          )}

          {/* Meta line */}
          <div
            className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 label-mono"
          >
            <span>{lesson.readingMinutes} min read</span>
            <span aria-hidden>·</span>
            <span>{lesson.wordCount.toLocaleString()} words</span>
            {lesson.quiz.length > 0 && (
              <>
                <span aria-hidden>·</span>
                <span>
                  {lesson.quiz.length} self-check{lesson.quiz.length === 1 ? "" : "s"}
                </span>
              </>
            )}
            {done && (
              <>
                <span aria-hidden>·</span>
                <span style={{ color: "var(--success)" }}>✓ Completed</span>
              </>
            )}
          </div>

          {/* Watch / Listen pill */}
          {hasLessonVideo(lesson.slug) && (
            <div className="mt-8">
              <Link
                to={`/watch/${lesson.slug}`}
                className="group inline-flex items-center gap-3 rounded-xl p-4 transition-colors"
                style={{
                  border: "1px solid var(--border)",
                  background: "var(--surface)",
                }}
              >
                <span
                  aria-hidden
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-lg"
                  style={{
                    background: `color-mix(in oklab, ${accent} 18%, var(--card))`,
                    color: accent,
                  }}
                >
                  {lessonMediaVerb(lesson.slug) === "listen" ? "♪" : "▶"}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="label-mono">
                    {lessonMediaVerb(lesson.slug) === "listen" ? "Audio overview" : "Video overview"}
                  </div>
                  <div className="text-sm font-medium">
                    {(() => {
                      const verb = lessonMediaVerb(lesson.slug);
                      const scope = lessonMediaScope(lesson.slug);
                      if (scope === "module") {
                        return verb === "listen"
                          ? `Listen to the Module ${theme?.number ?? lesson.moduleId} overview`
                          : `Watch the Module ${theme?.number ?? lesson.moduleId} overview`;
                      }
                      return verb === "listen" ? "Listen to this lesson" : "Watch this lesson";
                    })()}
                  </div>
                </div>
                <span
                  aria-hidden
                  className="group-hover:translate-x-0.5 transition-transform"
                  style={{ color: "var(--muted-foreground)" }}
                >
                  →
                </span>
              </Link>
            </div>
          )}

          {/* Sections */}
          <div className="mt-2">
            {sections.map((s, i) => (
              <SectionCard key={i} id={slugifyTitle(s.title)} section={s} />
            ))}
          </div>

          {/* Quiz */}
          {lesson.quiz.length > 0 && (
            <div id="check-yourself" className="scroll-mt-24 mt-14">
              <Quiz lessonSlug={lesson.slug} fallbackQuestions={lesson.quiz} accent={accent} />
            </div>
          )}

          {/* Mark complete */}
          <div
            className="mt-12 flex items-center justify-between gap-4 rounded-xl p-5"
            style={{
              border: "1px solid var(--border)",
              background: "var(--surface)",
            }}
          >
            <div>
              <div className="font-medium">
                {done ? "Lesson completed" : "Done with this lesson?"}
              </div>
              <div className="text-sm" style={{ color: "var(--muted-foreground)" }}>
                {done
                  ? "Saved to your browser. No account needed."
                  : "Mark complete to track progress locally."}
              </div>
            </div>
            {done ? (
              <button
                onClick={toggleComplete}
                className="rounded-lg px-4 py-2.5 min-h-[44px] text-sm hover:bg-[var(--secondary)]"
                style={{ border: "1px solid var(--border)" }}
              >
                Undo
              </button>
            ) : (
              <button
                onClick={toggleComplete}
                className="rounded-lg px-4 py-2.5 min-h-[44px] text-sm font-medium"
                style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
              >
                Mark complete
              </button>
            )}
          </div>

          {/* Related lessons — cross-refs, topic-matched, sibling fallback */}
          <RelatedLessons slug={lesson.slug} accent={accent} />

          {/* Prev / Next */}
          <nav className="mt-10 grid grid-cols-2 gap-3">
            {prev ? (
              <Link
                to={`/lesson/${prev.slug}`}
                className="rounded-xl p-4 min-h-[56px] transition-colors text-left"
                style={{ border: "1px solid var(--border)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}
              >
                <div className="label-mono">← Previous</div>
                <div className="font-medium mt-1 truncate">{prev.title}</div>
              </Link>
            ) : (
              <div />
            )}
            {next ? (
              <Link
                to={`/lesson/${next.slug}`}
                className="rounded-xl p-4 min-h-[56px] transition-colors text-right"
                style={{ border: "1px solid var(--border)" }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                }}
              >
                <div className="label-mono">Next →</div>
                <div className="font-medium mt-1 truncate">{next.title}</div>
              </Link>
            ) : (
              <Link
                to="/modules"
                className="rounded-xl p-4 min-h-[56px] transition-colors text-right"
                style={{ border: "1px solid var(--border)" }}
              >
                <div className="label-mono">Course complete →</div>
                <div className="font-medium mt-1">Back to all modules</div>
              </Link>
            )}
          </nav>
        </div>

        {/* TOC rail */}
        <aside className="lesson-toc-rail hidden lg:block">
          <div className="sticky top-24 pt-1">
            <TableOfContents
              items={[
                ...tocItems,
                ...(lesson.quiz.length > 0
                  ? [{ id: "check-yourself", title: "Check yourself", kind: "other" as SectionKind }]
                  : []),
              ]}
              activeId={activeId}
              accent={accent}
            />
            <div
              className="mt-6 pt-5"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              <ShortcutHint onOpen={() => help.setOpen(true)} />
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
}
