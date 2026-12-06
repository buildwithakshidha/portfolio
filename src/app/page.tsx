import Image from "next/image";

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

        <section
          id="projects"
          className="mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16"
        >
          <h2 className="glow-text text-3xl font-bold text-cyan">&gt; projects</h2>
          <p className="mt-4 text-muted">Projects come in Step 8.</p>
        </section>

        <section
          id="skills"
          className="mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16"
        >
          <h2 className="glow-text text-3xl font-bold text-cyan">&gt; skills</h2>
          <p className="mt-4 text-muted">Skills come later.</p>
        </section>

        <section
          id="contact"
          className="mx-auto min-h-[70vh] max-w-6xl px-6 py-24 md:px-16"
        >
          <h2 className="glow-text text-3xl font-bold text-cyan">&gt; contact</h2>
          <ul className="mt-4 flex flex-col gap-2 text-muted">
            <li>
              <a href="https://github.com/buildwithakshidha">GitHub</a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/akshidha-rn-9252182a2/">
                LinkedIn
              </a>
            </li>
          </ul>
        </section>
      </main>
    </>
  );
}