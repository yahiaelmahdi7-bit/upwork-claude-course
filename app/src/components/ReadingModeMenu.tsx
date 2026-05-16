import { useCallback, useEffect, useRef, useState } from "react"
import { usePrefs, type FontSize, type LineLength, type Spacing } from "../hooks/usePrefs"

const FONT_SIZES: { value: FontSize; label: string }[] = [
  { value: "sm", label: "S" },
  { value: "md", label: "M" },
  { value: "lg", label: "L" },
  { value: "xl", label: "XL" },
]

const LINE_LENGTHS: { value: LineLength; label: string; description: string }[] = [
  { value: "narrow", label: "Narrow", description: "~58ch" },
  { value: "wide", label: "Wide", description: "~78ch" },
]

const SPACINGS: { value: Spacing; label: string }[] = [
  { value: "cozy", label: "Cozy" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
]

export function ReadingModeMenu() {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const firstFocusableRef = useRef<HTMLButtonElement>(null)
  const { prefs, setFontSize, setLineLength, setSpacing } = usePrefs()

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        close()
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault()
        close()
        return
      }

      if (e.key === "Tab" && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        const first = focusables[0]
        const last = focusables[focusables.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    document.addEventListener("keydown", handleKeyDown)

    firstFocusableRef.current?.focus()

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, close])

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="focus-dimmed inline-flex items-center gap-1.5 rounded-md px-3 py-2.5 min-h-[44px] text-xs transition-colors hover:bg-[var(--secondary)]"
        style={{
          border: "1px solid var(--border)",
          color: "var(--muted-foreground)",
        }}
        title="Reading preferences"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M4 7V4h16v3" />
          <path d="M9 20h6" />
          <path d="M12 4v16" />
        </svg>
        <span className="hidden sm:inline">Reading</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Reading preferences"
          className="absolute right-0 top-full mt-2 w-72 rounded-xl p-4 shadow-lg"
          style={{
            background: "var(--card)",
            border: "1px solid var(--border)",
            zIndex: 50,
          }}
        >
          <div className="label-mono mb-4">Reading preferences</div>

          <div className="space-y-5">
            {/* Font size */}
            <div>
              <div
                className="text-xs font-medium mb-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                Font size
              </div>
              <div className="flex gap-1">
                {FONT_SIZES.map((size, i) => (
                  <button
                    key={size.value}
                    ref={i === 0 ? firstFocusableRef : undefined}
                    onClick={() => setFontSize(size.value)}
                    className="flex-1 rounded-md px-2 py-2.5 min-h-[44px] text-sm font-medium transition-colors"
                    style={{
                      background:
                        prefs.fontSize === size.value
                          ? "var(--primary)"
                          : "var(--surface)",
                      color:
                        prefs.fontSize === size.value
                          ? "var(--primary-foreground)"
                          : "var(--foreground)",
                      border:
                        prefs.fontSize === size.value
                          ? "none"
                          : "1px solid var(--border)",
                    }}
                    aria-pressed={prefs.fontSize === size.value}
                  >
                    {size.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Line length */}
            <div>
              <div
                className="text-xs font-medium mb-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                Line length
              </div>
              <div className="flex gap-1">
                {LINE_LENGTHS.map((len) => (
                  <button
                    key={len.value}
                    onClick={() => setLineLength(len.value)}
                    className="flex-1 rounded-md px-2 py-2.5 min-h-[44px] text-sm transition-colors"
                    style={{
                      background:
                        prefs.lineLength === len.value
                          ? "var(--primary)"
                          : "var(--surface)",
                      color:
                        prefs.lineLength === len.value
                          ? "var(--primary-foreground)"
                          : "var(--foreground)",
                      border:
                        prefs.lineLength === len.value
                          ? "none"
                          : "1px solid var(--border)",
                    }}
                    aria-pressed={prefs.lineLength === len.value}
                  >
                    <span className="font-medium">{len.label}</span>
                    <span
                      className="block text-[10px] mt-0.5"
                      style={{
                        color:
                          prefs.lineLength === len.value
                            ? "var(--primary-foreground)"
                            : "var(--muted-foreground)",
                        opacity: prefs.lineLength === len.value ? 0.8 : 1,
                      }}
                    >
                      {len.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Spacing */}
            <div>
              <div
                className="text-xs font-medium mb-2"
                style={{ color: "var(--muted-foreground)" }}
              >
                Spacing
              </div>
              <div className="flex gap-1">
                {SPACINGS.map((sp) => (
                  <button
                    key={sp.value}
                    onClick={() => setSpacing(sp.value)}
                    className="flex-1 rounded-md px-2 py-2.5 min-h-[44px] text-xs font-medium capitalize transition-colors"
                    style={{
                      background:
                        prefs.spacing === sp.value
                          ? "var(--primary)"
                          : "var(--surface)",
                      color:
                        prefs.spacing === sp.value
                          ? "var(--primary-foreground)"
                          : "var(--foreground)",
                      border:
                        prefs.spacing === sp.value
                          ? "none"
                          : "1px solid var(--border)",
                    }}
                    aria-pressed={prefs.spacing === sp.value}
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div
            className="mt-4 pt-3 text-xs"
            style={{
              borderTop: "1px solid var(--border)",
              color: "var(--muted-foreground)",
            }}
          >
            Saved to your browser
          </div>
        </div>
      )}
    </div>
  )
}
