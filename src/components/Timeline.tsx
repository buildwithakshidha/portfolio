import { EXPERIENCE } from "@/data/experience";

export default function Timeline() {
  return (
    <ol className="timeline">
      {EXPERIENCE.map((r) => (
        <li key={r.company} data-reveal className="tl-item">
          <span className="tl-dot" aria-hidden="true" />
          <div className="glass-card">
            <p className="card-label">
              {r.period} · {r.mode}
            </p>
            <h3 className="mt-2 text-xl font-semibold">{r.role}</h3>
            <p className="text-cyan">{r.company}</p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              {r.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {r.proof.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {r.proof.map((p) => (
                  <li key={p.href}>
                    <a
                      className="chip"
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {p.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}