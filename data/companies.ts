export type Company = {
  name: string;
  // Logo file in public/logos/, e.g. "/logos/syncai.png".
  logo?: string;
  // The company's website.
  url?: string;
  // What was built for them, shown on the "Clients" tiles. A tile opens
  // projectId's details if set, otherwise the company's website.
  work?: string;
  projectId?: number;
  // Marks the company I currently work at (highlighted tile).
  current?: boolean;
};

// Order here is the display order of the client tiles (and of the projects
// in data/projects.ts, which follow the same order).
export const companies: Company[] = [
  {
    name: "Roastery",
    logo: "/logos/Roastery.webp",
    url: "https://roasterycoffee.co.in/",
    work: "Cafe intelligence dashboard",
    projectId: 8,
  },
  {
    name: "Capabl",
    logo: "/logos/capabl.avif",
    url: "https://www.capabl.in/",
    work: "AI teaching at engineering colleges",
    projectId: 11,
  },
  {
    name: "Siri Sampada",
    logo: "/logos/siri-sampada.svg",
    work: "Ilapur Desk: legal document automation for 2,000 plots",
    projectId: 4,
  },
  {
    name: "Cognito Advisory",
    logo: "/logos/CognitoAdvisory.png",
    url: "https://cognitoadvisory.com/about/",
    work: "RERA documentation automation platform",
    projectId: 1,
  },
  {
    name: "Houspire",
    logo: "/logos/Houspire.png",
    url: "https://houspire.ai/",
    work: "Internal platform",
    projectId: 9,
  },
  {
    name: "Cognito Energy",
    logo: "/logos/CognitoEnergy.png",
    url: "https://cognitoenergy.com/",
    work: "Generator simulation and optimisation pipeline",
    projectId: 5,
  },
  {
    name: "Web3Today",
    logo: "/logos/web3today.jpg",
    url: "https://www.web3today.io/",
    work: "AI video and research agents",
    projectId: 10,
  },
  {
    name: "SyncAI",
    logo: "/logos/syncai.jpg",
    url: "https://www.syncai.company/",
    work: "AI engineering: multi-agent systems, voice bots and websites",
    projectId: 12,
    current: true,
  },
  {
    name: "Resonira Technologies",
    logo: "/logos/Resonira.png",
    url: "https://resonira.com/",
    work: "Website, ERP systems and voice bots",
    projectId: 7,
  },
];
