"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  max: number;
  size: number;
  spark: boolean;
};

// hot core -> magenta -> violet -> cyan
const COLORS = ["255,230,255", "255,43,214", "123,47,255", "0,240,255"];

function makeSprite(rgb: string) {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, `rgba(${rgb},1)`);
  grad.addColorStop(0.4, `rgba(${rgb},0.5)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  return c;
}

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export default function CursorFx() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const canvas = canvasRef.current!;
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const ctx = canvas.getContext("2d")!;
    const sprites = COLORS.map(makeSprite);
    const particles: Particle[] = [];
    const root = document.documentElement;
    root.classList.add("has-custom-cursor");

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let mx = 0;
    let my = 0;
    let rx = 0;
    let ry = 0;
    let lastX = 0;
    let lastY = 0;
    let shown = false;
    let running = false;
    let raf = 0;
    let last = 0;

    const spawnFlame = (x: number, y: number) => {
      if (particles.length > 260) return;
      particles.push({
        x: x + rand(-3, 3),
        y: y + rand(-3, 3),
        vx: rand(-0.4, 0.4),
        vy: rand(-1.4, -0.4),
        age: 0,
        max: rand(28, 50),
        size: rand(22, 40),
        spark: false,
      });
    };

    const spawnBurst = (x: number, y: number) => {
      const n = 16;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + rand(-0.2, 0.2);
        const s = rand(2, 5.5);
        particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          age: 0,
          max: rand(22, 38),
          size: rand(10, 18),
          spark: true,
        });
      }
    };

    const tick = (now: number) => {
      const f = Math.min(2, (now - last) / 16.67 || 1);
      last = now;

      rx += (mx - rx) * Math.min(1, 0.2 * f);
      ry += (my - ry) * Math.min(1, 0.2 * f);
      ring.style.transform = `translate3d(${rx}px,${ry}px,0)`;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.age += f;
        if (p.age >= p.max) {
          particles.splice(i, 1);
          continue;
        }
        if (p.spark) {
          p.vx *= 0.94;
          p.vy = p.vy * 0.94 + 0.06 * f;
        } else {
          p.vx += rand(-0.05, 0.05);
        }
        p.x += p.vx * f;
        p.y += p.vy * f;

        const t = p.age / p.max;
        const s = p.size * (p.spark ? 1 - 0.5 * t : 1 - 0.7 * t);
        const idx = t < 0.18 ? 0 : t < 0.5 ? 1 : t < 0.8 ? 2 : 3;
        ctx.globalAlpha = (1 - t) * (p.spark ? 1 : 0.85);
        ctx.drawImage(sprites[idx], p.x - s / 2, p.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;

      const settled = Math.abs(mx - rx) < 0.3 && Math.abs(my - ry) < 0.3;
      if (particles.length === 0 && settled) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px,${my}px,0)`;
      if (!shown) {
        shown = true;
        rx = mx;
        ry = my;
        lastX = mx;
        lastY = my;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      const dx = mx - lastX;
      const dy = my - lastY;
      const n = Math.min(4, 1 + Math.floor(Math.hypot(dx, dy) / 14));
      for (let i = 0; i < n; i++) {
        const k = (i + 1) / n;
        spawnFlame(lastX + dx * k, lastY + dy * k);
      }
      lastX = mx;
      lastY = my;
      start();
    };

    const onOver = (e: MouseEvent) => {
      const t = e.target as Element | null;
      const view = !!t?.closest?.('[data-cursor="view"]');
      const link =
        !view &&
        !!t?.closest?.('a, button, [role="button"], [data-cursor="link"]');
      ring.classList.toggle("is-view", view);
      ring.classList.toggle("is-link", link);
    };

    const onDown = (e: MouseEvent) => {
      spawnBurst(e.clientX, e.clientY);
      ring.classList.add("is-down");
      start();
    };
    const onUp = () => ring.classList.remove("is-down");

    const onLeave = () => {
      shown = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", resize);
      root.classList.remove("has-custom-cursor");
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="fx-canvas" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        <div className="cursor-ring-inner" />
        <span className="cursor-label">View</span>
      </div>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
    </>
  );
}