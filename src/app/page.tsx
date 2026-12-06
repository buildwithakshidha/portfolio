import Image from "next/image";

const sectionClass =
  "mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16";
const aboutClass = "mx-auto max-w-6xl px-6 py-24 md:px-16";
const titleClass = "glow-text text-3xl font-bold text-cyan";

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
          <h2 className={titleClass}>&gt; about me</h2>
          <div className="mt-8 grid gap-10 md:grid-cols-[1.4fr_1fr]">
            <div className="space-y-4 text-lg leading-relaxed text-muted">
              <p>
                I&apos;m a final-year engineering student who builds full stack
                web apps. I work with React on the front end and FastAPI and
                Python on the back end, and I like adding AI features where
                they actually help users.
              </p>
              <p>
                I care about fast, clean interfaces and APIs that are easy to
                use. I&apos;m looking for full stack developer internships and
                off-campus roles where I can ship real features and learn
                quickly.
              </p>
            </div>

            <ul className="grid gap-4">
              <li className="glass-card">
                <p className="card-label">&gt; focus</p>
                <p className="card-value">Full Stack Development</p>
              </li>
              <li className="glass-card">
                <p className="card-label">&gt; stack</p>
                <p className="card-value">React · FastAPI · Python · MongoDB</p>
              </li>
              <li className="glass-card">
                <p className="card-label">&gt; open to</p>
                <p className="card-value">Internships · Off-campus roles</p>
              </li>
            </ul>
          </div>
        </section>

        <section id="skills" className={sectionClass}>
          <h2 className={titleClass}>&gt; skills</h2>
          <p className="mt-4 text-muted">Skills come later.</p>
        </section>

        <section id="projects" className={sectionClass}>
          <h2 className={titleClass}>&gt; projects</h2>
          <p className="mt-4 text-muted">Projects come in Step 8.</p>
        </section>

        <section id="experience" className={sectionClass}>
          <h2 className={titleClass}>&gt; experience</h2>
          <p className="mt-4 text-muted">Internships come in Step 8.</p>
        </section>

        <section id="achievements" className={sectionClass}>
          <h2 className={titleClass}>&gt; achievements</h2>
          <p className="mt-4 text-muted">
            Certificates, hackathons and awards come in Step 8.
          </p>
        </section>

        <section id="contact" className={sectionClass}>
          <h2 className={titleClass}>&gt; contact</h2>
          <ul className="mt-4 flex flex-col gap-2 text-muted">
            <li>
              <a href="https://github.com/buildwithakshidha">GitHub</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/akshidha-rn-9252182a2/">
                LinkedIn
              </a>
            </li>
            <li>
              <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
                Resume (PDF)
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}