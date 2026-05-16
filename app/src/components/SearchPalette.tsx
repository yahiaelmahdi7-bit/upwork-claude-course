import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { searchLessons, type SearchHit } from "../lib/search";
import { moduleById } from "../data/modules";

interface SearchPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function SearchPalette({ open, onClose }: SearchPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const navigate = useNavigate();

  const hits: SearchHit[] = useMemo(() => searchLessons(query, 12), [query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIdx(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    return () => window.clearTimeout(t);
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((i) => Math.min(hits.length - 1, i + 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((i) => Math.max(0, i - 1));
      } else if (e.key === "Enter") {
        const hit = hits[selectedIdx];
        if (hit) {
          e.preventDefault();
          navigate(`/lesson/${hit.slug}`);
          onClose();
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, hits, selectedIdx, navigate, onClose]);

  useEffect(() => {
    const item = listRef.current?.querySelector<HTMLElement>(`[data-idx="${selectedIdx}"]`);
    item?.scrollIntoView({ block: "nearest" });
  }, [selectedIdx]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search lessons"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh] sm:pt-[14vh]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* backdrop */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: "color-mix(in oklab, var(--background) 70%, transparent)", backdropFilter: "blur(6px)" }}
      />

      {/* panel */}
      <div
        className="relative w-full max-w-2xl rounded-xl overflow-hidden shadow-2xl"
        style={{
          background: "var(--card)",
          border: "1px solid var(--border-strong)",
        }}
      >
        <div
          className="flex items-center gap-3 px-4 py-3"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <span aria-hidden className="text-[15px]" style={{ color: "var(--muted-foreground)" }}>
            ⌕
          </span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 61 lessons — try “proposal”, “scout”, “pricing”…"
            className="flex-1 bg-transparent outline-none text-base"
            style={{ color: "var(--foreground)" }}
            autoComplete="off"
            spellCheck={false}
          />
          <kbd
            className="hidden sm:inline-flex items-center rounded border px-1.5 py-0.5 text-[10px] label-mono"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            Esc
          </kbd>
        </div>

        {query.trim() === "" ? (
          <div className="px-4 py-8 text-sm" style={{ color: "var(--muted-foreground)" }}>
            <div className="label-mono mb-2">Tips</div>
            <ul className="space-y-1.5">
              <li>↑ ↓ to navigate, ↵ to open</li>
              <li>Search lesson titles, hooks, section headings, and full text</li>
              <li>Try a phrase like <em>"reading job posts"</em> or a single keyword like <em>scout</em></li>
            </ul>
          </div>
        ) : hits.length === 0 ? (
          <div className="px-4 py-8 text-sm" style={{ color: "var(--muted-foreground)" }}>
            No matches for <strong style={{ color: "var(--foreground)" }}>{query}</strong>.
          </div>
        ) : (
          <ul ref={listRef} className="max-h-[60vh] overflow-y-auto py-1">
            {hits.map((hit, i) => {
              const mod = moduleById(hit.moduleId);
              const accent = mod?.accent ?? "var(--primary)";
              const selected = i === selectedIdx;
              return (
                <li key={hit.slug} data-idx={i}>
                  <Link
                    to={`/lesson/${hit.slug}`}
                    onClick={onClose}
                    onMouseEnter={() => setSelectedIdx(i)}
                    className="block px-4 py-3 transition-colors"
                    style={{
                      background: selected ? "var(--secondary)" : "transparent",
                      boxShadow: selected ? `inset 3px 0 0 ${accent}` : undefined,
                    }}
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="label-mono tabular-nums" style={{ color: accent }}>
                        {hit.number}
                      </span>
                      <span className="font-medium leading-snug text-pretty">{hit.title}</span>
                    </div>
                    {hit.snippet ? (
                      <div
                        className="mt-1 text-[13px] leading-snug ml-12 text-pretty"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {hit.snippet}
                      </div>
                    ) : hit.hook ? (
                      <div
                        className="mt-1 text-[13px] leading-snug ml-12 text-pretty line-clamp-2"
                        style={{ color: "var(--muted-foreground)" }}
                      >
                        {hit.hook}
                      </div>
                    ) : null}
                    <div className="mt-1 ml-12 label-mono">
                      Module {hit.moduleNumber} · {hit.moduleTitle}
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        <div
          className="flex items-center justify-between px-4 py-2 text-[11px]"
          style={{ borderTop: "1px solid var(--border)", color: "var(--muted-foreground)" }}
        >
          <div className="flex items-center gap-3">
            <span><kbd className="label-mono">↵</kbd> open</span>
            <span><kbd className="label-mono">↑↓</kbd> navigate</span>
          </div>
          <span>Local search · no requests leave your browser</span>
        </div>
      </div>
    </div>
  );
}
