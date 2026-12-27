"use client";

import { useEffect, useRef, useState } from "react";

const SNIPPETS = [
  "const app = express();",
  'app.get("/", (req, res) => res.send("hi"));',
  "const [count, setCount] = useState(0);",
  '@app.get("/items/{item_id}")',
  "SELECT * FROM users WHERE id = 1;",
  'git commit -m "fix: typo in hero"',
  "async def get_user(id: int):",
  "npm run dev",
];

type Status = "idle" | "playing" | "done";

export default function TypingTest() {
  const inputRef = useRef<HTMLInputElement>(null);
  const startedAt = useRef<number | null>(null);
  const totalKeys = useRef(0);
  const wrongKeys = useRef(0);

  const [target, setTarget] = useState(SNIPPETS[0]);
  const [typed, setTyped] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [result, setResult] = useState({ wpm: 0, acc: 100 });
  const [best, setBest] = useState(0);

  useEffect(() => {
    try {
      setBest(Number(localStorage.getItem("typing-best")) || 0);
    } catch {}
  }, []);

  // put the cursor in the box as soon as the test starts
  useEffect(() => {
    if (status === "playing") inputRef.current?.focus();
  }, [status]);

  function start() {
    const pick = SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)];
    setTarget(pick);
    setTyped("");
    startedAt.current = null;
    totalKeys.current = 0;
    wrongKeys.current = 0;
    setStatus("playing");
  }

  function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const v = e.target.value;
    if (v.length > target.length) return;

    if (startedAt.current === null) startedAt.current = performance.now();

    // count a keystroke only when a letter is added (not on backspace)
    if (v.length > typed.length) {
      totalKeys.current += 1;
      if (v[v.length - 1] !== target[v.length - 1]) wrongKeys.current += 1;
    }
    setTyped(v);

    if (v === target) {
      const minutes = (performance.now() - (startedAt.current ?? performance.now())) / 60000;
      const wpm = Math.round(target.length / 5 / Math.max(minutes, 0.001));
      const acc = Math.round(
        ((totalKeys.current - wrongKeys.current) / totalKeys.current) * 100
      );
      setResult({ wpm, acc });
      setStatus("done");
      try {
        const prev = Number(localStorage.getItem("typing-best")) || 0;
        if (wpm > prev) localStorage.setItem("typing-best", String(wpm));
        setBest(Math.max(prev, wpm));
      } catch {}
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between font-mono text-sm text-[#9aa3c7]">
        <span>
          best: <span className="text-cyan">{best} wpm</span>
        </span>
        <span>
          {status === "playing" ? "type the line below" : "type code, get your speed"}
        </span>
      </div>

      <div
        className="relative rounded-lg border p-6"
        style={{ borderColor: "rgba(0,240,255,0.35)", background: "rgba(5,6,15,0.7)" }}
      >
        <p className="break-all font-mono text-lg leading-relaxed" aria-label={target}>
          {target.split("").map((ch, i) => {
            let color = "#4b5278";
            let extra = {};
            if (i < typed.length) {
              const ok = typed[i] === ch;
              color = ok ? "#00f0ff" : "#ff2bd6";
              if (!ok) extra = { background: "rgba(255,43,214,0.2)" };
            }
            const isCurrent = status === "playing" && i === typed.length;
            return (
              <span
                key={i}
                style={{
                  color,
                  borderBottom: isCurrent ? "2px solid #00f0ff" : "2px solid transparent",
                  ...extra,
                }}
              >
                {ch}
              </span>
            );
          })}
        </p>

        {/* invisible input that sits on top and catches the typing */}
        <input
          ref={inputRef}
          value={typed}
          onChange={onChange}
          disabled={status !== "playing"}
          aria-label="Type the code line shown above"
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className="absolute inset-0 h-full w-full cursor-text opacity-0"
        />
      </div>

      <div className="mt-6 text-center">
        {status === "done" && (
          <p className="mb-4 font-mono text-[#ff2bd6]">
            &gt; {result.wpm} wpm · {result.acc}% accuracy
          </p>
        )}
        {status !== "playing" && (
          <button onClick={start} className="contact-link">
            {status === "idle" ? "Start" : "Try another line"}
          </button>
        )}
      </div>
    </div>
  );
}