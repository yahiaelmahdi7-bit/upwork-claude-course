import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { DECKS, allCards, deckById } from "../data/flashcards";
import { readFlashcardsKnown } from "../data/progress";
import { Flashcards } from "../components/Flashcards";
import { ProgressBar } from "../components/ProgressBar";

export function FlashcardsPage() {
  const { deckId } = useParams<{ deckId: string }>();
  const navigate = useNavigate();
  const [, force] = useState(0);
  const known = readFlashcardsKnown();

  const isAll = deckId === "all";
  const selected = isAll ? null : deckId ? deckById(deckId) : null;

  const allUnknown = useMemo(
    () => allCards().filter((c) => !known.has(c.id)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [deckId]
  );

  if (selected || isAll) {
    const cards = isAll ? allUnknown : selected!.cards;
    const accent = isAll ? "var(--primary)" : selected!.accent;
    const title = isAll ? "Review unknown" : selected!.title;
    const description = isAll
      ? "All cards across every deck you haven't marked known yet."
      : selected!.description;

    return (
      <div className="mx-auto max-w-3xl px-5 py-12">
        <Link
          to="/flashcards"
          className="label-mono hover:text-[var(--foreground)]"
        >
          ← All decks
        </Link>

        <header className="mt-6 mb-8">
          <div className="label-mono mb-2">Flashcards</div>
          <h1 className="font-serif text-4xl tracking-tight" style={{ fontWeight: 500 }}>
            {title}
          </h1>
          <p className="mt-3 leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {description}
          </p>
        </header>

        {cards.length === 0 ? (
          <div
            className="rounded-2xl p-8 text-center"
            style={{
              border: "1px solid color-mix(in oklab, var(--success) 35%, var(--border))",
              background: "color-mix(in oklab, var(--success) 6%, var(--card))",
            }}
          >
            <div className="font-serif text-3xl mb-3" style={{ fontWeight: 500 }}>
              Nothing left to review.
            </div>
            <p className="text-sm mb-4" style={{ color: "var(--muted-foreground)" }}>
              You&apos;ve marked every card across every deck as known.
            </p>
            <Link
              to="/flashcards"
              className="underline underline-offset-4 text-sm"
              style={{ color: "var(--primary)" }}
            >
              Back to decks
            </Link>
          </div>
        ) : (
          <Flashcards cards={cards} accent={accent} />
        )}
      </div>
    );
  }

  const totalKnown = known.size;
  const totalCards = allCards().length;
  const overallPct = totalCards ? totalKnown / totalCards : 0;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 md:py-16">
      <header className="mb-10">
        <div className="label-mono mb-2">Active recall</div>
        <h1 className="font-serif text-5xl tracking-tight text-balance mb-3" style={{ fontWeight: 500 }}>
          Flashcards.
        </h1>
        <p
          className="max-w-2xl text-lg leading-relaxed"
          style={{ color: "var(--muted-foreground)" }}
        >
          The course&apos;s load-bearing ideas, distilled to one card each. Click a deck,
          flip cards, mark what you know.
        </p>

        <div className="mt-7 max-w-xl">
          <ProgressBar
            value={overallPct}
            accent="var(--primary)"
            label={`Overall mastery — ${totalKnown}/${totalCards} cards`}
          />
        </div>

        {totalKnown > 0 && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => navigate("/flashcards/all")}
              className="rounded-lg px-4 py-2 text-sm font-medium"
              style={{ background: "var(--primary)", color: "var(--primary-foreground)" }}
            >
              Review unknown ({totalCards - totalKnown})
            </button>
            <button
              onClick={() => {
                if (
                  confirm(
                    "Reset all flashcard progress? This wipes the 'known' marks on every card across every deck."
                  )
                ) {
                  localStorage.removeItem("ucc.flashcardsKnown");
                  force((x) => x + 1);
                }
              }}
              className="label-mono hover:text-[var(--foreground)] underline underline-offset-4"
            >
              reset flashcards
            </button>
          </div>
        )}
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DECKS.map((d) => {
          const knownInDeck = d.cards.filter((c) => known.has(c.id)).length;
          const pct = d.cards.length ? knownInDeck / d.cards.length : 0;
          const isMastered = knownInDeck === d.cards.length && d.cards.length > 0;
          return (
            <Link
              key={d.id}
              to={`/flashcards/${d.id}`}
              className="group rounded-2xl p-6 transition-colors"
              style={{
                border: "1px solid var(--border)",
                background: "var(--card)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border-strong)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              }}
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-xl" style={{ fontWeight: 500 }}>
                    {d.title}
                  </h3>
                  <p
                    className="text-sm mt-1 leading-relaxed line-clamp-2"
                    style={{ color: "var(--muted-foreground)" }}
                  >
                    {d.description}
                  </p>
                </div>
                <span
                  className="label-mono whitespace-nowrap"
                  style={{ color: d.accent }}
                >
                  {d.cards.length} cards
                </span>
              </div>

              <ProgressBar
                value={pct}
                accent={d.accent}
                label={isMastered ? "Mastered ✓" : `${knownInDeck}/${d.cards.length} known`}
                size="sm"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
