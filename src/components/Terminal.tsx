"use client";

import { useEffect, useRef, useState } from "react";
import { SKILLS, PROJECTS } from "@/data/content";
import { SITE } from "@/data/site";

type Entry = { id: number; cmd: string; out: React.ReactNode };

const COMMANDS = [
  "help",
  "about",
  "skills",
  "projects",
  "contact",
  "resume",
  "goto",
  "github",
  "linkedin",
  "whoami",
  "ls",
  "clear",
];
const SECTIONS = [
  "home",
  "about",
  "skills",
  "projects",
  "experience",
  "achievements",
  "terminal",
  "contact",
];
const CHIPS = ["help", "projects", "skills", "contact"];

function jump(id: string) {
  const a = document.createElement("a");
  a.href = `#${id}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

function openLink(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

function Line({ children }: { children: React.ReactNode }) {
  return <p className="term-line">{children}</p>;
}

function execute(raw: string): React.ReactNode {
  const parts = raw.trim().split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const arg = (parts[1] ?? "").toLowerCase();

  switch (cmd) {
    case "help":
      return (
        <div className="term-out">
          {[
            ["help", "show this list"],
            ["about", "who I am"],
            ["skills", "my tech stack"],
            ["projects", "what I have built"],
            ["contact", "how to reach me"],
            ["resume", "open my resume"],
            ["goto <section>", "jump to a section"],
            ["clear", "clear the screen"],
          ].map(([c, d]) => (
            <Line key={c}>
              <span className="term-key">{c.padEnd(16)}</span>
              {d}
            </Line>
          ))}
        </div>
      );

    case "about":
      return (
        <div className="term-out">
          <Line>
            I&apos;m a final-year engineering student who builds full stack
            web apps with React, FastAPI and Python.
          </Line>
          <Line>
            I&apos;m open to internships, full-time roles and freelance work.
          </Line>
        </div>
      );

    case "whoami":
      return (
        <div className="term-out">
          <Line>{SITE.name} — Full Stack Developer</Line>
        </div>
      );

    case "skills":
      return (
        <div className="term-out">
          {SKILLS.map((s) => (
            <Line key={s.title}>
              <span className="term-key">{(s.title + ":").padEnd(12)}</span>
              {s.items
                .map((i) => i.name + (i.level === "learning" ? "*" : ""))
                .join(", ")}
            </Line>
          ))}
        </div>
      );

    case "projects":
      return (
        <div className="term-out">
          {PROJECTS.map((p) => (
            <div key={p.name} className="term-block">
              <Line>
                <span className="term-key">{p.name}</span> [{p.status}]
              </Line>
              <Line>{p.summary}</Line>
            </div>
          ))}
          <Line>
            Tip: type <span className="term-key">goto projects</span> to see
            them on the page.
          </Line>
        </div>
      );

    case "contact":
      return (
        <div className="term-out">
          <Line>
            <span className="term-key">email </span>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </Line>
          <Line>
            <span className="term-key">linkedin </span>
            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer">
              {SITE.linkedin.replace("https://www.", "")}
            </a>
          </Line>
          <Line>
            <span className="term-key">github </span>
            <a href={SITE.github} target="_blank" rel="noopener noreferrer">
              {SITE.github.replace("https://", "")}
            </a>
          </Line>
        </div>
      );

    case "resume":
      openLink("/resume.pdf");
      return (
        <div className="term-out">
          <Line>Opening resume.pdf in a new tab...</Line>
        </div>
      );

    case "github":
      openLink(SITE.github);
      return (
        <div className="term-out">
          <Line>Opening GitHub...</Line>
        </div>
      );

    case "linkedin":
      openLink(SITE.linkedin);
      return (
        <div className="term-out">
          <Line>Opening LinkedIn...</Line>
        </div>
      );

    case "ls":
      return (
        <div className="term-out">
          <Line>{SECTIONS.join("   ")}</Line>
        </div>
      );

    case "goto":
      if (SECTIONS.includes(arg)) {
        jump(arg);
        return (
          <div className="term-out">
            <Line>Jumping to {arg}...</Line>
          </div>
        );
      }
      return (
        <div className="term-out">
          <Line>Usage: goto &lt;section&gt;</Line>
          <Line>Sections: {SECTIONS.join(", ")}</Line>
        </div>
      );

    case "sudo":
      if (arg === "hire-me") {
        window.setTimeout(() => jump("contact"), 1000);
        return (
          <div className="term-out">
            <Line>[sudo] password for visitor: ********</Line>
            <Line>Permission granted. Good choice. Taking you to contact...</Line>
          </div>
        );
      }
      return (
        <div className="term-out">
          <Line>Nice try. Type help for real commands.</Line>
        </div>
      );

    default:
      return (
        <div className="term-out">
          <Line>
            command not found: {cmd}. Type{" "}
            <span className="term-key">help</span> for commands.
          </Line>
        </div>
      );
  }
}

export default function Terminal() {
  const [history, setHistory] = useState<Entry[]>([
    {
      id: 0,
      cmd: "",
      out: (
        <div className="term-out">
          <Line>
            Welcome! Type <span className="term-key">help</span> to see what I
            can do, or tap a command below.
          </Line>
        </div>
      ),
    },
  ]);
  const [value, setValue] = useState("");
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const idRef = useRef(0);
  const past = useRef<string[]>([]);
  const pos = useRef(0);

  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history]);

  const submit = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    past.current.push(text);
    pos.current = past.current.length;

    if (text.toLowerCase() === "clear") {
      setHistory([]);
      return;
    }
    const out = execute(text);
    setHistory((h) => [...h, { id: ++idRef.current, cmd: text, out }]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (pos.current > 0) {
        pos.current -= 1;
        setValue(past.current[pos.current] ?? "");
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (pos.current < past.current.length - 1) {
        pos.current += 1;
        setValue(past.current[pos.current] ?? "");
      } else {
        pos.current = past.current.length;
        setValue("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const word = value.trim().toLowerCase();
      if (!word || value.includes(" ")) return;
      const match = COMMANDS.find((c) => c.startsWith(word));
      if (match) setValue(match);
    }
  };

  return (
    <div className="term" onClick={() => inputRef.current?.focus()}>
      <div className="term-bar">
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-dot" />
        <span className="term-title">visitor@akshidha: ~</span>
      </div>

      <div
        ref={bodyRef}
        className="term-body"
        role="log"
        aria-live="polite"
        data-lenis-prevent
      >
        {history.map((h) => (
          <div key={h.id}>
            {h.cmd && (
              <p className="term-line">
                <span className="term-prompt">$ </span>
                <span className="term-cmd">{h.cmd}</span>
              </p>
            )}
            {h.out}
          </div>
        ))}
      </div>

      <form
        className="term-form"
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
          setValue("");
        }}
      >
        <span className="term-prompt" aria-hidden="true">
          $
        </span>
        <input
          ref={inputRef}
          className="term-input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKeyDown}
          aria-label="Terminal command"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          placeholder="type a command..."
        />
      </form>

      <div className="term-chips">
        <span className="term-hint">try:</span>
        {CHIPS.map((c) => (
          <button
            key={c}
            type="button"
            className="term-chip"
            onClick={(e) => {
              e.stopPropagation();
              submit(c);
            }}
          >
            {c}
          </button>
        ))}
      </div>
    </div>
  );
}