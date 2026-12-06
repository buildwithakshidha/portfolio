import Image from "next/image";
import GlowCard from "@/components/GlowCard";
import Magnetic from "@/components/Magnetic";

const sectionClass =
  "mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16";
const aboutClass = "mx-auto max-w-6xl px-6 py-24 md:px-16";
const titleClass = "glow-text text-3xl font-bold text-cyan";

// Draft skills. We will correct this list in Step 8.
const SKILLS = [
  {
    title: "frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
  },
  {
    title: "backend",
    items: ["Python", "FastAPI", "Node.js", "REST APIs"],
  },
  {
    title: "data & ai",
    items: ["MongoDB", "RAG", "ML pipelines", "Sentiment analysis"],
  },
];

export default function Home() {
  return (
    <>
      <div className="grid-bg" aria-hidden="true" />
      <main>
        <section
          id="home"
          className="mx-auto flex min-h-screen max-w-6xl flex-col-reverse items-center justify-center gap-10 px-6 pb-16 pt-28 md:flex-row md:justify-between md:px-16"
        >
          <div className="flex flex-col items-start gap-4">
            <p data-hero className="font-mono text-sm text-cyan">
              &gt; hello, world
            </p>
            <h1
              data-hero
              className="glow-text whitespace-nowrap text-4xl font-bold sm:text-5xl md:text-6xl lg:text-7xl"
            >
              Akshidha RN
            </h1>
            <p data-hero className="text-xl text-muted md:text-2xl">
              Full Stack Developer
            </p>
            <p data-hero className="max-w-md text-muted">
              I build fast, modern web apps with React, FastAPI and Python.
            </p>
          </div>

          <div data-hero className="photo-stage">
            <div className="photo-halo" aria-hidden="true" />
            <Image
              src="/profile.webp"
              alt="Portrait of Akshidha RN"
              fill
              priority
              sizes="(min-width: 768px) 336px, 240px"
              className="photo-img"
            />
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
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {SKILLS.map((s) => (
              <li key={s.title} data-reveal>
                <GlowCard className="h-full">
                  <h3 className="card-label">&gt; {s.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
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
            Projects come in Step 8.
          </p>
        </section>

        <section id="experience" className={sectionClass}>
          <h2 data-reveal className={titleClass}>
            &gt; experience
          </h2>
          <p data-reveal className="mt-4 text-muted">
            Internships come in Step 8.
          </p>
        </section>

        <section id="achievements" className={sectionClass}>
          <h2 data-reveal className={titleClass}>
            &gt; achievements
          </h2>
          <p data-reveal className="mt-4 text-muted">
            Certificates, hackathons and awards come in Step 8.
          </p>
        </section>

        <section id="contact" className={sectionClass}>
          <h2 data-reveal className={titleClass}>
            &gt; contact
          </h2>
          <p data-reveal className="status-badge mt-6">
            <span className="status-dot" aria-hidden="true" />
            Open to internships, full-time roles and freelance work
          </p>
          <ul data-reveal className="mt-8 flex flex-wrap gap-4">
            <li>
              <Magnetic>
                <a
                  className="contact-link"
                  href="https://github.com/buildwithakshidha"
                >
                  GitHub
                </a>
              </Magnetic>
            </li>
            <li>
              <Magnetic>
                <a
                  className="contact-link"
                  href="https://www.linkedin.com/in/akshidha-rn-9252182a2/"
                >
                  LinkedIn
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
        </section>
      </main>
    </>
  );
}