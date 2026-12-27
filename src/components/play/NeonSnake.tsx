"use client";

import { useEffect, useRef, useState } from "react";

const N = 20;
const CELL = 18;
const SIZE = N * CELL;

type P = { x: number; y: number };
type Status = "idle" | "playing" | "over";

function placeFood(snake: P[]): P {
  let f: P = { x: 0, y: 0 };
  for (let i = 0; i < 200; i++) {
    f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
    if (!snake.some((s) => s.x === f.x && s.y === f.y)) break;
  }
  return f;
}

function newState() {
  const snake: P[] = [
    { x: 10, y: 10 },
    { x: 9, y: 10 },
    { x: 8, y: 10 },
  ];
  return {
    snake,
    dir: { x: 1, y: 0 } as P,
    next: { x: 1, y: 0 } as P,
    food: { x: 15, y: 10 } as P,
    score: 0,
  };
}
type GameState = ReturnType<typeof newState>;

function turn(g: GameState, x: number, y: number) {
  // can't turn straight back into yourself
  if (x === -g.dir.x && y === -g.dir.y) return;
  g.next = { x, y };
}

// one move of the snake
function step(g: GameState): "ok" | "ate" | "dead" {
  g.dir = g.next;
  const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };

  if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N) return "dead";

  const eats = head.x === g.food.x && head.y === g.food.y;
  const body = eats ? g.snake : g.snake.slice(0, -1);
  if (body.some((s) => s.x === head.x && s.y === head.y)) return "dead";

  g.snake.unshift(head);
  if (eats) {
    g.score += 10;
    g.food = placeFood(g.snake);
    return "ate";
  }
  g.snake.pop();
  return "ok";
}

function draw(ctx: CanvasRenderingContext2D, g: GameState) {
  ctx.clearRect(0, 0, SIZE, SIZE);
  ctx.fillStyle = "#05060f";
  ctx.fillRect(0, 0, SIZE, SIZE);

  // faint grid
  ctx.strokeStyle = "rgba(0,240,255,0.06)";
  ctx.lineWidth = 1;
  for (let i = 1; i < N; i++) {
    ctx.beginPath();
    ctx.moveTo(i * CELL, 0);
    ctx.lineTo(i * CELL, SIZE);
    ctx.moveTo(0, i * CELL);
    ctx.lineTo(SIZE, i * CELL);
    ctx.stroke();
  }

  // food
  ctx.shadowColor = "#ff2bd6";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#ff2bd6";
  ctx.beginPath();
  ctx.arc(g.food.x * CELL + CELL / 2, g.food.y * CELL + CELL / 2, CELL / 2 - 3, 0, Math.PI * 2);
  ctx.fill();

  // snake (the tail fades out)
  ctx.shadowColor = "#00f0ff";
  ctx.shadowBlur = 10;
  g.snake.forEach((s, i) => {
    const alpha = Math.max(0.35, 1 - i / (g.snake.length + 4));
    ctx.fillStyle = i === 0 ? "#ffffff" : `rgba(0,240,255,${alpha})`;
    ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
  });
  ctx.shadowBlur = 0;
}

export default function NeonSnake() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<GameState>(newState());
  const swipe = useRef<P | null>(null);

  const [status, setStatus] = useState<Status>("idle");
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("snake-best")) || 0);
    } catch {}
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (status !== "playing") {
      draw(ctx, game.current);
      return;
    }

    let timer = 0;

    function tick() {
      const g = game.current;
      const r = step(g);
      if (r === "ate") setScore(g.score);
      draw(ctx!, g);

      if (r === "dead") {
        setStatus("over");
        try {
          const prev = Number(localStorage.getItem("snake-best")) || 0;
          if (g.score > prev) localStorage.setItem("snake-best", String(g.score));
          setBest(Math.max(prev, g.score));
        } catch {}
        return;
      }
      // faster as the score grows
      const delay = Math.max(65, 130 - Math.floor(g.score / 30) * 5);
      timer = window.setTimeout(tick, delay);
    }
    timer = window.setTimeout(tick, 130);

    function onKey(e: KeyboardEvent) {
      const box = canvas!.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;

      const g = game.current;
      const k = e.key.toLowerCase();
      if (k === "arrowup" || k === "w") turn(g, 0, -1);
      else if (k === "arrowdown" || k === "s") turn(g, 0, 1);
      else if (k === "arrowleft" || k === "a") turn(g, -1, 0);
      else if (k === "arrowright" || k === "d") turn(g, 1, 0);
      else return;
      e.preventDefault();
    }
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", onKey);
    };
  }, [status]);

  function start() {
    game.current = newState();
    setScore(0);
    setStatus("playing");
  }

  // swipe / drag to steer on phones
  function onDown(e: React.PointerEvent<HTMLCanvasElement>) {
    swipe.current = { x: e.clientX, y: e.clientY };
  }
  function onMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const s = swipe.current;
    if (!s || status !== "playing") return;
    const dx = e.clientX - s.x;
    const dy = e.clientY - s.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) turn(game.current, dx > 0 ? 1 : -1, 0);
    else turn(game.current, 0, dy > 0 ? 1 : -1);
    swipe.current = { x: e.clientX, y: e.clientY };
  }
  function onUp() {
    swipe.current = null;
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between font-mono text-sm text-[#9aa3c7]">
        <span>
          score: <span className="text-cyan">{score}</span>
        </span>
        <span>
          best: <span className="text-cyan">{best}</span>
        </span>
      </div>

      <div className="relative mx-auto" style={{ maxWidth: 400 }}>
        <canvas
          ref={canvasRef}
          width={SIZE}
          height={SIZE}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          className="block w-full rounded-lg border"
          style={{
            borderColor: "rgba(0,240,255,0.35)",
            touchAction: "none",
            height: "auto",
          }}
        />

        {status !== "playing" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-[rgba(5,6,15,0.85)] text-center">
            {status === "over" && (
              <p className="font-mono text-[#ff2bd6]">&gt; game over · score {score}</p>
            )}
            {status === "idle" && (
              <p className="px-6 font-mono text-sm text-[#9aa3c7]">
                &gt; eat the pink dots, don&apos;t hit the walls or yourself
              </p>
            )}
            <button onClick={start} className="contact-link">
              {status === "idle" ? "Start" : "Play again"}
            </button>
          </div>
        )}
      </div>

      <p className="mt-3 text-center font-mono text-xs text-[#9aa3c7]">
        arrow keys or WASD · swipe on phone
      </p>
    </div>
  );
}