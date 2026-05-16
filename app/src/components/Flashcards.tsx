import { useEffect, useMemo, useState } from "react";
import {
  readFlashcardsKnown,
  setFlashcardKnown,
} from "../data/progress";

export interface Flashcard {
  id: string;
  deck: string;
  /** Front of the card — usually a question or term. */
  front: string;
  /** Back of the card — the answer or explanation. */
  back: string;
  /** Optional pointer back to the lesson where this concept lives. */
  lessonSlug?: string;
}

interface FlashcardsProps {
  cards: Flashcard[];
  accent?: string;
  /** Shuffle deck order on mount. Default true. */
  shuffle?: boolean;
}

function shuffleArr<T>(arr: T[]): T[] {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function Flashcards({ cards, accent = "var(--primary)", shuffle = true }: FlashcardsProps) {
  const initial = useMemo(() => (shuffle ? shuffleArr(cards) : [...cards]), [cards, shuffle]);
  const [deck, setDeck] = useState(initial);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<Set<string>>(() => readFlashcardsKnown());

  useEffect(() => {
    setDeck(initial);
    setIndex(0);
    setFlipped(false);
  }, [initial]);

  if (deck.length === 0) return null;
  const card = deck[index];
  const total = deck.length;
  const reviewed = index + 1;
  const knownInDeck = deck.filter((c) => known.has(c.id)).length;

  function mark(remembered: boolean) {
    const next = setFlashcardKnown(card.id, remembered);
    setKnown(new Set(next));
    if (index < total - 1) {
      setIndex(index + 1);
      setFlipped(false);
    } else {
      // End of deck — shuffle the unknown ones for another pass.
      const unknownCards = deck.filter((c) => !next.has(c.id));
      if (unknownCards.length > 0) {
        setDeck(shuffleArr(unknownCards));
        setIndex(0);
        setFlipped(false);
      }
    }
  }

  function restart() {
    setDeck(shuffleArr(cards));
    setIndex(0);
    setFlipped(false);
  }

  const isFinished = knownInDeck === cards.length;

  return (
    <div
      className="rounded-2xl p-6"
      style={{ border: "1px solid var(--border)", background: "var(--card)" }}
    >
      <header className="flex items-center justify-between mb-5 label-mono">
        <div className="tabular-nums">
          Card {reviewed} of {total} in this pass
        </div>
        <div className="tabular-nums">
          {knownInDeck}/{cards.length} known total
        </div>
      </header>

      <div className="relative" style={{ perspective: "1200px" }}>
        <button
          onClick={() => setFlipped(!flipped)}
          aria-label="Flip card"
          className="w-full aspect-[16/9] text-left transition-transform duration-500"
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0)",
          }}
        >
          <div
            className="absolute inset-0 rounded-2xl p-8 flex items-center justify-center"
            style={{
              backfaceVisibility: "hidden",
              border: "1px solid var(--border)",
              background: "var(--surface)",
            }}
          >
            <p className="font-serif text-2xl md:text-3xl leading-snug text-balance"
               style={{ fontWeight: 500 }}>
              {card.front}
            </p>
            <div className="absolute bottom-3 right-4 label-mono">
              click to flip →
            </div>
          </div>
          <div
            className="absolute inset-0 rounded-2xl p-8 flex items-center justify-center"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
              border: `1px solid ${accent}`,
              background: "var(--card)",
            }}
          >
            <p className="text-lg md:text-xl leading-relaxed text-pretty whitespace-pre-line">
              {card.back}
            </p>
            <div className="absolute bottom-3 right-4 label-mono">
              click to flip back
            </div>
          </div>
        </button>
      </div>

      <div className="mt-6 flex flex-col md:flex-row gap-2">
        <button
          onClick={() => mark(true)}
          className="flex-1 rounded-lg px-4 py-3 text-sm font-medium"
          style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
        >
          ✓ Knew it
        </button>
        <button
          onClick={() => mark(false)}
          className="flex-1 rounded-lg px-4 py-3 text-sm font-medium hover:bg-[var(--secondary)] transition-colors"
          style={{ border: "1px solid var(--border)" }}
        >
          ↻ Review again
        </button>
      </div>

      {isFinished && (
        <div className="mt-5 text-center">
          <div className="text-sm mb-3" style={{ color: "var(--muted-foreground)" }}>
            You&apos;ve marked every card as known. Run it again to keep it sharp.
          </div>
          <button
            onClick={restart}
            className="text-sm underline underline-offset-4"
            style={{ color: "var(--primary)" }}
          >
            Restart the deck
          </button>
        </div>
      )}
    </div>
  );
}
