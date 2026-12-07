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

// Exact titles from the certificates. Strongest first.
export const CERTS: Cert[] = [
  // Internships
  { title: "Python Programming Internship", issuer: "Oasis Infobyte", href: "/certs/oasis-completion.pdf" },
  { title: "Python Development Internship", issuer: "Cognifyz", href: "/certs/cognifyz-internship.pdf" },
  { title: "Generative AI Virtual Internship", issuer: "DecodeLabs", href: "/certs/decodelabs-internship.pdf" },
  { title: "AI/ML Internship Training", issuer: "Autointelli", href: "/certs/autointelli-internship.pdf" },

  // Skill tests and longer courses
  { title: "REST API (Intermediate)", issuer: "HackerRank", href: "/certs/hackerrank-rest-api-intermediate.pdf" },
  { title: "Java (Basic)", issuer: "HackerRank", href: "/certs/hackerrank-java-basic.pdf" },
  // No link for NPTEL on purpose: the PDF shows a photo and roll number.
  { title: "Introduction to Large Language Models (LLMs)", issuer: "NPTEL, IIT Madras" },
  { title: "Introduction to Model Context Protocol", issuer: "Anthropic", href: "/certs/anthropic-intro-to-mcp.pdf" },
  { title: "SQL Case Study - SQL Workshop", issuer: "Infosys Springboard", href: "/certs/infosys-sql-workshop.pdf" },

  // Short courses
  { title: "RAG Course for Beginners", issuer: "Simplilearn SkillUP", href: "/certs/simplilearn-rag-for-beginners.pdf" },
  { title: "Introduction to Artificial Intelligence", issuer: "Simplilearn SkillUP", href: "/certs/simplilearn-intro-to-ai.pdf" },
  { title: "AI - Data Engineering Analyst", issuer: "Skill India / NASSCOM", href: "/certs/skillindia-ai-data-engineering-analyst.pdf" },
  { title: "AI DevOps Analyst", issuer: "Skill India / NASSCOM", href: "/certs/skillindia-ai-devops-analyst.pdf" },
  { title: "Software Test Engineer", issuer: "Skill India / NASSCOM", href: "/certs/skillindia-software-test-engineer.pdf" },
];