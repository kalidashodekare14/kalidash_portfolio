import { Workflow } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiPrisma,
  SiPython,
  SiRedis,
  SiTypescript,
} from "react-icons/si";
import type { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "anantnetra-quantiqen",
    role: "Full Stack Developer Intern",
    company: "AnantNetra Technologies Private Limited",
    companyUrl: "https://anantnetra.com",
    employmentType: "Internship",
    location: "Remote",
    period: "June 2026 to November 22, 2026",
    highlights: [
      "Built responsive frontend interfaces with Next.js, TypeScript, Tailwind CSS, shadcn/ui, and TanStack Query with reliable caching and server-state sync.",
      "Architected multi-tenant backend APIs in NestJS, Express.js, and TypeScript, using PostgreSQL Row-Level Security, Prisma ORM, and Redis with BullMQ for background queues.",
      "Improved load times and search visibility through technical SEO, code-splitting, lazy loading, and SSR optimization.",
      "Containerized services with Docker and shipped production workloads on AWS EC2 behind NGINX reverse proxy with Hostinger domain routing.",
    ],
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express.js", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      // { name: "Python", icon: SiPython },
      { name: "Docker", icon: SiDocker },
      { name: "NGINX", icon: SiNginx },
      { name: "AWS", icon: FaAws },
    ],
    featured: true,
  },
];
