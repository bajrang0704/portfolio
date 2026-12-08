// Each service lists the delivered projects that back it up (by project id
// from data/projects.ts). Clicking a proof chip opens that project's details.
export type Service = {
  icon: "bot" | "file" | "search" | "chart" | "globe" | "teach";
  title: string;
  description: string;
  proof: { label: string; projectId: number }[];
};

export const services: Service[] = [
  {
    icon: "bot",
    title: "AI Agents & Voice Bots",
    description:
      "Agents that generate and publish content or research on their own, plus voice bots for websites and phone calls.",
    proof: [
      { label: "Web3Today", projectId: 10 },
      { label: "Resonira", projectId: 7 },
    ],
  },
  {
    icon: "file",
    title: "Document & Compliance Automation",
    description:
      "Turn forms and records into certificates, print-ready document packs and government-portal submissions.",
    proof: [
      { label: "Cognito RERA", projectId: 1 },
      { label: "Document Desk", projectId: 4 },
    ],
  },
  {
    icon: "search",
    title: "RAG & Document Intelligence",
    description:
      "Search large sets of legal or business documents and get plain-language answers that cite their sources.",
    proof: [
      { label: "RERA Case Retrieval", projectId: 2 },
      { label: "ThePropCheck", projectId: 3 },
    ],
  },
  {
    icon: "chart",
    title: "Dashboards & Data Pipelines",
    description:
      "Pull data from the tools you already use, or from automated pipelines, into one dashboard you can act on.",
    proof: [
      { label: "Roastery Coffee", projectId: 8 },
      { label: "Cognito Energy SimHub", projectId: 5 },
    ],
  },
  {
    icon: "globe",
    title: "Websites & Full-Stack Platforms",
    description:
      "Company websites, internal platforms and ERP modules, from the database to deployment.",
    proof: [
      { label: "Resonira", projectId: 7 },
      { label: "Houspire", projectId: 9 },
      { label: "Document Desk", projectId: 4 },
    ],
  },
  {
    icon: "teach",
    title: "AI Training for Colleges",
    description:
      "AI teaching at engineering colleges, including VJIT, BVRIT and Aurora Degree College.",
    proof: [{ label: "Capabl", projectId: 11 }],
  },
];
