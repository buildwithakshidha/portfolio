"use client";

import { useState } from "react";
import Magnetic from "@/components/Magnetic";

const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <header className="site-nav">
        <a href="#home" className="nav-logo">
          &lt;AR /&gt;
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <nav
          id="nav-menu"
          aria-label="Main"
          className={`nav-menu ${open ? "is-open" : ""}`}
        >
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <Magnetic>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nav-cta"
            >
              Resume
            </a>
          </Magnetic>
        </nav>
      </header>
    </>
  );
}