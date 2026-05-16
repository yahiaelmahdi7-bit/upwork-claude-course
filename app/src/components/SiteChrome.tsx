import { Link, NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SettingsDropdown } from "./SettingsDropdown";
import { SearchPalette } from "./SearchPalette";

const IS_MAC =
  typeof navigator !== "undefined" && /Mac|iPod|iPhone|iPad/.test(navigator.platform);

export function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const mod = IS_MAC ? e.metaKey : e.ctrlKey;
      if (mod && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === "/" && !mod) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = [
    { to: "/modules", label: "Modules" },
    { to: "/flashcards", label: "Flashcards" },
    { to: "/examples", label: "Code" },
    { to: "/progress", label: "Progress" },
  ];

  return (
    <header className="site-header sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <span
            className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-ink font-serif text-sm"
            style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
          >
            Z
          </span>
          <span className="hidden sm:inline text-sm font-medium tracking-tight">
            Zero to Upwork Income{" "}
            <span className="text-muted-ink" style={{ color: "var(--muted-foreground)" }}>
              — Claude Edition
            </span>
          </span>
          <span className="sm:hidden text-sm font-medium">ZTU</span>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `rounded-md px-3 py-1.5 text-sm transition-colors ${
                  isActive
                    ? "bg-[var(--secondary)] text-[var(--foreground)]"
                    : "text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search lessons"
            title={`Search lessons (${IS_MAC ? "⌘" : "Ctrl"}K)`}
            className="ml-2 inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 text-sm transition-colors hover:bg-[var(--secondary)]"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            <span aria-hidden>⌕</span>
            <span className="hidden lg:inline">Search</span>
            <kbd
              className="hidden lg:inline-flex items-center rounded border px-1 text-[10px] label-mono"
              style={{ borderColor: "var(--border)" }}
            >
              {IS_MAC ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
          <div className="ml-1">
            <SettingsDropdown />
          </div>
        </nav>

        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setSearchOpen(true)}
            aria-label="Search lessons"
            className="inline-flex items-center justify-center rounded-md border h-9 w-9 text-base"
            style={{ borderColor: "var(--border)", color: "var(--muted-foreground)" }}
          >
            <span aria-hidden>⌕</span>
          </button>
          <SettingsDropdown />
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Open menu"
            className="rounded-md border border-line px-3 py-1.5 text-sm"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      <SearchPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      {open && (
        <div className="md:hidden border-t border-line bg-bg">
          <div className="mx-auto max-w-6xl px-5 py-3 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="rounded-md px-3 py-2 text-sm hover:bg-[var(--secondary)]"
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="site-footer border-t border-line mt-24">
      <div className="mx-auto max-w-6xl px-5 py-10 text-sm text-[var(--muted-foreground)] flex flex-col sm:flex-row gap-3 justify-between">
        <div>Free. No accounts. No tracking. Progress lives in your browser.</div>
        <div className="label-mono">v1 · 10 modules · 61 lessons</div>
      </div>
    </footer>
  );
}
