import { ShieldCheck, Workflow } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiHostinger,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiPostgresql,
  SiPrisma,
  SiRedis,
  SiShadcnui,
  SiTailwindcss,
  SiTanstack,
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
    period: "June 2026 – October 2026",
    summary:
      "Engineered and delivered full-stack production applications end-to-end at AnantNetra Technologies—owning frontend architecture, multi-tenant backend systems, performance/SEO tuning, and containerized cloud deployment.",
    highlights: [
      "Built responsive, component-driven frontend interfaces using Next.js, TypeScript, Tailwind CSS, shadcn/ui, and TanStack Query for reliable server-state caching and data fetching.",
      "Architected scalable multi-tenant backend APIs, tenant-isolated PostgreSQL schemas with Row-Level Security (RLS), Prisma ORM, and asynchronous job queues using NestJS, Express.js, TypeScript, Redis, and BullMQ.",
      "Boosted load performance and search discoverability through technical SEO, code-splitting, lazy loading, and SSR optimization.",
      "Containerized services with Docker and deployed production workloads on AWS EC2 configured with NGINX reverse proxy and Hostinger domain routing.",
    ],
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "TanStack Query", icon: SiTanstack },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express.js", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Multi-Tenant RLS", icon: ShieldCheck },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "Docker", icon: SiDocker },
      { name: "AWS EC2", icon: FaAws },
      { name: "NGINX", icon: SiNginx },
      { name: "Hostinger", icon: SiHostinger },
    ],
    featured: true,
  },
];
