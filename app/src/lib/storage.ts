// localStorage utilities for progress and preferences.
// Two keys only: upwork-course:progress:v1 and upwork-course:prefs:v1

const PROGRESS_KEY = 'upwork-course:progress:v1'
const PREFS_KEY = 'upwork-course:prefs:v1'

// --- Progress ---

export interface LessonProgress {
  completedAt: string
  quizPassedAt?: string
}

export interface Progress {
  lessons: Record<string, LessonProgress>
}

const DEFAULT_PROGRESS: Progress = {
  lessons: {},
}

export function getProgress(): Progress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY)
    if (!raw) return DEFAULT_PROGRESS
    const parsed = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_PROGRESS
    if (!parsed.lessons || typeof parsed.lessons !== 'object') {
      return { lessons: {} }
    }
    return parsed as Progress
  } catch {
    return DEFAULT_PROGRESS
  }
}

export function setProgress(progress: Progress): void {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress))
}

export function markLessonComplete(slug: string): void {
  const progress = getProgress()
  if (!progress.lessons[slug]) {
    progress.lessons[slug] = { completedAt: new Date().toISOString() }
  } else {
    progress.lessons[slug].completedAt = new Date().toISOString()
  }
  setProgress(progress)
}

export function markQuizPassed(slug: string): void {
  const progress = getProgress()
  if (!progress.lessons[slug]) {
    progress.lessons[slug] = {
      completedAt: new Date().toISOString(),
      quizPassedAt: new Date().toISOString(),
    }
  } else {
    progress.lessons[slug].quizPassedAt = new Date().toISOString()
  }
  setProgress(progress)
}

export function isLessonComplete(slug: string): boolean {
  return !!getProgress().lessons[slug]?.completedAt
}

export function isQuizPassed(slug: string): boolean {
  return !!getProgress().lessons[slug]?.quizPassedAt
}

export function getLessonProgress(slug: string): LessonProgress | undefined {
  return getProgress().lessons[slug]
}

export function getCompletedLessonSlugs(): string[] {
  const progress = getProgress()
  return Object.keys(progress.lessons).filter(
    (slug) => progress.lessons[slug]?.completedAt
  )
}

// --- Preferences ---

export type Theme = 'light' | 'dark' | 'system'
export type Spacing = 'cozy' | 'comfortable' | 'spacious'
export type FontSize = 'sm' | 'md' | 'lg' | 'xl'
export type LineLength = 'narrow' | 'wide'

export interface Prefs {
  theme: Theme
  spacing: Spacing
  fontSize: FontSize
  lineLength: LineLength
  focusMode: boolean
}

export const DEFAULT_PREFS: Prefs = {
  theme: 'system',
  spacing: 'comfortable',
  fontSize: 'md',
  lineLength: 'narrow',
  focusMode: false,
}

export function getPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY)
    if (!raw) return DEFAULT_PREFS
    const parsed = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return DEFAULT_PREFS
    return {
      theme: isValidTheme(parsed.theme) ? parsed.theme : DEFAULT_PREFS.theme,
      spacing: isValidSpacing(parsed.spacing)
        ? parsed.spacing
        : DEFAULT_PREFS.spacing,
      fontSize: isValidFontSize(parsed.fontSize)
        ? parsed.fontSize
        : DEFAULT_PREFS.fontSize,
      lineLength: isValidLineLength(parsed.lineLength)
        ? parsed.lineLength
        : DEFAULT_PREFS.lineLength,
      focusMode:
        typeof parsed.focusMode === 'boolean'
          ? parsed.focusMode
          : DEFAULT_PREFS.focusMode,
    }
  } catch {
    return DEFAULT_PREFS
  }
}

export function setPrefs(prefs: Prefs): void {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
}

export function updatePref<K extends keyof Prefs>(
  key: K,
  value: Prefs[K]
): Prefs {
  const prefs = getPrefs()
  prefs[key] = value
  setPrefs(prefs)
  return prefs
}

function isValidTheme(v: unknown): v is Theme {
  return v === 'light' || v === 'dark' || v === 'system'
}

function isValidSpacing(v: unknown): v is Spacing {
  return v === 'cozy' || v === 'comfortable' || v === 'spacious'
}

function isValidFontSize(v: unknown): v is FontSize {
  return v === 'sm' || v === 'md' || v === 'lg' || v === 'xl'
}

function isValidLineLength(v: unknown): v is LineLength {
  return v === 'narrow' || v === 'wide'
}

// --- Utilities ---

export function resetProgress(): void {
  localStorage.removeItem(PROGRESS_KEY)
}

export function resetPrefs(): void {
  localStorage.removeItem(PREFS_KEY)
}

export function resetAll(): void {
  resetProgress()
  resetPrefs()
}
