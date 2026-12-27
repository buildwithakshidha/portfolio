"use client";

import { useEffect, useRef, useState } from "react";

const WORDS = ["404", "null", "undefined", "NaN", "500", "CORS", "bug", "timeout", "segfault"];

type Bug = { id: number; word: string; x: number; y: number; speed: number };
type Status = "idle" | "playing" | "over";

export default function BugHunter() {
  const game = useRef({ bugs: [] as Bug[], lives: 3, score: 0, elapsed: 0, lastSpawn: 0 });
  const nextId = useRef(0);

  const [view, setView] = useState({ bugs: [] as Bug[], lives: 3, score: 0 });
  const [status, setStatus] = useState<Status>("idle");
  const [best, setBest] = useState(0);

  // load best score (browser only)
  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("bug-best")) || 0);
    } catch {}
  }, []);

  // game loop
  useEffect(() => {
    if (status !== "playing") return;

    const id = setInterval(() => {
      const g = game.current;
      g.elapsed += 50;

      // spawn a new bug (faster and faster)
      const gap = Math.max(450, 1200 - g.elapsed / 30);
      if (g.elapsed - g.lastSpawn > gap) {
        g.lastSpawn = g.elapsed;
        g.bugs.push({
          id: nextId.current++,
          word: WORDS[Math.floor(Math.random() * WORDS.length)],
          x: 4 + Math.random() * 74,
          y: -5,
          speed: 0.6 + Math.min(1.4, g.elapsed / 30000),
        });
      }

      // move bugs down
      g.bugs.forEach((b) => (b.y += b.speed));

      // bugs that reached the bottom cost a life
      const missed = g.bugs.filter((b) => b.y >= 100).length;
      if (missed > 0) {
        g.lives -= missed;
        g.bugs = g.bugs.filter((b) => b.y < 100);
      }

      setView({
        bugs: g.bugs.map((b) => ({ ...b })),
        lives: Math.max(0, g.lives),
        score: g.score,
      });

      if (g.lives <= 0) {
        setStatus("over");
        try {
          const prev = Number(localStorage.getItem("bug-best")) || 0;
          if (g.score > prev) localStorage.setItem("bug-best", String(g.score));
          setBest(Math.max(prev, g.score));
        } catch {}
      }
    }, 50);

    return () => clearInterval(id);
  }, [status]);

  function start() {
    game.current = { bugs: [], lives: 3, score: 0, elapsed: 0, lastSpawn: 0 };
    setView({ bugs: [], lives: 3, score: 0 });
    setStatus("playing");
  }

  function squash(id: number) {
    const g = game.current;
    g.bugs = g.bugs.filter((b) => b.id !== id);
    g.score += 1;
    setView({
      bugs: g.bugs.map((b) => ({ ...b })),
      lives: Math.max(0, g.lives),
      score: g.score,
    });
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between font-mono text-sm text-[#9aa3c7]">
        <span>
          score: <span className="text-cyan">{view.score}</span>
        </span>
        <span>
          lives: <span className="text-[#ff2bd6]">{"♥".repeat(view.lives) || "-"}</span>
        </span>
        <span>
          best: <span className="text-cyan">{best}</span>
        </span>
      </div>

      <div
        className="relative h-[420px] w-full touch-manipulation select-none overflow-hidden rounded-lg border"
        style={{
          borderColor: "rgba(0,240,255,0.35)",
          background: "rgba(5,6,15,0.7)",
        }}
      >
        {view.bugs.map((b) => (
          <button
            key={b.id}
            onPointerDown={() => squash(b.id)}
            className="absolute rounded-full border px-3 py-1 font-mono text-xs font-bold"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              borderColor: "#ff2bd6",
              color: "#ff2bd6",
              background: "rgba(255,43,214,0.12)",
              boxShadow: "0 0 10px rgba(255,43,214,0.5)",
            }}
          >
            {b.word}
          </button>
        ))}

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[rgba(5,6,15,0.85)] text-center">
            {status === "over" && (
              <p className="font-mono text-[#ff2bd6]">&gt; game over · score {view.score}</p>
            )}
            {status === "idle" && (
              <p className="px-6 font-mono text-sm text-[#9aa3c7]">
                &gt; click the bugs before they reach the bottom
              </p>
            )}
            <button onClick={start} className="contact-link">
              {status === "over" ? "Play again" : "Start"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}