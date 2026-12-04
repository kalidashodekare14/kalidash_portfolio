import { Bot, Layers, Network, Smartphone } from "lucide-react";
import {
  SiDocker,
  SiElectron,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { HeroHighlightCard } from "@/types/portfolio";

export const profile = {
  name: "Kalidash Odekare",
  role: "Full Stack & Frontend Software Developer",
  headline: "Kalidash Odekare Full Stack Developer",
  valueProposition:
    "I design and ship full-stack products with strong frontend polish, secure backend architecture, and maintainable system design—focused on full-time engineering roles where ownership and quality matter.",
  email: "kalidashodekare14@gmail.com",
  location: "Dinajpur, Bangladesh",
  githubUrl: "https://github.com/kalidashodekare14",
  linkedinUrl: "https://www.linkedin.com/in/kalidashodekare14",
  resumePath: "/resume/Kalidash_Odekare_Resume.pdf",
  portraitPath: "/images/image.jpg",
  availabilityLabel: "Open to Full Stack & Frontend Roles",
} as const;

export const heroHighlightCards: HeroHighlightCard[] = [
  {
    id: "best-project",
    eyebrow: "Best Project",
    title: "ChangeRadar",
    description:
      "A document change intelligence platform that tracks revisions, semantic diffs, and structured updates across evolving content.",
    tags: [
      { name: "Nest.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Shadcn", icon: SiShadcnui },
    ],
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
      "I build and deliver scalable full-stack web apps, type-safe APIs, relational and NoSQL data layers, and containerized workflows.",
    tags: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Nest.js", icon: SiNestjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Docker", icon: SiDocker },
    ],
  },
  {
    id: "currently-learning",
    eyebrow: "Currently Learning",
    title: "Deepening Systems Expertise",
    description:
      "Actively deepening high-scale system design, AI-assisted document and workflow intelligence, and cross-platform mobile and desktop apps.",
    tags: [
      { name: "System Design", icon: Network },
      { name: "AI Agents & Diffing", icon: Bot },
      { name: "React Native", icon: Smartphone },
      { name: "Electron", icon: SiElectron },
      { name: "Distributed Queues", icon: Layers },
    ],
  },
];
