import { useEffect, useRef, useState } from "react"
import { usePrefs } from "../hooks/usePrefs"

export function SettingsDropdown() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { prefs, setTheme, setFontSize, setLineLength, setSpacing } = usePrefs()

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false)
    }
    if (open) {
      document.addEventListener("mousedown", handleClick)
      document.addEventListener("keydown", handleKey)
    }
    return () => {
      document.removeEventListener("mousedown", handleClick)
      document.removeEventListener("keydown", handleKey)
    }
  }, [open])

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="true"
        className="rounded-md border px-3 py-2.5 min-h-[44px] min-w-[44px] text-sm transition-colors hover:bg-[var(--secondary)] flex items-center justify-center"
        style={{
          border: "1px solid var(--border)",
          color: "var(--muted-foreground)",
        }}
      >
        <span className="sr-only">Reading preferences</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
      </button>

      {open && (
        <div
          className="absolute right-0 top-full mt-2 w-64 rounded-xl p-4 shadow-lg"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            zIndex: 50,
          }}
        >
          <div className="label-mono mb-3">Reading Preferences</div>

          <div className="space-y-4">
            {/* Theme */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Theme
              </label>
              <div className="flex gap-1">
                {(["light", "dark", "system"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setTheme(v)}
                    className="flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors"
                    style={{
                      background: prefs.theme === v ? "var(--primary)" : "var(--surface)",
                      color: prefs.theme === v ? "var(--primary-foreground)" : "var(--foreground)",
                      border: prefs.theme === v ? "none" : "1px solid var(--border)",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Font size */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Font size
              </label>
              <div className="flex gap-1">
                {(["sm", "md", "lg", "xl"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setFontSize(v)}
                    className="flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium uppercase transition-colors"
                    style={{
                      background: prefs.fontSize === v ? "var(--primary)" : "var(--surface)",
                      color: prefs.fontSize === v ? "var(--primary-foreground)" : "var(--foreground)",
                      border: prefs.fontSize === v ? "none" : "1px solid var(--border)",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Line length */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Line length
              </label>
              <div className="flex gap-1">
                {(["narrow", "wide"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setLineLength(v)}
                    className="flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors"
                    style={{
                      background: prefs.lineLength === v ? "var(--primary)" : "var(--surface)",
                      color: prefs.lineLength === v ? "var(--primary-foreground)" : "var(--foreground)",
                      border: prefs.lineLength === v ? "none" : "1px solid var(--border)",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Spacing */}
            <div>
              <label className="block text-xs font-medium mb-1.5" style={{ color: "var(--muted-foreground)" }}>
                Spacing
              </label>
              <div className="flex gap-1">
                {(["cozy", "comfortable", "spacious"] as const).map((v) => (
                  <button
                    key={v}
                    onClick={() => setSpacing(v)}
                    className="flex-1 rounded-md px-2 py-2 min-h-[44px] text-xs font-medium capitalize transition-colors"
                    style={{
                      background: prefs.spacing === v ? "var(--primary)" : "var(--surface)",
                      color: prefs.spacing === v ? "var(--primary-foreground)" : "var(--foreground)",
                      border: prefs.spacing === v ? "none" : "1px solid var(--border)",
                    }}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-4 pt-3 text-xs"
            style={{ borderTop: "1px solid var(--border)", color: "var(--muted-foreground)" }}
          >
            Saved to your browser
          </div>
        </div>
      )}
    </div>
  )
}
