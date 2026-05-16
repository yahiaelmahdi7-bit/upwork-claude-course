import { useCallback, useEffect, useSyncExternalStore } from "react"
import {
  getPrefs,
  setPrefs,
  type Prefs,
  type Theme,
  type Spacing,
  type FontSize,
  type LineLength,
} from "../lib/storage"

type PrefsListener = () => void
const listeners = new Set<PrefsListener>()

// Cache the snapshot so useSyncExternalStore sees a stable object reference
// between renders. getPrefs() builds a new object on every call (it reads +
// validates from localStorage), and returning that directly would make React
// think the snapshot changed on every render → infinite re-render → crash.
let cachedSnapshot: Prefs | null = null

function subscribe(listener: PrefsListener): () => void {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot(): Prefs {
  if (cachedSnapshot === null) cachedSnapshot = getPrefs()
  return cachedSnapshot
}

function notify(next: Prefs): void {
  cachedSnapshot = next
  listeners.forEach((fn) => fn())
}

function applyPrefsToDOM(prefs: Prefs): void {
  const html = document.documentElement
  html.setAttribute("data-theme", prefs.theme)
  html.setAttribute("data-spacing", prefs.spacing)
  html.setAttribute("data-font-size", prefs.fontSize)
  html.setAttribute("data-line-length", prefs.lineLength)
  // Note: data-focus-mode is managed by lesson pages directly,
  // since focus mode only affects /lesson/:slug routes (PRD US-A3).
}

export function usePrefs() {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getSnapshot)

  useEffect(() => {
    applyPrefsToDOM(prefs)
  }, [prefs])

  const setPref = useCallback(<K extends keyof Prefs>(key: K, value: Prefs[K]) => {
    const current = cachedSnapshot ?? getPrefs()
    const updated = { ...current, [key]: value }
    setPrefs(updated)
    applyPrefsToDOM(updated)
    notify(updated)
  }, [])

  const setTheme = useCallback((v: Theme) => setPref("theme", v), [setPref])
  const setSpacing = useCallback((v: Spacing) => setPref("spacing", v), [setPref])
  const setFontSize = useCallback((v: FontSize) => setPref("fontSize", v), [setPref])
  const setLineLength = useCallback((v: LineLength) => setPref("lineLength", v), [setPref])
  const setFocusMode = useCallback((v: boolean) => setPref("focusMode", v), [setPref])
  const toggleFocusMode = useCallback(() => {
    const current = cachedSnapshot ?? getPrefs()
    setPref("focusMode", !current.focusMode)
  }, [setPref])

  return {
    prefs,
    setPref,
    setTheme,
    setSpacing,
    setFontSize,
    setLineLength,
    setFocusMode,
    toggleFocusMode,
  }
}

export type { Prefs, Theme, Spacing, FontSize, LineLength }
