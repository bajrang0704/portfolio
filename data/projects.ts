export type ProjectLink = {
  label: string;
  url: string;
};

export type Project = {
  id: number;
  title: string;
  // Client · role · team · dates, shown under the title.
  meta?: string;
  categories: string[];
  accentColor: "cyan" | "violet" | "gradient";
  shortDescription: string;
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  links?: ProjectLink[];
  placeholder?: boolean;
};

// Display order follows data/companies.ts; projects without a named
// client come last.
export const projects: Project[] = [
  {
    id: 8,
    title: "Roastery Coffee: Cafe Intelligence Dashboard",
    meta: "Roastery Coffee · Team of two",
    categories: ["Full-Stack"],
    accentColor: "violet",
    shortDescription:
      "Built an intelligence dashboard covering all their cafes, showing cafe-wise orders, top items, moving items and revenue.",
    techStack: [],
    highlights: [
      "Pulled all the data from Rista, the third-party provider the cafes use, and built the dashboard on top of it",
    ],
    links: [{ label: "Roastery Coffee", url: "https://roasterycoffee.co.in" }],
  },
  {
    id: 11,
    title: "Capabl: AI Teaching in Colleges",
    meta: "Capabl · With Manikanta Sakhamuri",
    categories: ["Training"],
    accentColor: "violet",
    shortDescription:
      "Taught at multiple engineering colleges, assigned by Capabl as needed.",
    techStack: [],
    highlights: [
      "Colleges: VJIT, BVRIT and Aurora Degree College",
    ],
    links: [
      { label: "Capabl", url: "https://capabl.in" },
      { label: "manifreebird.com", url: "https://manifreebird.com" },
    ],
  },
  {
    id: 4,
    title: "Document Desk: Legal Document Automation Platform",
    meta: "Skylark Infra Solutions · Solo · Live since November 2026",
    categories: ["Full-Stack", "Automation"],
    accentColor: "cyan",
    shortDescription:
      "Web app that turns plot-owner details into print-ready legal document packs (Word and PDF) for a live landowner signing drive. Manages 2,000 plots; cut the time per document pack from 25 minutes to 5.",
    techStack: [
      "Python",
      "FastAPI",
      "SQLite",
      "JavaScript",
      "docxtpl",
      "LibreOffice",
      "Docker",
      "Caddy",
    ],
    highlights: [
      "15 Word templates driven by a single form, covering registered owners, legal heirs, notarised holders, GPA representatives, co-owners and multi-plot groups",
      "Full desk workflow: search, data entry, verification, pack generation, checklists, scan upload, and end-of-day reports in PDF, Word and Excel",
      "Security: role-based access, scrypt password hashing, login throttling, CSP and an audit log",
      "Companion public intake form: mobile-first and bilingual (English/Telugu), with bot protection via proof-of-work and a honeypot instead of a CAPTCHA, running in a hardened container",
    ],
    links: [
      { label: "Live", url: "https://docs.skylarkinfrasolutions.in" },
      { label: "Intake Form", url: "https://form.skylarkinfrasolutions.in" },
    ],
  },
  {
    id: 1,
    title: "Cognito RERA: RERA Documentation Automation Platform",
    meta: "Cognito Advisory · Sole developer",
    categories: ["Full-Stack", "Automation", "AI/ML"],
    accentColor: "cyan",
    shortDescription:
      "Internal platform that manages documentation and certification for 230+ real estate projects, automating work that used to take hours per project.",
    techStack: [
      "TypeScript",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "JWT",
      "AWS S3",
      "Docker",
      "Chrome Extension",
    ],
    highlights: [
      "Project registration, compliance tracking, AI certificate generation, and dashboards for promoters and employees",
      "Role-based dashboards with JWT auth, Prisma/PostgreSQL and AWS S3, plus a Chrome extension that auto-fills government portal submissions",
      "Cut manual processing time by 80% with AI-driven RERA compliance and certificate generation",
    ],
    links: [{ label: "Live", url: "https://rera.cognitoadvisory.com" }],
  },
  {
    id: 3,
    title: "ThePropCheck: AI Property Due Diligence Platform",
    categories: ["AI/ML"],
    accentColor: "gradient",
    shortDescription:
      "Contributed to a platform that helps homebuyers check real estate projects against RERA records, legal cases and project data.",
    techStack: [],
    highlights: [
      "Used local LLMs to turn long legal orders and project documents into plain-language reports, keeping data private and costs low",
    ],
    links: [{ label: "Live", url: "https://thepropcheck.com" }],
  },
  {
    id: 9,
    title: "Houspire: Internal Platform",
    meta: "Houspire · Team of two",
    categories: ["Full-Stack"],
    accentColor: "gradient",
    shortDescription: "Built an internal project for Houspire.",
    techStack: [],
    highlights: [],
    links: [
      { label: "Houspire", url: "https://houspire.ai" },
      { label: "Project", url: "https://houspire-peach.vercel.app" },
    ],
  },
  {
    id: 5,
    title: "Generator Simulation Automation and Optimisation",
    meta: "Cognito Energy · Solo · Sep–Dec 2026",
    categories: ["AI/ML", "Automation"],
    accentColor: "violet",
    shortDescription:
      "Automated, self-learning Python pipeline that drives Ansys Motor-CAD to design, solve and verify axial-flux generator candidates without supervision.",
    techStack: [
      "Python",
      "Ansys Motor-CAD API",
      "Gaussian Processes",
      "SQLite",
      "JavaScript",
      "Chart.js",
    ],
    highlights: [
      "Logged 3,208 simulations across 30 studies",
      "Gaussian-process surrogate-guided optimisation raised the design pass rate from about 10% to about 35%",
      "Delivered a verified 5 kW design that went from 16 kg at 91.7% efficiency to 8.08 kg at 94.4%, passing tolerance-stack, short-circuit demagnetisation, speed-range and mechanical checks",
      "Built SimHub, a SQLite and JavaScript (Chart.js) dashboard for simulation traceability and side-by-side design comparison",
      "Found and fixed 6+ silent solver-modelling errors, one of which understated machine ratings by about 30%",
    ],
    links: [{ label: "Cognito Energy", url: "https://cognitoenergy.com" }],
  },
  {
    id: 10,
    title: "Web3Today: AI Agents",
    meta: "Web3Today",
    categories: ["AI/ML", "Automation"],
    accentColor: "cyan",
    shortDescription:
      "Built AI agents that generate videos and post them to Instagram automatically, plus an AI research agent.",
    techStack: [],
    highlights: [
      "Built AI agents that post videos to Instagram automatically",
      "Built AI agents that generate videos automatically",
      "Built an AI research agent",
    ],
  },
  {
    id: 12,
    title: "Sync AI Technologies: LLM Products, Agents and Automation",
    meta: "Sync AI Technologies · AI Engineer · Jan 2025 – Present",
    categories: ["AI/ML", "Automation"],
    accentColor: "cyan",
    shortDescription:
      "Build and ship LLM-powered client products end to end using RAG, embeddings, tool calling and prompt engineering, delivering multiple projects to production.",
    techStack: [
      "OpenAI",
      "Claude",
      "Gemini",
      "Groq",
      "Ollama",
      "Docker",
      "GitHub Actions",
      "Redis",
      "AWS S3",
    ],
    highlights: [
      "Integrate OpenAI, Claude, Gemini and Groq APIs, and run local LLMs with Ollama for private, low-cost document summarization and reasoning",
      "Automated RERA compliance and certificate generation with AI, cutting manual processing time by 80%",
      "Deploy with Docker, GitHub Actions CI/CD and Linux VPS, using Redis caching and AWS S3 for fast, reliable services",
    ],
    links: [{ label: "Sync AI", url: "https://www.syncai.company/" }],
  },
  {
    id: 2,
    title: "RERA Case Retrieval Assistant (RAG)",
    categories: ["AI/ML"],
    accentColor: "violet",
    shortDescription:
      "Collects RERA judgements and orders and finds past cases similar to a new one, so legal teams can review precedents in minutes instead of hours.",
    techStack: ["Python", "FastAPI", "LangChain", "ChromaDB", "Embeddings", "LLM APIs"],
    highlights: [
      "End-to-end pipeline: document ingestion, chunking, embeddings in ChromaDB, semantic search, and LLM answers that cite the source orders",
    ],
  },
  {
    id: 7,
    title: "Resonira: Website, ERP Systems and Voice Bots",
    meta: "Resonira · Solo",
    categories: ["Full-Stack", "AI/ML"],
    accentColor: "cyan",
    shortDescription:
      "Built the Resonira company website, worked on their ERP systems, and helped build voice bots.",
    techStack: [],
    highlights: [
      "Built the Resonira company website",
      "Worked on their ERP systems, including an HMS",
      "Helped build voice bots: one integrated into the website, plus a calling agent",
    ],
    links: [{ label: "Live", url: "https://resonira.com" }],
  },
  {
    id: 6,
    title: "AI-Powered Instagram Video Agent",
    categories: ["AI/ML", "Automation"],
    accentColor: "gradient",
    shortDescription:
      "End-to-end AI automation agent for Instagram content creation — generates captions, scripts, hashtags, and metadata at scale using LLM pipelines integrated with cloud storage.",
    techStack: [
      "React.js",
      "Python",
      "Groq API",
      "Google Sheets API",
      "Cloud Storage",
    ],
    highlights: [
      "LLM pipeline with tool-calling for structured content generation",
      "Google Sheets integration for managing content queues",
      "Prompt optimization for consistent, scalable outputs",
      "Cloud storage automation for video metadata workflows",
    ],
  },
];

export const filterTabs = ["All", "AI/ML", "Full-Stack", "Automation", "Training"];
