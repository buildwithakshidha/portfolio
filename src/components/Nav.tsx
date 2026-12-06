const links = [
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#achievements", label: "Achievements" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  return (
    <>
      <a href="#home" className="skip-link">
        Skip to content
      </a>
      <header className="site-nav">
        <a href="#home" className="nav-logo">
          &lt;AR /&gt;
        </a>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
    </>
  );
}