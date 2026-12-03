import type { HeroHighlightCard } from "@/types/portfolio";

export const profile = {
  name: "Kalidash Odekare",
  role: "Full Stack & Frontend Software Developer",
  headline: "Building production-grade systems with clarity, reliability, and care.",
  valueProposition:
    "I design and ship full-stack products with strong frontend polish, secure backend architecture, and maintainable system design—focused on full-time engineering roles where ownership and quality matter.",
  email: "kalidashodekare14@gmail.com",
  location: "Dinajpur, Bangladesh",
  githubUrl: "https://github.com/kalidashodekare14",
  linkedinUrl: "https://www.linkedin.com/in/kalidashodekare14",
  resumePath: "/resume/Kalidash_Odekare_Resume.pdf",
  portraitPath: "/images/kalidash-portrait.jpg",
  availabilityLabel: "Open to Full Stack & Frontend Roles",
} as const;

export const heroHighlightCards: HeroHighlightCard[] = [
  {
    id: "best-project",
    eyebrow: "Best Project",
    title: "ChangeRadar",
    description:
      "Document change intelligence platform that tracks, diffs, and surfaces meaningful updates across evolving content.",
    tags: ["Nest.js", "TypeScript", "PostgreSQL", "Prisma", "Next.js", "Tailwind CSS", "Shadcn"],
    primaryAction: {
      label: "Live Demo",
      href: "https://changeradar.example.com",
      external: true,
    },
    secondaryAction: {
      label: "Architecture",
      action: "architecture",
    },
  },
  {
    id: "core-skills",
    eyebrow: "Core Tech Skills",
    title: "Full-Stack Engineering",
    description:
      "End-to-end product delivery across modern frontend interfaces, robust backend APIs, secure data layers, and deployment workflows.",
    tags: ["Next.js", "React", "TypeScript", "Nest.js", "PostgreSQL", "Docker"],
  },
  {
    id: "currently-learning",
    eyebrow: "Currently Learning",
    title: "Deepening Systems Expertise",
    description:
      "Expanding into architecture patterns and product surfaces that support scalable, intelligent software systems.",
    tags: [
      "System Design",
      "AI Agents & Diffing",
      "React Native",
      "Electron",
      "Distributed Queues",
    ],
  },
];
