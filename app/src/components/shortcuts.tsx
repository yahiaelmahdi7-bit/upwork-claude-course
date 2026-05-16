/**
 * Keyboard shortcuts for the lesson reader.
 *
 * Single source of truth for the shortcut map: the hook listens for the keys,
 * the help modal reads the same list so the docs can't drift from behavior.
 */

import { useEffect, useState } from "react";

export interface Shortcut {
  /** Keys that trigger this shortcut. Compared case-insensitively to `event.key`. */
  keys: string[];
  /** Human-readable list shown in the help modal. */
  display: string[];
  /** Short description for the help modal. */
  description: string;
  /** Action to run. Receives the original event so it can preventDefault. */
  run: (event: KeyboardEvent) => void;
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return true;
  if (target.isContentEditable) return true;
  return false;
}

export function useKeyboardShortcuts(shortcuts: Shortcut[]) {
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      const key = event.key;
      for (const sc of shortcuts) {
        if (sc.keys.some((k) => k.toLowerCase() === key.toLowerCase())) {
          sc.run(event);
          return;
        }
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [shortcuts]);
}

/** Render a single key as a `<kbd>` chip. */
function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd
      className="inline-flex items-center justify-center min-w-[1.5rem] h-6 px-1.5 rounded text-[0.7rem] font-mono"
      style={{
        border: "1px solid var(--border)",
        background: "var(--surface)",
        color: "var(--foreground)",
        boxShadow: "inset 0 -1px 0 rgba(0,0,0,0.05)",
      }}
    >
      {children}
    </kbd>
  );
}

interface HelpProps {
  open: boolean;
  onClose: () => void;
  shortcuts: Shortcut[];
}

export function ShortcutHelp({ open, onClose, shortcuts }: HelpProps) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        aria-label="Close shortcuts"
        onClick={onClose}
        className="absolute inset-0"
        style={{ background: "rgba(20, 14, 8, 0.45)", backdropFilter: "blur(4px)" }}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Keyboard shortcuts"
        className="relative w-full max-w-md rounded-2xl shadow-2xl"
        style={{
          border: "1px solid var(--border)",
          background: "var(--card)",
          boxShadow: "0 30px 60px -20px rgba(20,14,8,0.25)",
        }}
      >
        <div
          className="px-5 py-4 flex items-center justify-between"
          style={{ borderBottom: "1px solid var(--border)" }}
        >
          <div>
            <div className="label-mono mb-0.5">Reader</div>
            <h2 className="font-serif text-xl" style={{ fontWeight: 500 }}>
              Keyboard shortcuts
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-md hover:bg-[var(--secondary)] transition-colors"
            style={{ border: "1px solid var(--border)" }}
          >
            ✕
          </button>
        </div>
        <ul className="p-5 space-y-2.5 text-sm">
          {shortcuts.map((sc, i) => (
            <li key={i} className="flex items-center gap-3">
              <div className="flex items-center gap-1 shrink-0">
                {sc.display.map((d, j) => (
                  <span key={j} className="flex items-center gap-1">
                    {j > 0 && (
                      <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                        or
                      </span>
                    )}
                    <Kbd>{d}</Kbd>
                  </span>
                ))}
              </div>
              <span>{sc.description}</span>
            </li>
          ))}
        </ul>
        <div
          className="px-5 py-3 label-mono"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          Press <Kbd>?</Kbd> any time to reopen this list. <Kbd>Esc</Kbd> to close.
        </div>
      </div>
    </div>
  );
}

/** Tiny hint chip used at the bottom of the lesson rail to advertise `?`. */
export function ShortcutHint({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className="inline-flex items-center gap-1.5 label-mono hover:text-[var(--foreground)] transition-colors"
    >
      <Kbd>?</Kbd>
      <span>shortcuts</span>
    </button>
  );
}

export function useShortcutHelp() {
  const [open, setOpen] = useState(false);
  return { open, setOpen };
}
