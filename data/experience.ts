export type Role = {
  title: string;
  org?: string;
  location?: string;
  period?: string;
  points: string[];
};

export const roles: Role[] = [
  {
    title: "AI Engineer",
    org: "Sync AI Technologies Pvt Ltd",
    location: "Hyderabad",
    period: "Jan 2025 – Present",
    points: [
      "Build and ship LLM-powered client products end to end using RAG, embeddings, tool calling and prompt engineering, delivering multiple projects to production",
      "Integrate OpenAI, Claude, Gemini and Groq APIs, and run local LLMs with Ollama for private, low-cost document summarization and reasoning",
      "Automated RERA compliance and certificate generation with AI, cutting manual processing time by 80%",
      "Deploy with Docker, GitHub Actions CI/CD and Linux VPS, using Redis caching and AWS S3 for fast, reliable services",
    ],
  },
  {
    title: "MERN Stack Intern",
    org: "WebStack Academy",
    location: "Remote",
    period: "Jul 2024 – Sep 2024",
    points: [
      "Built a responsive restaurant ordering web app with React.js, Node.js and Express.js, with real-time order updates",
    ],
  },
  {
    title: "Freelance",
    points: ["Client projects for Roastery Coffee, Capabl, Houspire, Web3Today and Resonira"],
  },
];

export const education = {
  degree: "B.Tech, Information Technology",
  school: "Guru Nanak Institute of Technology, Hyderabad",
  period: "2021 – 2025",
  grade: "CGPA 7.91/10",
};

export const certifications: { name: string; issuer: string }[] = [
  { name: "Java Full Stack Development", issuer: "Wipro" },
  { name: "MERN Stack Development", issuer: "WebStack Academy" },
  { name: "Programming in Java", issuer: "NPTEL" },
];
