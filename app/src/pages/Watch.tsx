import { Link, useParams } from "react-router-dom";
import { lessonBySlug } from "../data/lessons";
import { moduleById } from "../data/modules";
import { lessonMediaScope, lessonVideo } from "../data/lessonVideos";
import { LessonVideo } from "../components/LessonVideo";

export function Watch() {
  const { slug } = useParams<{ slug: string }>();
  const lesson = slug ? lessonBySlug(slug) : undefined;

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 text-center">
        <h1 className="font-serif text-4xl" style={{ fontWeight: 500 }}>
          Lesson not found.
        </h1>
        <p className="mt-3" style={{ color: "var(--muted-foreground)" }}>
          We couldn&apos;t find <code>{slug}</code>.
        </p>
        <Link
          to="/"
          className="mt-6 inline-block underline underline-offset-4"
          style={{ color: "var(--primary)" }}
        >
          ← Back to course
        </Link>
      </div>
    );
  }

  const theme = moduleById(lesson.moduleId);
  const accent = theme?.accent ?? "var(--primary)";
  const video = lessonVideo(lesson.slug);
  const scope = lessonMediaScope(lesson.slug);

  return (
    <article>
      <div className="h-1 w-full" style={{ background: accent }} />
      <div className="mx-auto max-w-4xl px-5 py-12">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <Link
            to={`/lesson/${lesson.slug}`}
            className="label-mono inline-flex items-center gap-2 hover:text-[var(--foreground)]"
            style={{ color: accent }}
          >
            ← Back to the written lesson
          </Link>
          {theme && (
            <span className="label-mono">
              Module {theme.number} — {theme.title}
            </span>
          )}
        </div>

        <h1
          className="mt-5 font-serif tracking-tight leading-tight text-balance"
          style={{ fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 500 }}
        >
          <span className="tabular-nums mr-2" style={{ color: accent }}>
            {lesson.number}
          </span>
          {lesson.title}
        </h1>
        {lesson.hook && (
          <p className="mt-3 max-w-2xl text-lg leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {lesson.hook}
          </p>
        )}

        <div className="mt-8">
          <LessonVideo
            video={video}
            title={
              scope === "module" && theme
                ? `Module ${theme.number} overview — ${theme.title}`
                : lesson.title
            }
            accent={accent}
          />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-sm">
          <Link
            to={`/lesson/${lesson.slug}`}
            className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 transition-colors hover:bg-[var(--secondary)]"
            style={{ border: "1px solid var(--border)" }}
          >
            Read the written version
          </Link>
          <span className="label-mono">
            {video?.kind === "audio"
              ? "Audio overviews are generated with NotebookLM from the lesson source."
              : "Videos are generated with NotebookLM from the lesson source."}
          </span>
        </div>
      </div>
    </article>
  );
}
