import { Bot, DatabaseZap, Network } from "lucide-react";
import {
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiLangchain,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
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
  role: "Full Stack Developer",
  headline: "Kalidash Odekare Full Stack Developer",
  valueProposition:
    "I build end-to-end web applications, bringing together intuitive interfaces, reliable backend systems, and thoughtful engineering to solve problems through practical software.",
  email: "kalidashodekare14@gmail.com",
  location: "Dinajpur, Bangladesh",
  githubUrl: "https://github.com/kalidashodekare14",
  linkedinUrl: "https://www.linkedin.com/in/kalidash-odekare-webdev",
  resumePath: "/resume/resume.pdf",
  portraitPath: "/images/image.jpg",
  availabilityLabel: "Open to Full Stack & Frontend Roles",
} as const;

export const heroHighlightCards: HeroHighlightCard[] = [
  {
    id: "best-project",
    eyebrow: "Best Project",
    title: "ChangeRadar",
    description:
      "A ai-powered document change intelligence platform that detects, diffs, and highlights meaningful content updates so teams can track what changed and why it matters.",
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
      href: "https://changeradar1.vercel.app",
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
      "End-to-end development of responsive web interfaces, type-safe APIs, and reliable relational data layers built for production.",
    tags: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Nest.js", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
    ],
  },
  {
    id: "currently-learning",
    eyebrow: "Currently Learning",
    title: "AI Engineering & System Design",
    description:
      "Advancing through Programming Hero Next Level with focus on AI engineering, RAG & multi-agent systems, system design, and production DevOps.",
    tags: [
      { name: "RAG & LangChain", icon: SiLangchain },
      { name: "Multi-Agent Systems", icon: Bot },
      { name: "Vector Database", icon: DatabaseZap },
      { name: "Drizzle ORM", icon: SiDrizzle },
      { name: "System Design", icon: Network },
      { name: "Docker & CI/CD", icon: SiDocker },
    ],
  },
];
