import {
  SiDocker,
  SiExpress,
  SiGit,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import { Cloud, KeyRound, Layers, ShieldCheck } from "lucide-react";
import type { TechCategory } from "@/types/portfolio";

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    description:
      "Building responsive, accessible interfaces with modern React ecosystems and production-ready design systems.",
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "React", icon: SiReact },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "Redux", icon: SiRedux },
      { name: "TanStack Query", icon: SiReactquery },
    ],
  },
  {
    id: "backend",
    title: "Backend & Distributed Systems",
    description:
      "Designing reliable APIs, service boundaries, and backend workflows for scalable product systems.",
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Nest.js", icon: SiNestjs },
      { name: "Express", icon: SiExpress },
      { name: "REST APIs", icon: Cloud },
      { name: "Redis", icon: SiRedis },
      { name: "System Design", icon: Layers },
    ],
  },
  {
    id: "data-devops",
    title: "Databases, Auth & DevOps",
    description:
      "Managing data integrity, secure access, and delivery pipelines for production-grade applications.",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Authentication", icon: KeyRound },
      { name: "Security & RLS", icon: ShieldCheck },
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: SiGit },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];
