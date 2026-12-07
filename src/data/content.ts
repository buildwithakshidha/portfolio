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

export type ProjectLink = { label: string; href: string };

export type Project = {
  name: string;
  status: string;
  kind: string;
  summary: string;
  highlights: string[];
  tags: string[];
  links: ProjectLink[];
};

export const PROJECTS: Project[] = [
  {
    name: "SentimentProject",
    status: "built",
    kind: "AI · Full stack",
    summary:
      "Multilingual sentiment analysis that classifies comments so teams can act on them.",
    highlights: [
      "Works in 3 languages and picks up some sarcasm, where many models fail.",
      "Also finds emotions and the sentiment of each aspect in a comment.",
      "Finds similar complaints with RAG and explains each result with Groq LLaMA3.",
    ],
    tags: ["Python", "FastAPI", "React", "MongoDB Atlas", "RAG", "Groq LLaMA3"],
    // TODO: add your repo link here, like { label: "GitHub", href: "https://github.com/..." }
    links: [],
  },
  {
    name: "Thredd",
    status: "built",
    kind: "AI · Backend",
    summary:
      "An AI chatbot that remembers the conversation, built during my DecodeLabs internship.",
    highlights: [
      "Keeps history per session and sends it back to the model on every turn.",
      "Drops the oldest turns after 20 pairs so the model's limit is never exceeded.",
      "Shows a live memory panel, so you can watch what the bot remembers.",
    ],
    tags: ["Python", "FastAPI", "Gemini API", "Render"],
    links: [
      {
        label: "Live demo",
        href: "https://chatbot-memory.onrender.com/",
      },
      {
        label: "GitHub",
        href: "https://github.com/buildwithakshidha/Decode-Labs-internship",
      },
    ],
  },
  {
    name: "Front-End Projects",
    status: "built",
    kind: "Frontend · UI",
    summary:
      "Nine front-end builds, from a landing page to a component library, made during the Codveda Front-End program.",
    highlights: [
      "A React single page app with its own hash router, and a GitHub API explorer.",
      "A reusable, accessible Web Components library: button, badge, card, input, toggle and modal.",
      "A performance study with measured before and after results, plus a GSAP motion study.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "GSAP", "Web Components"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/buildwithakshidha/Codveda-Frontend",
      },
    ],
  },
  {
    name: "Real-time Chat App",
    status: "built",
    kind: "Full stack",
    summary:
      "A multi-room web chat with login, message history and emoji, built during my Oasis Infobyte internship.",
    highlights: [
      "Messages appear instantly for everyone in the room using WebSockets.",
      "Saves users and message history in SQLite.",
      "One of five apps I finished there, which earned me the Star Performer recognition.",
    ],
    tags: ["Python", "Flask", "Flask-SocketIO", "SQLite"],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/buildwithakshidha/OIBSIP",
      },
    ],
  },
];