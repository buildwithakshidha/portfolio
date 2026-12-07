import Image from "next/image";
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

const sectionClass =
  "mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16";
const aboutClass = "mx-auto max-w-6xl px-6 py-24 md:px-16";
const titleClass = "glow-text text-3xl font-bold text-cyan";

// Real numbers only. Items with value 0 stay hidden.
const STATS = [
  { value: EXPERIENCE.length, label: "internships completed" },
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
      <div className="grid-bg" aria-hidden="true" />
      <main>
      <section
        id="home"
        className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-start gap-6 px-6 pb-16 pt-28 lg:block lg:h-screen lg:min-h-[700px] lg:gap-0 lg:pb-0 lg:pt-0"
      >
        {/* giant text, top-left */}
        <h1
          data-hero
          className="hero-giant order-1 lg:absolute lg:left-6 lg:top-32"
        >
          <span className="sr-only">Akshidha RN, </span>
          Full
          <br />
          Stack
          <span className="sr-only"> Developer</span>
        </h1>

        {/* giant text, bottom-right */}
        <p
          data-hero
          aria-hidden="true"
          className="hero-giant hero-outline order-2 lg:absolute lg:bottom-10 lg:right-6"
        >
          Developer
        </p>

        {/* photo, center */}
        <div className="order-3 flex w-full justify-center lg:absolute lg:inset-x-0 lg:top-24 lg:z-10">
          <div data-hero className="photo-stage w-64 md:w-80 lg:w-[26rem]">
            <div className="photo-halo" aria-hidden="true" />
            <Image
              src="/profile.webp"
              alt="Portrait of Akshidha RN"
              fill
              priority
              sizes="(min-width: 1024px) 416px, (min-width: 768px) 320px, 256px"
              className="photo-img"
            />
          </div>
        </div>

        {/* intro, bottom-left */}
        <div
          data-hero
          className="order-4 max-w-xs lg:absolute lg:bottom-16 lg:left-6 lg:z-20"
        >
          <p className="font-mono text-sm text-cyan">&gt; hello, world</p>
          <p className="mt-2 text-xl font-bold uppercase">
            Hi, I am Akshidha RN
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            I build web apps end to end, from the React interface to the
            Python API, and add AI features like RAG chatbots on top.
          </p>
        </div>

        {/* socials + tagline, top-right */}
        <div
          data-hero
          className="order-5 max-w-[15rem] lg:absolute lg:right-6 lg:top-32 lg:z-20"
        >
          <p className="font-mono text-xs uppercase tracking-widest text-muted">
            Follow me
          </p>
          <div className="mt-3 flex gap-3">
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="social-dot"
            >
              GH
            </a>
            <a
              href={SITE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="social-dot"
            >
              in
            </a>
            <a
              href={`mailto:${SITE.email}`}
              aria-label="Email"
              className="social-dot"
            >
              @
            </a>
          </div>
          <p className="mt-4 text-sm text-muted">
            Where algorithms become applications.
          </p>
        </div>
      </section>

        <section id="about" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            &gt; about me
          </h2>
          <div
            data-reveal
            className="mt-8 max-w-3xl space-y-4 text-lg leading-relaxed text-muted"
          >
            <p>
              I&apos;m a final-year engineering student who builds full stack
              web apps. I work with React on the front end and FastAPI and
              Python on the back end, and I like adding AI features where they
              actually help users.
            </p>
            <p>
              I care about fast, clean interfaces and APIs that are easy to
              use. I&apos;m open to internships, full-time roles and freelance
              projects where I can ship real features and learn quickly.
            </p>
          </div>
        </section>

        <section id="skills" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            &gt; skills
          </h2>
          <p data-reveal className="mt-4 max-w-2xl text-muted">
            Grouped by how a full stack app is built. Solid means I have built
            with it. Dashed means I am still learning it.
          </p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((s) => (
              <li key={s.title} data-reveal>
                <GlowCard className="h-full">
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
                </GlowCard>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className={sectionClass}>
          <h2 data-reveal className={titleClass}>
            &gt; projects
          </h2>
          <p data-reveal className="mt-4 text-muted">
            My best projects are coming soon.
          </p>
        </section>

        <section id="experience" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            &gt; experience
          </h2>
          <p data-reveal className="mt-4 max-w-2xl text-muted">
            Four virtual internships in Python and AI, completed in parallel.
            Every line has a certificate you can open.
          </p>

          {stats.length > 0 && (
            <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(9rem,14rem))] gap-6">
              {stats.map((s) => (
                <li key={s.label} data-reveal>
                  <GlowCard className="h-full text-center">
                    <p className="stat-number glow-text">
                      <CountUp value={s.value} />
                    </p>
                    <p className="mt-2 text-sm text-muted">{s.label}</p>
                  </GlowCard>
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
          <ol className="mt-6 grid gap-6 md:grid-cols-4">
            {PROCESS.map((p, i) => (
              <li key={p.title} data-reveal>
                <GlowCard className="h-full">
                  <p className="card-label">0{i + 1}</p>
                  <h4 className="mt-2 text-lg font-semibold">{p.title}</h4>
                  <p className="mt-2 text-sm text-muted">{p.text}</p>
                </GlowCard>
              </li>
            ))}
          </ol>
        </section>

        <section id="achievements" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            &gt; achievements
          </h2>

          <div data-reveal className="mt-8">
            <GlowCard>
              <p className="card-label">&gt; star performer</p>
              <h3 className="mt-2 text-xl font-semibold">
                Star Performer, AICTE Oasis Infobyte Internship
              </h3>
              <p className="mt-2 text-muted">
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
            </GlowCard>
          </div>

          <h3 data-reveal className="mt-12 text-2xl font-bold text-cyan">
            &gt; certificates
          </h3>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {CERTS.map((c) => (
              <li key={c.title} data-reveal>
                <GlowCard className="h-full">
                  <p className="card-label">&gt; {c.issuer}</p>
                  <p className="mt-2 font-semibold">{c.title}</p>
                  {c.href && (
                    <a
                      className="chip mt-3 inline-block"
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View ↗
                    </a>
                  )}
                </GlowCard>
              </li>
            ))}
          </ul>
        </section>

        <section id="terminal" className={aboutClass}>
          <h2 data-reveal className={titleClass}>
            &gt; terminal
          </h2>
          <p data-reveal className="mt-4 max-w-xl text-muted">
            Explore my portfolio the developer way. Type a command or tap one.
          </p>
          <div data-reveal className="mt-8">
            <Terminal />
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
                    <a className="contact-link" href={SITE.linkedin}>
                      LinkedIn
                    </a>
                  </Magnetic>
                </li>
                <li>
                  <Magnetic>
                    <a className="contact-link" href={SITE.github}>
                      GitHub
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