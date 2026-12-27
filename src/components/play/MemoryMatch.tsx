"use client";

import { useEffect, useState } from "react";

const TECH = ["React", "Next.js", "Python", "FastAPI", "Tailwind", "MongoDB", "Git", "SQL"];

type Card = { id: number; label: string };

function makeDeck(): Card[] {
  const deck = [...TECH, ...TECH].map((label, i) => ({ id: i, label }));
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export default function MemoryMatch() {
  const [deck, setDeck] = useState<Card[]>([]);
  const [open, setOpen] = useState<number[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);

  // shuffle only in the browser, so the server and browser never disagree
  useEffect(() => {
    setDeck(makeDeck());
  }, []);

  function flip(index: number) {
    if (open.length === 2 || open.includes(index)) return;
    if (matched.includes(deck[index].label)) return;

    const next = [...open, index];
    setOpen(next);

    if (next.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = next;
      if (deck[a].label === deck[b].label) {
        setMatched((m) => [...m, deck[a].label]);
        setOpen([]);
      } else {
        setTimeout(() => setOpen([]), 700);
      }
    }
  }

  function restart() {
    setDeck(makeDeck());
    setOpen([]);
    setMatched([]);
    setMoves(0);
  }

  const won = matched.length === TECH.length;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between font-mono text-sm text-[#9aa3c7]">
        <span>
          moves: <span className="text-cyan">{moves}</span>
        </span>
        <span>
          pairs: <span className="text-cyan">{matched.length}</span> / {TECH.length}
        </span>
        <button onClick={restart} className="contact-link">
          Restart
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {deck.map((card, i) => {
          const shown = open.includes(i) || matched.includes(card.label);
          return (
            <button
              key={card.id}
              onClick={() => flip(i)}
              aria-label={shown ? card.label : "hidden card"}
              className="flex aspect-square items-center justify-center rounded-lg border text-sm font-bold transition-all duration-300 sm:text-base"
              style={{
                borderColor: shown ? "#00f0ff" : "rgba(123,47,255,0.5)",
                background: shown ? "rgba(0,240,255,0.1)" : "rgba(123,47,255,0.08)",
                color: shown ? "#00f0ff" : "#7b2fff",
                boxShadow: matched.includes(card.label)
                  ? "0 0 14px rgba(0,240,255,0.5)"
                  : "none",
              }}
            >
              {shown ? card.label : "?"}
            </button>
          );
        })}
      </div>

      {won && (
        <p className="mt-6 text-center font-mono text-[#ff2bd6]">
          &gt; you won in {moves} moves 🎉
        </p>
      )}
    </div>
  );
}