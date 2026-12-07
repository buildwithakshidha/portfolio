export type Proof = { label: string; href: string };

export type Role = {
  company: string;
  role: string;
  period: string;
  mode: string;
  points: string[];
  proof: Proof[];
};

// Newest first. Only facts from your certificates, repos and your own notes.
export const EXPERIENCE: Role[] = [
  {
    company: "Oasis Infobyte (AICTE OIB-SIP)",
    role: "Python Programming Intern",
    period: "Sep 5 – Oct 15, 2026",
    mode: "Virtual",
    points: [
      "Completed all 5 tasks : voice assistant, BMI calculator, password generator, weather app and a real-time chat app.",
      "Built a multi-room chat with login, message history and emoji using Flask, Flask-SocketIO and SQLite.",
      "Made a BMI calculator with multi-user history and trend charts (tkinter, SQLite, Matplotlib), and a password generator using Python's secrets module.",
      "Recognised as a Star Performer and received a recommendation letter.",
    ],
    proof: [
      { label: "Completion", href: "/certs/oasis-completion.pdf" },
      { label: "Star Performer", href: "/certs/oasis-star-performer.pdf" },
      { label: "Recommendation", href: "/certs/oasis-recommendation.pdf" },
      { label: "GitHub", href: "https://github.com/buildwithakshidha/OIBSIP" },
    ],
  },
  {
    company: "Cognifyz IT Solutions",
    role: "Python Development Intern",
    period: "Aug 24 – Sep 24, 2026",
    mode: "Virtual",
    points: [
      "Completed 13 tasks across three levels, from string handling, validators and a calculator to file handling.",
      "Built a web scraper (requests and BeautifulSoup), a data visualisation tool (Pandas and Matplotlib) and a bulk file renamer.",
    ],
    proof: [
      { label: "Certificate", href: "/certs/cognifyz-internship.pdf" },
      {
        label: "GitHub",
        href: "https://github.com/buildwithakshidha/Cognifyz-Python-Internship",
      },
    ],
  },
  {
    company: "DecodeLabs",
    role: "Generative AI Intern",
    period: "Aug 20 – Sep 20, 2026",
    mode: "Virtual",
    points: [
      "Built Thredd, an AI chatbot with memory, using FastAPI and the Gemini API. It keeps history per session and drops the oldest turns so the model's limit is never exceeded.",
      "Made an image generation CLI that creates many images at once with asyncio, with automatic retries.",
      "Made a code reviewer CLI that finds bugs and writes the corrected code, with a strict output format check.",
    ],
    proof: [
      { label: "Certificate", href: "/certs/decodelabs-internship.pdf" },
      {
        label: "GitHub",
        href: "https://github.com/buildwithakshidha/Decode-Labs-internship",
      },
    ],
  },
  {
    company: "Autointelli",
    role: "AI/ML Intern",
    period: "Dec 16, 2025 – Jan 5, 2026",
    mode: "On-site, Chennai",
    points: [
      "Trained on MongoDB, connecting a frontend to a backend through APIs, and building dashboards.",
      "Built a hardware monitoring system that tracks CPU, RAM and memory data and sends an alert when it finds an anomaly.",
      "Worked on-site alongside the team's projects. This is where I first used APIs in my own work.",
    ],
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