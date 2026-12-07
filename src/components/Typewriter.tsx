"use client";

import { useEffect, useState } from "react";

type Props = { roles: string[] };

export default function Typewriter({ roles }: Props) {
  // First role is shown fully on load (no blank flash, no hydration mismatch)
  const [text, setText] = useState(roles[0]);
  const key = roles.join("|");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let i = 0;
    let n = roles[0].length;
    let deleting = true; // hold the first role, then start deleting
    let t: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[i];
      if (deleting) {
        n--;
        setText(word.slice(0, n));
        if (n === 0) {
          deleting = false;
          i = (i + 1) % roles.length;
          t = setTimeout(tick, 250);
          return;
        }
        t = setTimeout(tick, 35);
      } else {
        n++;
        setText(word.slice(0, n));
        if (n === word.length) {
          deleting = true;
          t = setTimeout(tick, 1800);
          return;
        }
        t = setTimeout(tick, 70);
      }
    };

    t = setTimeout(tick, 2200);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <>
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">
        {text}
        <span className="tw-caret" />
      </span>
    </>
  );
}