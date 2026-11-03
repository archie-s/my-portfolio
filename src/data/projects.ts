export type Language = { name: string; pct: number; color: string };

export type Project = {
  slug: string;
  title: string;
  category: string;
  year?: string;
  role: string;
  stack: string[];
  summary: string;
  color: string;
  featured?: boolean;
  highlight?: { value: string; label: string };
  links: { live?: string; repo?: string };
  // Language breakdown from the GitHub repo.
  languages?: Language[];
  sections: { heading: string; body: string }[];
};

const lang = {
  Python: "#3572A5",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
};

const gh = (repo: string) => `https://github.com/archie-s/${repo}`;

export const projects: Project[] = [
  {
    slug: "crimsonsync",
    title: "CrimsonSync",
    category: "Venture — HealthTech AI",
    year: "2024",
    role: "Founder & Engineer",
    stack: ["Python", "ML", "IBM watsonx"],
    summary: "AI-powered blood-bank management.",
    color: "#e5383b",
    featured: true,
    highlight: { value: "Finalist", label: "IBM watsonx.ai Hackathon, Las Vegas" },
    links: { live: "https://crimsonsync.tech/" },
    sections: [
      { heading: "Problem", body: "Blood banks struggle to know what's in stock and where it's needed." },
      { heading: "Build", body: "Python and ML models that forecast and coordinate supply." },
      { heading: "Outcome", body: "Grew into CrimsonSync Ventures." },
    ],
  },
  {
    slug: "tagwave",
    title: "TagWave",
    category: "Venture — NFC Solutions",
    role: "Co-founder & Engineer",
    stack: ["NFC", "Payments", "Full-stack"],
    summary: "Tailored NFC for businesses: entry, tap-to-pay, brand access, photos.",
    color: "#3a86ff",
    featured: true,
    highlight: { value: "9", label: "Proof-of-concept events to product" },
    links: {},
    sections: [
      { heading: "Problem", body: "Access, payments and activations live in disconnected tools." },
      { heading: "Build", body: "One NFC platform, tailored to each business." },
      { heading: "Outcome", body: "Runs corporate events. I lead a team of four." },
    ],
  },
  {
    slug: "afyastock",
    title: "AfyaStock",
    category: "Product — Predictive Health",
    year: "2026",
    role: "Full-stack & ML Engineer",
    stack: ["React", "FastAPI", "MongoDB", "Prophet", "LSTM"],
    summary: "Forecasts medicine demand and illness outbreaks for Kenyan pharmacies.",
    color: "#2fbf71",
    featured: true,
    highlight: { value: "+40%", label: "Stock efficiency & sales at two pharmacies" },
    links: { repo: gh("afya-stock") },
    languages: [
      { name: "JavaScript", pct: 44, color: lang.JavaScript },
      { name: "Python", pct: 34.2, color: lang.Python },
      { name: "CSS", pct: 21.8, color: lang.CSS },
    ],
    sections: [
      { heading: "Problem", body: "Pharmacies track stock in spreadsheets and react to stockouts too late." },
      { heading: "Build", body: "Prophet, ARIMA and LSTM models; 82.4% illness-forecast accuracy." },
      { heading: "Outcome", body: "My capstone, adopted by two local pharmacies." },
    ],
  },
  {
    slug: "relayiq",
    title: "RelayIQ",
    category: "AI Infrastructure",
    year: "2026",
    role: "Engineer",
    stack: ["Python", "TypeScript", "Policy engine"],
    summary: "Decides where each AI request should run: local, cloud or ask first.",
    color: "#00b4d8",
    featured: true,
    highlight: { value: "1st runner-up", label: "Microsoft Internal Hackathon 2026" },
    links: { repo: gh("RelayIQ") },
    languages: [
      { name: "Python", pct: 73.9, color: lang.Python },
      { name: "HTML", pct: 14, color: lang.HTML },
      { name: "TypeScript", pct: 12.1, color: lang.TypeScript },
    ],
    sections: [
      { heading: "Problem", body: "Apps default every AI call to the cloud, even when local is enough." },
      { heading: "Build", body: "Weighs urgency, privacy, connectivity and budget before execution." },
      { heading: "Outcome", body: "Local by default; cloud only when policy says so." },
    ],
  },
  {
    slug: "step-to-canvas",
    title: "Step-to-Canvas",
    category: "Art × IoT",
    year: "2025",
    role: "Creator",
    stack: ["IoT", "Generative art"],
    summary: "Your daily steps, turned into a painting.",
    color: "#ff5c39",
    featured: true,
    highlight: { value: "~210", label: "People at Microsoft Garage demos" },
    links: {},
    sections: [
      { heading: "Idea", body: "Movement becomes brushwork." },
      { heading: "Build", body: "IoT step tracker feeding a generative-art pipeline." },
      { heading: "Outcome", body: "20 demo sessions at the Microsoft Garage." },
    ],
  },
  {
    slug: "code-personality",
    title: "Code Personality",
    category: "Dev Tool — VS Code",
    role: "Creator",
    stack: ["TypeScript", "VS Code API"],
    summary: "A VS Code theme that reads your mood: calm, focus or panic.",
    color: "#c77dff",
    highlight: { value: "3", label: "Moods: calm, focus, panic" },
    links: { repo: gh("code-personality-vscode-extension") },
    languages: [
      { name: "TypeScript", pct: 87.4, color: lang.TypeScript },
      { name: "JavaScript", pct: 12.6, color: lang.JavaScript },
    ],
    sections: [
      { heading: "Idea", body: "Your editor should feel how you're coding." },
      { heading: "Build", body: "Watches typing bursts, idle time and error counts to switch themes." },
      { heading: "Outcome", body: "Published on the VS Code Marketplace." },
    ],
  },
  {
    slug: "nasiri",
    title: "Nasiri",
    category: "HealthTech — Mental Health",
    year: "2024",
    role: "Team TechPulse",
    stack: ["JavaScript", "AI risk assessment"],
    summary: "Community support, AI risk assessment and access to professional care.",
    color: "#ff8fab",
    highlight: { value: "Hack The Globe", label: "2024 entry" },
    links: { repo: gh("Nasiri") },
    languages: [{ name: "JavaScript", pct: 100, color: lang.JavaScript }],
    sections: [
      { heading: "Problem", body: "Africa's mental-health crisis meets too few professionals." },
      { heading: "Build", body: "Community, AI risk screening and a path to care." },
      { heading: "Outcome", body: "Built at Hack The Globe 2024." },
    ],
  },
  {
    slug: "farmconnect",
    title: "FarmConnect",
    category: "Marketplace — AgriTech",
    role: "Full-stack Engineer",
    stack: ["React", "Express", "Prisma", "Docker", "AWS"],
    summary: "A digital marketplace for Kenyan smallholder farmers.",
    color: "#80b918",
    links: { repo: gh("farm-connect") },
    languages: [
      { name: "JavaScript", pct: 95.2, color: lang.JavaScript },
      { name: "HTML", pct: 4.6, color: lang.HTML },
      { name: "CSS", pct: 0.2, color: lang.CSS },
    ],
    sections: [
      { heading: "Problem", body: "Smallholder farmers struggle to reach buyers directly." },
      { heading: "Build", body: "React + Express + Prisma, Dockerised with CI/CD and AWS deploys." },
      { heading: "Outcome", body: "Production-style setup: CI/CD, dependency updates and performance monitoring." },
    ],
  },
  {
    slug: "shamba2shelf",
    title: "Shamba2Shelf",
    category: "Marketplace — Coffee",
    role: "Full-stack Engineer",
    stack: ["React / Vite", "Node.js", "MongoDB"],
    summary: "Kenyan coffee with QR-code farm-to-cup traceability.",
    color: "#b5838d",
    links: {},
    sections: [
      { heading: "Problem", body: "Buyers can't see where their coffee comes from." },
      { heading: "Build", body: "QR traceability, geolocation and role-based auth." },
      { heading: "Outcome", body: "Every bag carries its story from shamba to shelf." },
    ],
  },
  {
    slug: "flipme",
    title: "FlipMe",
    category: "EdTech — AI Literacy",
    year: "2025",
    role: "Hackathon Team",
    stack: ["AI education"],
    summary: "Teaching kids and teens how AI works, interactively.",
    color: "#f5c518",
    highlight: { value: "2nd runner-up", label: "Microsoft Internal Hackathon 2025" },
    links: {},
    sections: [
      { heading: "Problem", body: "Kids use AI daily but rarely learn how it works." },
      { heading: "Build", body: "A playful, interactive AI-fundamentals platform." },
      { heading: "Outcome", body: "Podium finish at Microsoft's internal hackathon." },
    ],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
