import { useState, useEffect, useCallback } from "react";
import { getQuizQuestions, type QuizQuestion } from "../data/quizzes";
import { getProgress, setProgress, markQuizPassed, isQuizPassed } from "../lib/storage";

interface QuizProps {
  lessonSlug: string;
  /** Fallback questions from lesson markdown (used if no override in quizzes.ts) */
  fallbackQuestions: string[];
  accent: string;
}

type QuestionState = "unanswered" | "confident" | "shaky" | "correct" | "incorrect";

interface QuizState {
  [questionIndex: number]: QuestionState;
}

const QUIZ_STATE_KEY = "upwork-course:quiz-state:v1";

function getQuizState(): Record<string, QuizState> {
  try {
    const raw = localStorage.getItem(QUIZ_STATE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveQuizState(slug: string, state: QuizState): void {
  const all = getQuizState();
  all[slug] = state;
  localStorage.setItem(QUIZ_STATE_KEY, JSON.stringify(all));
}

function getSlugState(slug: string): QuizState {
  return getQuizState()[slug] ?? {};
}

export function Quiz({ lessonSlug, fallbackQuestions, accent }: QuizProps) {
  const questions = getQuizQuestions(lessonSlug, fallbackQuestions);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [states, setStates] = useState<QuizState>(() => getSlugState(lessonSlug));
  const [passed, setPassed] = useState(() => isQuizPassed(lessonSlug));

  // Reset state when lesson changes
  useEffect(() => {
    setIndex(0);
    setRevealed(false);
    setSelectedChoice(null);
    setStates(getSlugState(lessonSlug));
    setPassed(isQuizPassed(lessonSlug));
  }, [lessonSlug]);

  const total = questions.length;
  if (total === 0) return null;

  const q = questions[index];
  const currentState = states[index] ?? "unanswered";

  const isComplete = useCallback(() => {
    return questions.every((_, i) => {
      const s = states[i];
      return s === "confident" || s === "correct";
    });
  }, [questions, states]);

  // Check and mark quiz passed
  useEffect(() => {
    if (!passed && isComplete()) {
      markQuizPassed(lessonSlug);
      setPassed(true);
    }
  }, [states, passed, lessonSlug, isComplete]);

  function updateState(qIndex: number, newState: QuestionState) {
    const updated = { ...states, [qIndex]: newState };
    setStates(updated);
    saveQuizState(lessonSlug, updated);
  }

  function recordRecall(confidence: "confident" | "shaky") {
    updateState(index, confidence);
    if (index < total - 1) {
      setIndex(index + 1);
      setRevealed(false);
    }
  }

  function submitMcq() {
    if (selectedChoice === null || q.format !== "mcq") return;
    const correct = selectedChoice === q.correctIndex;
    updateState(index, correct ? "correct" : "incorrect");
  }

  function nextQuestion() {
    if (index < total - 1) {
      setIndex(index + 1);
      setRevealed(false);
      setSelectedChoice(null);
    }
  }

  function retryMcq() {
    setSelectedChoice(null);
    updateState(index, "unanswered");
  }

  const passedCount = questions.filter((_, i) => {
    const s = states[i];
    return s === "confident" || s === "correct";
  }).length;

  return (
    <section
      className="mt-2 rounded-2xl p-6 md:p-8"
      style={{
        border: "1px solid var(--border)",
        background: "var(--card)",
      }}
    >
      <header className="flex items-center justify-between mb-6">
        <div>
          <div className="label-mono mb-1">Self-check</div>
          <h3 className="font-serif text-2xl" style={{ fontWeight: 500 }}>
            Can you answer these?
          </h3>
        </div>
        <div className="label-mono tabular-nums">
          {passed ? (
            <span style={{ color: "var(--success)" }}>✓ Passed</span>
          ) : (
            <>{passedCount}/{total} confident</>
          )}
        </div>
      </header>

      {/* Progress dots */}
      <div className="flex items-center gap-1.5 mb-5">
        {questions.map((_, i) => {
          const state = states[i] ?? "unanswered";
          const bg =
            state === "confident" || state === "correct"
              ? accent
              : state === "shaky"
              ? "var(--muted-foreground)"
              : state === "incorrect"
              ? "var(--destructive)"
              : "var(--secondary)";
          return (
            <button
              key={i}
              onClick={() => {
                setIndex(i);
                setRevealed(false);
                setSelectedChoice(null);
              }}
              className="flex-1 min-h-[44px] flex items-center justify-center transition-all"
              aria-label={`Go to question ${i + 1}`}
            >
              <span
                className="w-full h-1.5 rounded-full"
                style={{
                  background: bg,
                  outline: i === index ? `2px solid ${accent}` : "none",
                  outlineOffset: "2px",
                }}
              />
            </button>
          );
        })}
      </div>

      <div className="min-h-[160px]">
        <div className="label-mono mb-2 tabular-nums">
          Question {index + 1} of {total}
          {q.format === "mcq" && (
            <span className="ml-2 text-[var(--muted-foreground)]">· Multiple choice</span>
          )}
        </div>
        <p className="font-serif text-2xl leading-snug" style={{ fontWeight: 500 }}>
          {q.prompt}
        </p>

        {/* Free-recall format */}
        {q.format === "recall" && (
          <>
            {!revealed ? (
              <button
                onClick={() => setRevealed(true)}
                className="mt-6 inline-flex items-center gap-2 rounded-lg px-4 py-3 min-h-[44px] text-sm transition-colors hover:bg-[var(--secondary)]"
                style={{ border: "1px solid var(--border)" }}
              >
                <span>Think first, then click →</span>
                <span style={{ color: "var(--muted-foreground)" }}>reveal prompt</span>
              </button>
            ) : (
              <div className="mt-6">
                <div
                  className="rounded-xl p-4 mb-4"
                  style={{
                    background: "var(--surface)",
                    borderLeft: `3px solid ${accent}`,
                  }}
                >
                  <p className="text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                    Say it out loud, write it in your own words, or scroll up to verify.
                    Then mark yourself honestly.
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => recordRecall("confident")}
                    className="flex-1 rounded-lg px-4 py-3 min-h-[48px] text-sm font-medium"
                    style={{
                      background: "var(--primary)",
                      color: "var(--primary-foreground)",
                    }}
                  >
                    ✓ I've got it
                  </button>
                  <button
                    onClick={() => recordRecall("shaky")}
                    className="flex-1 rounded-lg px-4 py-3 min-h-[48px] text-sm font-medium hover:bg-[var(--secondary)] transition-colors"
                    style={{ border: "1px solid var(--border)" }}
                  >
                    ↻ Come back later
                  </button>
                </div>
                {currentState !== "unanswered" && (
                  <div className="mt-3 label-mono">
                    Last marked: {currentState === "confident" ? "confident" : "shaky"}
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {/* MCQ format */}
        {q.format === "mcq" && (
          <div className="mt-6">
            {currentState === "unanswered" || currentState === "shaky" ? (
              <>
                <div className="space-y-2">
                  {q.choices.map((choice, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedChoice(i)}
                      className="w-full text-left rounded-lg px-4 py-3 min-h-[44px] text-sm transition-colors"
                      style={{
                        border: selectedChoice === i
                          ? `2px solid ${accent}`
                          : "1px solid var(--border)",
                        background: selectedChoice === i ? "var(--surface)" : "transparent",
                      }}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      {choice}
                    </button>
                  ))}
                </div>
                <button
                  onClick={submitMcq}
                  disabled={selectedChoice === null}
                  className="mt-4 rounded-lg px-6 py-3 min-h-[48px] text-sm font-medium transition-opacity disabled:opacity-50"
                  style={{
                    background: "var(--primary)",
                    color: "var(--primary-foreground)",
                  }}
                >
                  Check answer
                </button>
              </>
            ) : (
              <div className="space-y-3">
                {q.choices.map((choice, i) => {
                  const isCorrect = i === q.correctIndex;
                  const wasSelected = selectedChoice === i;
                  return (
                    <div
                      key={i}
                      className="rounded-lg px-4 py-3 text-sm"
                      style={{
                        border: isCorrect
                          ? "2px solid var(--success)"
                          : wasSelected && currentState === "incorrect"
                          ? "2px solid var(--destructive)"
                          : "1px solid var(--border)",
                        background: isCorrect ? "color-mix(in oklab, var(--success) 10%, var(--card))" : "transparent",
                      }}
                    >
                      <span className="font-medium mr-2">{String.fromCharCode(65 + i)}.</span>
                      {choice}
                      {isCorrect && <span className="ml-2 text-[var(--success)]">✓</span>}
                      {wasSelected && !isCorrect && currentState === "incorrect" && (
                        <span className="ml-2 text-[var(--destructive)]">✗</span>
                      )}
                    </div>
                  );
                })}
                <div className="flex gap-2 mt-4">
                  {currentState === "incorrect" && (
                    <button
                      onClick={retryMcq}
                      className="rounded-lg px-4 py-3 min-h-[44px] text-sm font-medium hover:bg-[var(--secondary)] transition-colors"
                      style={{ border: "1px solid var(--border)" }}
                    >
                      Try again
                    </button>
                  )}
                  {index < total - 1 && (
                    <button
                      onClick={nextQuestion}
                      className="rounded-lg px-4 py-3 min-h-[44px] text-sm font-medium"
                      style={{
                        background: "var(--primary)",
                        color: "var(--primary-foreground)",
                      }}
                    >
                      Next question →
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
