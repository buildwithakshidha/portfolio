import { PROJECTS } from "@/data/content";
import Scramble from "@/components/Scramble";
import GithubStats from "@/components/GithubStats";

export default function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:px-16">
      <h2 data-reveal className="glow-text text-3xl font-bold text-cyan">
        <Scramble text="> projects" />
      </h2>
      <p data-reveal className="mt-4 max-w-2xl text-muted">
        Things I have built and can explain end to end. Each one links to its
        code.
      </p>

      <ul className="mt-10 grid gap-6 md:grid-cols-2">
        {PROJECTS.map((p) => (
          <li key={p.name} data-reveal>            <article className="glass-card flex h-full flex-col gap-4 rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-cyan">
                  {p.kind}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{p.name}</h3>
              </div>

              <p className="text-base text-muted">{p.summary}</p>

              <ul className="flex flex-col gap-2 text-sm text-muted">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <span className="text-cyan" aria-hidden="true">
                      ›
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <ul className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>

              {p.links.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-3 pt-2">
                  {p.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-link"
                    >
                      {link.label} ↗
                    </a>
                  ))}
                </div>
              )}
            </article>
          </li>
        ))}
      </ul>

    <GithubStats />
      <div data-reveal className="mt-12 flex flex-wrap items-center gap-4">
        <a
          className="contact-link"
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View my resume ↗
        </a>
        <p className="text-sm text-muted">
          Internships and skills on one page.
        </p>
      </div>
    </section>
  );
}