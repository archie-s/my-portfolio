export const site = {
  name: "Achieng Joyce",
  role: "Software & AI Engineer",
  tagline: "Software & AI Engineer · Artist",
  location: "Nairobi, Kenya",
  relocation: "Open to relocation",
  // IANA time zone used for the live clock in the hero.
  timeZone: "Africa/Nairobi",
  email: "achiengjoyce733@gmail.com",
  // Opens the visitor's email app with a subject already filled in.
  mailto: `mailto:achiengjoyce733@gmail.com?subject=${encodeURIComponent("Hello Achieng — via your portfolio")}`,
  intro: "I build agentic AI systems — and I paint. Code is just another medium.",
  // Plain <a> links don't get basePath automatically, so prefix it here.
  resume: { href: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/Achieng-Joyce-Resume.pdf`, fileName: "Achieng-Joyce-Resume.pdf", meta: "PDF · 3 pages" },
  github: "https://github.com/archie-s",
  // Paste the link to your art portfolio here (Instagram, Behance, personal site…). Leave empty to show "coming soon".
  artPortfolioUrl: "",
  socials: [
    { label: "GitHub", href: "https://github.com/archie-s" },
    { label: "LinkedIn", href: "https://linkedin.com/in/joyce-achieng" },
  ],
  // Rings of the skills orbit, innermost first.
  skillRings: [
    { title: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++"] },
    { title: "Full-stack", items: ["React", "Node.js", "FastAPI", "MongoDB", "SQL"] },
    { title: "AI & agents", items: ["Agentic AI", "MCP", "Eval gates", "Azure OpenAI", "LangChain", "TensorFlow", "Copilot Studio"] },
    { title: "Platform", items: ["Docker", "Kubernetes", "CI/CD", "AWS", "Linux", "GitHub Actions"] },
  ],
  languages: ["English", "Kiswahili", "French (basic)"],
  education: { degree: "Bachelor's degree in Computer Science", school: "United States International University – Africa" },
};

export type ImpactLink = { label: string; href: string; external?: boolean };

/** Impact beyond any single job: who I help, what I've founded, how art and tech meet. */
export const impactPillars: { kicker: string; graphic: "mentor" | "venture" | "art"; title: string; line: string; links: ImpactLink[] }[] = [
  {
    kicker: "Mentorship",
    graphic: "mentor",
    title: "Mentor to founders",
    line: "I find the loopholes, then help founders sharpen the idea.",
    links: [],
  },
  {
    kicker: "Ventures",
    graphic: "venture",
    title: "Founder, CrimsonSync Ventures",
    line: "AI for blood banks. Tailored NFC for businesses.",
    links: [
      { label: "crimsonsync.tech", href: "https://crimsonsync.tech/", external: true },
      { label: "TagWave", href: "/work/tagwave" },
    ],
  },
  {
    kicker: "Art × Tech",
    graphic: "art",
    title: "Artist & techie",
    line: "A paintbrush in one hand, code in the other.",
    links: [
      { label: "The art", href: "/#art" },
      { label: "Step-to-Canvas", href: "/work/step-to-canvas" },
    ],
  },
];

export const experience = [
  {
    role: "Software Engineer (Platform)",
    company: "Microsoft",
    team: "CA-CORE AI",
    period: "2026 — Present",
    points: [
      "Platform engineering: agentic AI infra, evals, CI/CD and dev tooling",
      "On-call: production bugs, degradation, pipeline failures",
      "Debugging and hardening existing infrastructure",
      "Eval gates that block regression-prone PRs",
      "5 MCP servers: 22% → 81% reliability",
      "Agent context −75%, cost per task −42%",
      "PR review: 5 days → 24h",
      "15 pattern docs → 2,000 engineers onboarded",
      "Paza speech model · Copilot Analyst & Researcher agents",
    ],
  },
  {
    role: "Software Engineer Intern",
    company: "Microsoft",
    team: "M365 AI Experiences",
    period: "Jul — Sep 2025",
    points: ["~65 Researcher-agent bugs fixed, 10 global blockers", "Agent issue detection: 20 → 5 min", "Step-to-Canvas demoed to ~210 people"],
  },
  {
    role: "Software Engineer",
    company: "OneTap Technologies",
    team: "Web & App",
    period: "2022 — 2025",
    points: ["4 client products shipped end to end", "School system used by 12 national schools", "Sign-ups +8% from user research"],
  },
  {
    role: "Research Scholar",
    company: "IBM",
    team: "AI in healthcare",
    period: "Oct 2023 — Feb 2025",
    points: ["watsonx in health systems", "Policy reports, briefs and case studies"],
  },
];

export const awards = [
  { place: "1st runner-up", project: "RelayIQ", event: "Microsoft Hackathon", year: "2026", rank: 1, slug: "relayiq" },
  { place: "2nd runner-up", project: "FlipMe", event: "Microsoft Hackathon", year: "2025", rank: 2, slug: "flipme" },
  { place: "Finalist", project: "CrimsonSync", event: "IBM watsonx.ai · Las Vegas", year: "2024", rank: 3, slug: "crimsonsync" },
];

export const certifications = ["NVIDIA Deep Learning Institute", "IBM AI & ML Advanced", "Cisco Cyber Threat Management", "Stanford Code in Place"];
