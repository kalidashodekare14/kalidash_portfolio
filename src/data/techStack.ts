import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiDrizzle,
  SiExpress,
  SiGithub,
  SiJavascript,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiRedux,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
} from "react-icons/si";
import {
  Blocks,
  Cloud,
  Database,
  KeyRound,
  Monitor,
  Server,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import type { TechCategory } from "@/types/portfolio";

export const techCategories: TechCategory[] = [
  {
    id: "frontend",
    title: "Frontend & UI Engineering",
    description:
      "Typed interfaces, accessible components, and smooth data fetching across modern React and Next.js apps.",
    icon: Monitor,
    items: [
      { name: "TypeScript", icon: SiTypescript },
      { name: "JavaScript", icon: SiJavascript },
      { name: "React", icon: SiReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "Redux Toolkit", icon: SiRedux },
      { name: "TanStack Query", icon: SiReactquery },
      { name: "React Hook Form", icon: SiReacthookform },
    ],
  },
  {
    id: "backend",
    title: "Backend & Distributed Systems",
    description:
      "APIs, background jobs, and tenant-aware services designed to stay predictable under real traffic.",
    icon: Server,
    items: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "NestJS", icon: SiNestjs },
      { name: "REST APIs", icon: Cloud },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "Multi-Tenant Architecture", icon: Blocks },
    ],
  },
  {
    id: "data-ops",
    title: "Databases, Auth & DevOps",
    description:
      "Relational data modeling, secure access, and containerized deployment from local development to production.",
    icon: Database,
    items: [
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "PostgreSQL RLS", icon: ShieldCheck },
      { name: "Prisma ORM", icon: SiPrisma },
      { name: "Drizzle ORM", icon: SiDrizzle },
      { name: "MongoDB", icon: SiMongodb },
      { name: "JWT & Auth", icon: KeyRound },
      { name: "Docker", icon: SiDocker },
      { name: "AWS", icon: FaAws },
      { name: "NGINX", icon: SiNginx },
      { name: "Git & GitHub", icon: SiGithub },
      { name: "Vercel", icon: SiVercel },
    ],
  },
];
