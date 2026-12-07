export type Proof = { label: string; href: string };

export type Role = {
  company: string;
  role: string;
  period: string;
  mode: string;
  points: string[];
  proof: Proof[];
};

// Newest first. Only facts from your certificates and your own notes.
export const EXPERIENCE: Role[] = [
  {
    company: "Oasis Infobyte (AICTE OIB-SIP)",
    role: "Python Programming Intern",
    period: "Sep 5 – Oct 15, 2026",
    mode: "Virtual",
    points: [
      "Built five Python apps: a voice assistant, BMI calculator, password generator, weather app and a real-time chat app.",
      "Used Flask and Flask-SocketIO, SQLite, tkinter and a weather API.",
      "Recognised as a Star Performer and received a recommendation letter.",
    ],
    proof: [
      { label: "Completion", href: "/certs/oasis-completion.pdf" },
      { label: "Star Performer", href: "/certs/oasis-star-performer.pdf" },
      { label: "Recommendation", href: "/certs/oasis-recommendation.pdf" },
    ],
  },
  {
    company: "Cognifyz IT Solutions",
    role: "Python Development Intern",
    period: "Aug 24 – Sep 24, 2026",
    mode: "Virtual",
    points: [
      "Completed all assigned Python development tasks.",
      "Published the work on GitHub.",
    ],
    proof: [{ label: "Certificate", href: "/certs/cognifyz-internship.pdf" }],
  },
  {
    company: "DecodeLabs",
    role: "Generative AI Intern",
    period: "Aug 20 – Sep 20, 2026",
    mode: "Virtual",
    points: [
      "Built Thredd, an AI chatbot that remembers the conversation, using FastAPI and the Gemini API.",
      "Deployed it live on Render.",
    ],
    proof: [{ label: "Certificate", href: "/certs/decodelabs-internship.pdf" }],
  },
  {
    company: "Autointelli",
    role: "AI/ML Intern",
    period: "Dec 16, 2025 – Jan 5, 2026",
    mode: "Chennai",
    // TODO: tell me what you built here and I will replace this line.
    points: ["Completed an AI/ML internship training program."],
    proof: [{ label: "Letter", href: "/certs/autointelli-internship.pdf" }],
  },
];

export type Cert = { title: string; issuer: string; href?: string };

// Titles come from your notes. Please check each one is exact.
export const CERTS: Cert[] = [
  { title: "Python Programming Internship", issuer: "Oasis Infobyte", href: "/certs/oasis-completion.pdf" },
  { title: "Python Development Internship", issuer: "Cognifyz", href: "/certs/cognifyz-internship.pdf" },
  { title: "Generative AI Virtual Internship", issuer: "DecodeLabs", href: "/certs/decodelabs-internship.pdf" },
  { title: "AI/ML Internship Training", issuer: "Autointelli", href: "/certs/autointelli-internship.pdf" },
  { title: "Model Context Protocol (MCP)", issuer: "Anthropic" },
  { title: "AI", issuer: "Simplilearn" },
  { title: "AI DevOps Analyst", issuer: "Skill India" },
  { title: "AI Data Engineering Analyst", issuer: "Skill India" },
  { title: "SQL", issuer: "Infosys" },
  { title: "Large Language Models", issuer: "NPTEL" },
];