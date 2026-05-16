// Progress tracking via localStorage. Lightweight — no server.

const KEY_COMPLETED = "ucc.completedLessons";
const KEY_QUIZ_CONFIDENCE = "ucc.quizConfidence";
const KEY_FLASHCARDS_KNOWN = "ucc.flashcardsKnown";

/** A lesson is "completed" when the user clicks the Mark Complete button. */
export function readCompleted(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY_COMPLETED);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw));
  } catch {
    return new Set();
  }
}

export function setCompleted(slug: string, completed: boolean): Set<string> {
  const set = readCompleted();
  if (completed) set.add(slug);
  else set.delete(slug);
  localStorage.setItem(KEY_COMPLETED, JSON.stringify(Array.from(set)));
  return set;
}

export function isCompleted(slug: string): boolean {
  return readCompleted().has(slug);
}

/** Quiz self-assessment per question index. */
export type Confidence = "shaky" | "confident";

export function readQuizConfidence(): Record<string, Confidence> {
  try {
    const raw = localStorage.getItem(KEY_QUIZ_CONFIDENCE);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function setQuizConfidence(key: string, value: Confidence): void {
  const all = readQuizConfidence();
  all[key] = value;
  localStorage.setItem(KEY_QUIZ_CONFIDENCE, JSON.stringify(all));
}

/** Flashcards: per-card "known"/"review" state. */
export function readFlashcardsKnown(): Set<string> {
  try {
    const raw = localStorage.getItem(KEY_FLASHCARDS_KNOWN);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function setFlashcardKnown(cardId: string, known: boolean): Set<string> {
  const set = readFlashcardsKnown();
  if (known) set.add(cardId);
  else set.delete(cardId);
  localStorage.setItem(KEY_FLASHCARDS_KNOWN, JSON.stringify(Array.from(set)));
  return set;
}

/** Reset all progress — used by the "Reset progress" button. */
export function resetAllProgress(): void {
  localStorage.removeItem(KEY_COMPLETED);
  localStorage.removeItem(KEY_QUIZ_CONFIDENCE);
  localStorage.removeItem(KEY_FLASHCARDS_KNOWN);
}
