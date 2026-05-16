import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="label-mono mb-3">404</div>
      <h1 className="font-serif text-5xl" style={{ fontWeight: 500 }}>
        Lost in the syllabus.
      </h1>
      <p className="mt-3 max-w-md" style={{ color: "var(--muted-foreground)" }}>
        That URL doesn&apos;t match a lesson, module, or section.
      </p>
      <div className="mt-6 flex flex-wrap gap-2 justify-center">
        <Link
          to="/"
          className="rounded-lg px-4 py-2 text-sm font-medium"
          style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
        >
          Back to start
        </Link>
        <Link
          to="/modules"
          className="rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--secondary)]"
          style={{ border: "1px solid var(--border)" }}
        >
          All modules
        </Link>
        <Link
          to="/flashcards"
          className="rounded-lg px-4 py-2 text-sm font-medium hover:bg-[var(--secondary)]"
          style={{ border: "1px solid var(--border)" }}
        >
          Flashcards
        </Link>
      </div>
    </div>
  );
}
