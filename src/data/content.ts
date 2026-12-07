export type Level = "built" | "learning";
export type Skill = { name: string; level: Level };
export type SkillGroup = { title: string; items: Skill[] };

const b = (name: string): Skill => ({ name, level: "built" });
const l = (name: string): Skill => ({ name, level: "learning" });

export const SKILLS: SkillGroup[] = [
  {
    title: "foundations",
    items: [b("HTML5"), b("CSS3"), b("JavaScript (ES6+)"), b("Git & GitHub"), b("HTTP & REST")],
  },
  {
    title: "frontend",
    items: [b("React"), b("Next.js"), b("Tailwind CSS"), b("GSAP"), l("TypeScript"), l("Vite")],
  },
  {
    title: "backend",
    items: [
      b("Python"),
      b("FastAPI"),
      b("Flask"),
      b("REST APIs"),
      b("WebSockets"),
      l("Node.js & Express"),
      l("Java (basics)"),
      l("JWT auth"),
    ],
  },
  {
    title: "databases",
    items: [b("SQL"), b("MongoDB"), b("SQLite"), l("PostgreSQL"), l("SQLAlchemy")],
  },
  {
    title: "deploy & devops",
    items: [b("Render"), l("Docker"), l("GitHub Actions"), l("Vercel")],
  },
  {
    title: "ai engineering",
    items: [
      b("RAG"),
      b("LLM APIs (Groq, Gemini)"),
      b("Sentiment analysis"),
      b("ML pipelines"),
      l("LangChain"),
      l("MCP"),
    ],
  },
];

// TODO: replace with your real projects when you send them.
export const PROJECTS = [
  {
    name: "SentimentProject",
    status: "built",
    summary:
      "Multilingual sentiment analysis with RAG. Python, FastAPI, React, MongoDB Atlas.",
  },
  {
    name: "DocTrust",
    status: "planned",
    summary: "Document verification app. React, FastAPI, Postgres, Docker.",
  },
  {
    name: "AgentProof",
    status: "planned",
    summary: "Test harness for LLM agents.",
  },
];