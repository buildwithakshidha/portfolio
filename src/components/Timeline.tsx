"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EXPERIENCE } from "@/data/experience";

export default function Timeline() {
  const root = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = root.current!;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".tl-item"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((i) => i.classList.add("is-active"));
      fill.current!.style.transform = "scaleY(1)";
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.4,
          },
        }
      );
      items.forEach((item) => {
        ScrollTrigger.create({
          trigger: item,
          start: "top 65%",
          onEnter: () => item.classList.add("is-active"),
          onLeaveBack: () => item.classList.remove("is-active"),
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="tl">
      <span className="tl-track" aria-hidden="true" />
      <span ref={fill} className="tl-fill" aria-hidden="true" />
      <ol className="tl-list">
        {EXPERIENCE.map((r) => (
          <li key={r.company} data-reveal className="tl-item">
            <span className="tl-node" aria-hidden="true" />
            <p className="tl-meta">
              {r.period} · {r.mode}
            </p>
            <h3 className="tl-role">{r.role}</h3>
            <p className="tl-company">{r.company}</p>
            <ul className="tl-points">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {r.proof.length > 0 && (
              <ul className="tl-proofs">
                {r.proof.map((p) => (
                  <li key={p.href}>
                    <a
                      className="tl-link"
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}