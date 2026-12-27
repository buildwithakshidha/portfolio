"use client";

import { useEffect, useRef, useState } from "react";

const W = 480;
const H = 360;
const PAD_W = 80;
const PAD_H = 10;
const PAD_Y = H - 30;
const BALL_R = 6;
const COLS = 8;
const ROWS = 5;
const BRICK_W = 54;
const BRICK_H = 16;
const GAP = 6;
const OFFSET_X = (W - (COLS * BRICK_W + (COLS - 1) * GAP)) / 2;
const OFFSET_Y = 40;
const ROW_COLORS = ["#ff2bd6", "#7b2fff", "#00f0ff", "#7b2fff", "#ff2bd6"];

type Status = "idle" | "playing" | "over" | "won";

function newState() {
  return {
    px: (W - PAD_W) / 2,
    bx: W / 2,
    by: PAD_Y - BALL_R,
    vx: 0,
    vy: 0,
    launched: false,
    lives: 3,
    score: 0,
    bricks: Array.from({ length: ROWS }, () => Array<boolean>(COLS).fill(true)),
  };
}
type GameState = ReturnType<typeof newState>;

function launch(g: GameState) {
  if (g.launched) return;
  g.launched = true;
  g.vx = (Math.random() < 0.5 ? -1 : 1) * 2.2;
  g.vy = -3.4;
}

// moves the game forward one frame
function step(g: GameState, dt: number) {
  let changed = false;
  let result: "playing" | "over" | "won" = "playing";

  if (!g.launched) {
    g.bx = g.px + PAD_W / 2;
    g.by = PAD_Y - BALL_R;
    return { changed, result };
  }

  g.bx += g.vx * dt;
  g.by += g.vy * dt;

  // walls and ceiling
  if (g.bx < BALL_R) {
    g.bx = BALL_R;
    g.vx = Math.abs(g.vx);
  }
  if (g.bx > W - BALL_R) {
    g.bx = W - BALL_R;
    g.vx = -Math.abs(g.vx);
  }
  if (g.by < BALL_R) {
    g.by = BALL_R;
    g.vy = Math.abs(g.vy);
  }

  // paddle (the hit spot changes the angle)
  if (
    g.vy > 0 &&
    g.by + BALL_R >= PAD_Y &&
    g.by + BALL_R <= PAD_Y + PAD_H + 6 &&
    g.bx >= g.px - BALL_R &&
    g.bx <= g.px + PAD_W + BALL_R
  ) {
    const hit = (g.bx - (g.px + PAD_W / 2)) / (PAD_W / 2);
    const speed = Math.hypot(g.vx, g.vy);
    const angle = hit * (Math.PI / 3);
    g.vx = speed * Math.sin(angle);
    g.vy = -speed * Math.cos(angle);
    g.by = PAD_Y - BALL_R;
  }

  // bricks
  outer: for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!g.bricks[r][c]) continue;
      const x = OFFSET_X + c * (BRICK_W + GAP);
      const y = OFFSET_Y + r * (BRICK_H + GAP);
      const cx = Math.max(x, Math.min(g.bx, x + BRICK_W));
      const cy = Math.max(y, Math.min(g.by, y + BRICK_H));
      const dx = g.bx - cx;
      const dy = g.by - cy;
      if (dx * dx + dy * dy <= BALL_R * BALL_R) {
        g.bricks[r][c] = false;
        g.score += 10;
        changed = true;
        if (g.bx >= x && g.bx <= x + BRICK_W) g.vy = -g.vy;
        else g.vx = -g.vx;
        // gets a little faster with every brick
        const speed = Math.hypot(g.vx, g.vy);
        if (speed < 7) {
          g.vx *= 1.015;
          g.vy *= 1.015;
        }
        break outer;
      }
    }
  }

  // ball fell below the paddle
  if (g.by > H + BALL_R) {
    g.lives -= 1;
    g.launched = false;
    changed = true;
    if (g.lives <= 0) result = "over";
  }

  // all bricks gone
  if (g.bricks.every((row) => row.every((alive) => !alive))) result = "won";

  return { changed, result };
}

function draw(ctx: CanvasRenderingContext2D, g: GameState) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#05060f";
  ctx.fillRect(0, 0, W, H);

  // bricks
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (!g.bricks[r][c]) continue;
      const x = OFFSET_X + c * (BRICK_W + GAP);
      const y = OFFSET_Y + r * (BRICK_H + GAP);
      ctx.shadowColor = ROW_COLORS[r];
      ctx.shadowBlur = 10;
      ctx.fillStyle = ROW_COLORS[r];
      ctx.fillRect(x, y, BRICK_W, BRICK_H);
    }
  }

  // paddle
  ctx.shadowColor = "#00f0ff";
  ctx.shadowBlur = 14;
  ctx.fillStyle = "#00f0ff";
  ctx.fillRect(g.px, PAD_Y, PAD_W, PAD_H);

  // ball
  ctx.beginPath();
  ctx.arc(g.bx, g.by, BALL_R, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  ctx.shadowBlur = 0;
}

export default function BrickBreaker() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const game = useRef<GameState>(newState());

  const [status, setStatus] = useState<Status>("idle");
  const [hud, setHud] = useState({ score: 0, lives: 3 });
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("brick-best")) || 0);
    } catch {}
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // not playing: just draw the board once
    if (status !== "playing") {
      draw(ctx, game.current);
      return;
    }

    let raf = 0;
    let last = performance.now();

    function finish(result: "over" | "won") {
      setStatus(result);
      try {
        const prev = Number(localStorage.getItem("brick-best")) || 0;
        const score = game.current.score;
        if (score > prev) localStorage.setItem("brick-best", String(score));
        setBest(Math.max(prev, score));
      } catch {}
    }

    function loop(t: number) {
      const dt = Math.min(3, (t - last) / 16.67);
      last = t;

      const g = game.current;
      const r = step(g, dt);
      if (r.changed) setHud({ score: g.score, lives: Math.max(0, g.lives) });
      draw(ctx!, g);

      if (r.result !== "playing") {
        finish(r.result);
        return;
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    function onKey(e: KeyboardEvent) {
      const box = canvas!.getBoundingClientRect();
      if (box.bottom < 0 || box.top > window.innerHeight) return;
      const g = game.current;
      if (e.key === "ArrowLeft") {
        g.px = Math.max(0, g.px - 28);
        e.preventDefault();
      } else if (e.key === "ArrowRight") {
        g.px = Math.min(W - PAD_W, g.px + 28);
        e.preventDefault();
      } else if (e.key === " ") {
        launch(g);
        e.preventDefault();
      }
    }
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKey);
    };
  }, [status]);

  function start() {
    game.current = newState();
    setHud({ score: 0, lives: 3 });
    setStatus("playing");
  }

  function onMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (W / rect.width);
    game.current.px = Math.max(0, Math.min(W - PAD_W, x - PAD_W / 2));
  }

  function onDown() {
    if (status === "playing") launch(game.current);
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between font-mono text-sm text-[#9aa3c7]">
        <span>
          score: <span className="text-cyan">{hud.score}</span>
        </span>
        <span>
          lives: <span className="text-[#ff2bd6]">{"♥".repeat(hud.lives) || "-"}</span>
        </span>
        <span>
          best: <span className="text-cyan">{best}</span>
        </span>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onPointerMove={onMove}
          onPointerDown={onDown}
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
              <p className="font-mono text-[#ff2bd6]">&gt; game over · score {hud.score}</p>
            )}
            {status === "won" && (
              <p className="font-mono text-[#00f0ff]">&gt; all bricks cleared · score {hud.score} 🎉</p>
            )}
            {status === "idle" && (
              <p className="px-6 font-mono text-sm text-[#9aa3c7]">
                &gt; move the mouse (or finger) to steer, click to launch the ball
              </p>
            )}
            <button onClick={start} className="contact-link">
              {status === "idle" ? "Start" : "Play again"}
            </button>
          </div>
        )}
      </div>

      <p className="mt-3 font-mono text-xs text-[#9aa3c7]">
        mouse or touch to move · click or space to launch · arrow keys also work
      </p>
    </div>
  );
}