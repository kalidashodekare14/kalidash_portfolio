import { Blocks, Bot, Cloud, DatabaseZap, FileSearch, GitBranch, Workflow } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiLangchain,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiTypescript,
} from "react-icons/si";
import type { HeroSpotlightTab } from "@/types/portfolio";

export const profile = {
  name: "Kalidash Odekare",
  role: "Full Stack Developer",
  headline: "Kalidash Odekare | Full Stack Developer",
  valueProposition:
    "I build end-to-end web applications, pairing responsive interfaces with reliable backend systems, secure data layers, and practical AI features that hold up in production.",
  email: "kalidashodekare14@gmail.com",
  location: "Dinajpur, Bangladesh",
  githubUrl: "https://github.com/kalidashodekare14",
  linkedinUrl: "https://www.linkedin.com/in/kalidash-odekare-webdev",
  resumePath: "/resume/resume.pdf",
  portraitPath: "/images/image.jpg",
  availabilityLabel: "Open to Full Stack & Frontend Roles",
} as const;

export const heroSpotlightTabs: HeroSpotlightTab[] = [
  {
    id: "best-project",
    label: "Best project",
    eyebrow: "Featured work",
    title: "ChangeRadar",
    description:
      "An AI-powered document change intelligence platform that compares differences across any type of document and supports multiple AI providers, so teams can see exactly what changed and why it matters.",
    tags: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "AWS S3", icon: Cloud },
    ],
    action: {
      label: "View details",
      caseStudyId: "changeradar",
    },
  },
  {
    id: "core-skills",
    label: "Core skills",
    eyebrow: "Daily toolkit",
    title: "Full-stack engineering",
    description:
      "I work across the whole stack, from responsive interfaces and typed APIs to relational data, background queues, and containerized deployment.",
    tags: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Drizzle ORM", icon: SiDrizzle },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "Docker", icon: SiDocker },
      { name: "NGINX", icon: SiNginx },
      { name: "AWS", icon: FaAws },
    ],
    action: {
      label: "See the full tech stack",
      sectionId: "tech-stack",
    },
  },
  {
    id: "learning",
    label: "Learning",
    eyebrow: "In progress · 2026",
    title: "Next Level Software Development with AI Engineering",
    subtitle: "Level 2 · 2026",
    description:
      "Building production-ready AI features and scalable SaaS systems through Programming Hero's advanced engineering program.",
    tags: [
      { name: "Vector databases", icon: DatabaseZap },
      { name: "Multi-tenant SaaS architecture", icon: Blocks },
      { name: "LangChain", icon: SiLangchain },
      { name: "RAG", icon: FileSearch },
      { name: "Multi-agent systems", icon: Bot },
      { name: "CI/CD", icon: GitBranch },
    ],
  },
];
