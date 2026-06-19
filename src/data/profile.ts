// Edit this file to update the top-of-page content.
// Products / open-source / platform live in work.ts; the full public-repo
// archive is generated into repos.ts by `npm run sync`.

export const profile = {
  // Change to your full name if you'd like (e.g. "Sindre M.").
  name: "Sindre",
  handle: "sindrema",
  title: "Full-stack Developer & self-hoster",
  location: "Bergen, Norway",
  tagline: "I make useful stuff sometimes : )",
  links: {
    github: "https://github.com/sindrema",
    linkedin: "https://www.linkedin.com/in/sindrema/",
    website: "https://sindrema.com",
  },
};

// Quick-glance numbers shown under the hero.
export const stats = [
  { value: "114", label: "public repos" },
  { value: "80+", label: "services I self-host" },
  { value: "10+", label: "languages shipped" },
  { value: "2014", label: "building since" },
];

// The stack you work in. Order roughly = comfort / frequency.
export const skills = [
  "C# / .NET",
  "TypeScript",
  "Vue",
  "Go",
  "Rust",
  "Node.js",
  "PostgreSQL / SQL",
  "Docker",
  "Kubernetes",
  "GitOps · Flux",
  "Linux",
];

export type Job = {
  role: string;
  company: string;
  period: string;
  location: string;
  meta?: string;
  current?: boolean;
  tags?: string[];
  description?: string;
};

// Work history (from LinkedIn). Newest first.
export const experience: Job[] = [
  {
    role: "Full-stack Developer",
    company: "Praktisk Utdanning",
    period: "Mar 2026 — Present",
    location: "Bergen, Norway",
    meta: "Full-time · On-site",
    current: true,
    description: "Building and maintaining full-stack web applications.",
  },
  {
    role: "Back-end Developer",
    company: "Fjord Line AS",
    period: "Dec 2023 — Mar 2026",
    location: "Bergen, Norway",
    meta: "Full-time",
    tags: [".NET"],
    description:
      "Back-end development on .NET services for the ferry and travel operator.",
  },
  {
    role: "Full-stack Developer",
    company: "WA.works",
    period: "Dec 2020 — Jan 2024",
    location: "Bergen, Norway",
    meta: "Full-time",
    tags: ["Vue", "Docker", "SQL", "+22 skills"],
    description:
      "Full-stack product development across the front end, APIs and containerised infrastructure — including internal tools like a Brønnøysund company-search app.",
  },
  {
    role: "IT Help Desk Technician",
    company: "Serversky AS",
    period: "Feb 2016 — Mar 2022",
    location: "Norway",
    meta: "Full-time",
    tags: ["SQL", "HTML", "+9 skills"],
    description:
      "First- and second-line support, troubleshooting and systems administration.",
  },
  {
    role: "Apprentice (Lærling)",
    company: "Askøy Kommune",
    period: "Aug 2014 — Jan 2016",
    location: "Norway",
    meta: "Apprenticeship",
    description: "IT apprenticeship in the municipality.",
  },
];
