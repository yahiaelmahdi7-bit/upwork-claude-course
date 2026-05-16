import { Link, useParams } from "react-router-dom";
import { lessonBySlug } from "../data/lessons";
import { LessonView } from "../components/LessonView";

export function Lesson() {
  const { slug } = useParams<{ slug: string }>();
  const lesson = slug ? lessonBySlug(slug) : undefined;

  if (!lesson) {
    return (
      <div className="mx-auto max-w-3xl px-5 md:px-8 py-16">
        <h1 className="font-display text-3xl font-bold text-zinc-100 mb-3">
          Lesson not found
        </h1>
        <p className="text-zinc-400 mb-6">
          We couldn&apos;t find a lesson called{" "}
          <code className="text-orange-300">{slug}</code>. It might have been renamed.
        </p>
        <Link
          to="/"
          className="text-orange-400 hover:text-orange-300 underline underline-offset-4"
        >
          ← Back to course
        </Link>
      </div>
    );
  }

  return <LessonView lesson={lesson} />;
}
