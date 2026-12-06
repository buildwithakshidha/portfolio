import Image from "next/image";

const sectionClass =
  "mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16";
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
            <p className="font-mono text-sm text-cyan">&gt; hello, world</p>
            <h1 className="glow-text text-5xl font-bold md:text-7xl">
              Akshidha RN
            </h1>
            <p className="text-xl text-muted md:text-2xl">
              Full Stack Developer
            </p>
            <p className="max-w-md text-muted">
              I build fast, modern web apps with React, FastAPI and Python.
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <a href="#projects" className="btn btn-primary">
                View Projects
              </a>
              <a
                href="/resume.pdf"
                download="Akshidha-RN-Resume.pdf"
                className="btn btn-ghost"
              >
                Download Resume
              </a>
            </div>
          </div>

          <div className="photo-stage w-64 md:w-80">
            <div className="photo-halo" aria-hidden="true" />
            <Image
              src="/profile.webp"
              alt="Portrait of Akshidha RN"
              fill
              priority
              sizes="(min-width: 768px) 320px, 256px"
              className="photo-img"
            />
            <span className="photo-tag">&gt; full_stack_dev</span>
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