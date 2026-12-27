"use client";

import { useState } from "react";
import Link from "next/link";
import MemoryMatch from "./MemoryMatch";
import BrickBreaker from "./BrickBreaker";
import TypingTest from "./TypingTest";
import NeonSnake from "./NeonSnake";

const GAMES = [
  { id: "memory", name: "Memory Match" },
  { id: "bricks", name: "Brick Breaker" },
  { id: "typing", name: "Typing Test" },
  { id: "snake", name: "Neon Snake" },
];

export default function PlayHub({ embedded = false }: { embedded?: boolean }) {
  const [active, setActive] = useState("memory");

  const body = (
    <>
      <div className="flex flex-wrap gap-2">
        {GAMES.map((g) => (
          <button
            key={g.id}
            onClick={() => setActive(g.id)}
            className="rounded-full border px-4 py-1.5 font-mono text-xs"
            style={{
              borderColor: active === g.id ? "#00f0ff" : "rgba(255,255,255,0.2)",
              color: active === g.id ? "#00f0ff" : "#9aa3c7",
            }}
          >
            {g.name}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {active === "memory" && <MemoryMatch />}
        {active === "bricks" && <BrickBreaker />}
        {active === "typing" && <TypingTest />}
         {active === "snake" && <NeonSnake />}
      </div>
    </>
  );

  if (embedded) return <div>{body}</div>;

  return (
    <main className="mx-auto max-w-2xl px-6 py-24">
      <Link href="/" className="contact-link">
        ← Back to portfolio
      </Link>
      <h1 className="glow-text mt-8 text-3xl font-bold text-cyan">&gt; play</h1>
      <p className="mt-2 mb-8 text-[#9aa3c7]">Small games I built with React. Take a break.</p>
      {body}
    </main>
  );
}