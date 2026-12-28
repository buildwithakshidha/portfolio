import ContactForm from "@/components/ContactForm";
import CountUp from "@/components/CountUp";
import GlowCard from "@/components/GlowCard";
import Magnetic from "@/components/Magnetic";
import Terminal from "@/components/Terminal";
import Timeline from "@/components/Timeline";
import { SKILLS } from "@/data/content";
import { CERTS, EXPERIENCE } from "@/data/experience";
import { SITE } from "@/data/site";
import Intro from "@/components/Intro";
import Reveals from "@/components/Reveals";
import Typewriter from "@/components/Typewriter";
import Projects from "@/components/Projects";
import Scramble from "@/components/Scramble";
import PlayHub from "@/components/play/PlayHub";

const aboutClass = "mx-auto max-w-6xl px-6 py-24 md:px-16";
const titleClass = "glow-text text-3xl font-bold text-cyan";

// Real numbers only. Items with value 0 stay hidden.
const STATS = [
  { value: EXPERIENCE.length, label: "internships completed" },
  { value: 30, label: "projects and tasks built" },
  { value: CERTS.length, label: "certificates" },
];

const PROCESS = [
  {
    title: "Understand",
    text: "I start with the problem and the user, so I build the right thing.",
  },
  {
    title: "Design",
    text: "I sketch the screens and the data before I write code.",
  },
  {
    title: "Build",
    text: "Clean React and FastAPI code, built and checked in small steps.",
  },
  {
    title: "Ship",
    text: "I deploy early, collect feedback and keep improving.",
  },
];

export default function Home() {
  const stats = STATS.filter((s) => s.value > 0);

  return (
    <>
      <Intro />
      <div className="grid-bg" aria-hidden="true" />
      <main>
        <section
          id="home"
          className="relative mx-auto flex min-h-screen max-w-[1400px] flex-col items-center justify-center gap-6 px-6 pb-16 pt-28 text-center"
        >
          <p data-hero className="font-mono text-sm text-cyan">
            &gt; welcome to my portfolio
          </p>
          <h1
            data-hero
            className="glow-text whitespace-nowrap font-bold leading-none"
            style={{ fontSize: "clamp(2.75rem, 8vw, 7.5rem)" }}
          >
            Akshidha RN
          </h1>
          <p
            data-hero
            className="text-2xl font-semibold text-cyan md:text-4xl"
          >
            <span className="sm:inline-block sm:min-w-[27ch] sm:text-left">
              <Typewriter
                roles={[
                  "Full Stack Developer",
                  "React & Next.js Developer",
                  "Python & FastAPI Developer",
                ]}
              />
            </span>
          </p>
          <p data-hero className="max-w-lg text-lg text-muted">
            Where algorithms become applications.
          </p>

          <div data-hero className="mt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted">
              Follow me
            </p>
            <div className="mt-4 flex items-center justify-center gap-6">
              <a
                href={SITE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="social-icon"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                </svg>
              </a>
              <a
                href={SITE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="social-icon"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-icon"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href={`mailto:${SITE.email}`}
                aria-label="Email"
                className="social-icon"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-5xl px-6 py-24">
          <div data-reveal>
            <p className="font-mono text-sm text-cyan">&gt; about</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">
              I design it, build it, and make it{" "}
              <span className="text-cyan">smart</span>.
            </h2>
          </div>

          <div
            data-reveal
            className="mt-8 flex max-w-3xl flex-col gap-5 text-lg leading-relaxed text-muted"
          >
            <p>
              I&apos;m a final-year Electronics and Communication Engineering
              student. I have loved designing since I was a child, and that is
              what pulled me into{" "}
              <span className="text-white">frontend and UI/UX</span>, and then
              into full stack development.
            </p>
            <p>
              I enjoy the whole path: a clean interface, an API behind it, and a
              model that makes the product smarter. The{" "}
              <span className="text-white">AI part is my favourite</span>,
              because it is what makes a project stand out.
            </p>
            <p>
              I&apos;m proudest of two projects.{" "}
              <span className="text-white">Thredd</span> is an AI chatbot I
              built coming from an ECE background, and it proved to me I can
              build outside my branch. My{" "}
              <span className="text-white">sentiment analysis system</span>{" "}
              classifies comments so teams can act on them. It works in three
              languages and picks up some sarcasm, where many models fail.
            </p>
            <p>
              I like finding the shortest, cleanest way to finish a task, and I
              enjoy juggling more than one thing at a time. I&apos;m looking for{" "}
              <span className="text-white">
                internships and full-time roles
              </span>
              .
            </p>
          </div>
        </section>

        <section id="skills" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            <Scramble text="> skills" />
          </h2>
          <p data-reveal className="mt-4 max-w-2xl text-muted">
            Grouped by how a full stack app is built. Solid means I have built
            with it. Dashed means I am still learning it.
          </p>
          <ul className="mt-10 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <li
                key={s.title}
                data-reveal
                className="border-t border-[rgba(0,240,255,0.25)] pt-5"
              >
                <h3 className="card-label">&gt; {s.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <li
                      key={item.name}
                      className={
                        item.level === "learning" ? "chip chip-learning" : "chip"
                      }
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <Projects />

        <section id="experience" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            <Scramble text="> experience" />
          </h2>
          <p data-reveal className="mt-4 max-w-2xl text-muted">
            Four internships in Python and AI. Each one has a proof you can
            open.
          </p>

          {stats.length > 0 && (
            <ul className="mt-10 flex flex-wrap gap-x-16 gap-y-6">
              {stats.map((s) => (
                <li key={s.label} data-reveal>
                  <p className="stat-number glow-text">
                    <CountUp value={s.value} />
                  </p>
                  <p className="mt-2 text-sm text-muted">{s.label}</p>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12">
            <Timeline />
          </div>

          <h3 data-reveal className="mt-16 text-2xl font-bold text-cyan">
            &gt; how i work
          </h3>
          <ol className="mt-8 grid gap-8 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li
                key={p.title}
                data-reveal
                className="border-l border-[rgba(0,240,255,0.35)] pl-5"
              >
                <p className="card-label">0{i + 1}</p>
                <h4 className="mt-2 text-lg font-semibold">{p.title}</h4>
                <p className="mt-2 text-sm text-muted">{p.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="achievements" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            <Scramble text="> achievements" />
          </h2>

          <div
            data-reveal
            className="mt-8 border-l-2 border-[rgba(255,43,214,0.6)] pl-6"
          >
            <p className="card-label">&gt; star performer</p>
            <h3 className="mt-2 text-xl font-semibold">
              Star Performer, AICTE Oasis Infobyte Internship
            </h3>
            <p className="mt-2 max-w-2xl text-muted">
              Recognised for dedication and outstanding contributions, and
              given a recommendation letter.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              <li>
                <a
                  className="chip"
                  href="/certs/oasis-star-performer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Award ↗
                </a>
              </li>
              <li>
                <a
                  className="chip"
                  href="/certs/oasis-recommendation.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Recommendation ↗
                </a>
              </li>
            </ul>
          </div>

          <h3 data-reveal className="mt-14 text-2xl font-bold text-cyan">
            &gt; certificates
          </h3>
          <ul className="mt-4 grid gap-x-12 md:grid-cols-2">
            {CERTS.map((c) => (
              <li
                key={c.title}
                data-reveal
                className="flex items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.1)] py-4"
              >
                <div>
                  <p className="font-semibold">{c.title}</p>
                  <p className="mt-1 font-mono text-xs text-muted">
                    {c.issuer}
                  </p>
                </div>
                {c.href && (
                  <a
                    className="chip shrink-0"
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section id="terminal" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            <Scramble text="> terminal" />
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-muted">
            Explore my portfolio the developer way. Type a command or tap one.
          </p>
          <div data-reveal className="mt-8">
            <Terminal />
          </div>
        </section>

        <section id="play" className={aboutClass}>
          <h2 className={titleClass}>
            <Scramble text="> play" />
          </h2>
          <p className="mt-3 max-w-xl text-[#9aa3c7]">
            Take a short break. A few small games I built with React and canvas.
          </p>
          <div className="mx-auto mt-10 max-w-2xl">
            <PlayHub embedded />
          </div>
        </section>

        <section id="contact" className={aboutClass}>
          <p data-reveal className="status-badge">
            <span className="status-dot" aria-hidden="true" />
            Open to internships, full-time roles and freelance work
          </p>
          <h2
            data-reveal
            className="glow-text mt-8 text-4xl font-bold md:text-6xl"
          >
            Have an idea?
            <br />
            Let&apos;s talk.
          </h2>

          <div className="mt-12 grid gap-12 md:grid-cols-[1fr_1.3fr]">
            <div data-reveal className="flex flex-col items-start gap-8">
              <p className="max-w-sm text-lg text-muted">
                Hiring for a developer role or internship? Send me a message
                and I will read every one.
              </p>

              <Magnetic strength={0.5}>
                <a
                  className="hire-btn"
                  href={`mailto:${SITE.email}?subject=Hello%20Akshidha`}
                >
                  Hire me ↗
                </a>
              </Magnetic>

              <ul className="flex flex-wrap gap-3">
                <li>
                  <Magnetic>
                    <a className="contact-link" href={`mailto:${SITE.email}`}>
                      Email
                    </a>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic>
                    <a
                      className="contact-link"
                      href={SITE.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic>
                    <a
                      className="contact-link"
                      href={SITE.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic>
                    <a
                      className="contact-link"
                      href={SITE.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Instagram
                    </a>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic>
                    <a
                      className="contact-link"
                      href="/resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Resume
                    </a>
                  </Magnetic>
                </li>
              </ul>
            </div>

            <div data-reveal>
              <GlowCard>
                <h3 className="card-label">&gt; send me a message</h3>
                <ContactForm />
              </GlowCard>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-6xl px-6 py-10 text-sm text-muted md:px-16">
        <p>© 2026 {SITE.name} · Built with Next.js, GSAP and Lenis</p>
      </footer>
      <Reveals />
    </>
  );
}