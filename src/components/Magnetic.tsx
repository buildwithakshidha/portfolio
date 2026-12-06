"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Magnetic({
  children,
  strength = 0.35,
}: {
  children: React.ReactNode;
  strength?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
    let active = false;

    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const offX = Number(gsap.getProperty(el, "x")) || 0;
      const offY = Number(gsap.getProperty(el, "y")) || 0;
      const cx = r.left + r.width / 2 - offX;
      const cy = r.top + r.height / 2 - offY;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const radius = Math.max(r.width, r.height) / 2 + 60;

      if (Math.hypot(dx, dy) < radius) {
        active = true;
        xTo(dx * strength);
        yTo(dy * strength);
      } else if (active) {
        active = false;
        xTo(0);
        yTo(0);
      }
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      gsap.set(el, { clearProps: "transform" });
    };
  }, [strength]);

  return (
    <span ref={ref} className="magnetic">
      {children}
    </span>
  );
}