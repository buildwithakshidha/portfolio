"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const LINES = [
  "> booting portfolio.exe",
  "> loading modules ........ ok",
  "> compiling neon theme .... ok",
  "> hello, world",
];

export default function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const root = rootRef.current!;
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    const force = new URLSearchParams(window.location.search).has("intro");

    if (reduce || (seen && !force)) {
      root.style.display = "none";
      return;
    }

    html.classList.add("intro-lock");
    const lines = root.querySelectorAll<HTMLElement>(".intro-line");
    const bar = root.querySelector<HTMLElement>(".intro-bar-fill")!;
    const pct = root.querySelector<HTMLElement>(".intro-pct")!;
    const hero = document.querySelectorAll<HTMLElement>("[data-hero]");
    const counter = { v: 0 };

    gsap.set(hero, { autoAlpha: 0, y: 30 });

    const tl = gsap.timeline({
      onComplete: () => {
        root.style.display = "none";
        html.classList.remove("intro-lock");
        try {
          sessionStorage.setItem("intro-seen", "1");
        } catch {}
      },
    });
    tlRef.current = tl;

    tl.to(lines, { autoAlpha: 1, x: 0, duration: 0.25, stagger: 0.15 }, 0)
      .to(
        counter,
        {
          v: 100,
          duration: 1,
          ease: "power2.inOut",
          onUpdate: () => {
            const v = Math.round(counter.v);
            bar.style.width = v + "%";
            pct.textContent = v + "%";
          },
        },
        0
      )
      .to(root, { yPercent: -100, duration: 0.8, ease: "power4.inOut" }, "+=0.1")
      .to(
        hero,
        { autoAlpha: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.1 },
        "-=0.35"
      );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") tl.timeScale(8);
    };
    window.addEventListener("keydown", onKey);

    // safety net: never leave the visitor stuck behind the intro
    const failsafe = window.setTimeout(() => tl.timeScale(8), 5000);

    return () => {
      window.clearTimeout(failsafe);
      window.removeEventListener("keydown", onKey);
      if (tl.progress() < 1) {
        gsap.set(hero, { clearProps: "opacity,visibility,transform" });
      }
      tl.kill();
      html.classList.remove("intro-lock");
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="intro"
      role="status"
      aria-label="Loading portfolio"
    >
      <div className="intro-inner">
        <p className="intro-brand">&lt;AR /&gt;</p>
        <ul className="intro-lines">
          {LINES.map((l) => (
            <li key={l} className="intro-line">
              {l}
            </li>
          ))}
        </ul>
        <div className="intro-bar">
          <div className="intro-bar-fill" />
        </div>
        <p className="intro-pct">0%</p>
      </div>
      <button
        type="button"
        className="intro-skip"
        onClick={() => tlRef.current?.timeScale(8)}
      >
        Skip
      </button>
      <noscript>
        <style>{".intro{display:none}"}</style>
      </noscript>
    </div>
  );
}