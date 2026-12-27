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
    period: "June 2026 to November 2026",
    tenureNote: "Completed 4 months of a 6-month internship · Ended November 22, 2026",
    summary:
      "Worked across frontend, backend, and developer tooling for QUANTIQEN SDI and QIP, shipping production features and public SDK packages for a multi-tenant security platform.",
    highlights: [
      "Built frontend and backend features for QUANTIQEN SDI and QIP using Next.js, TypeScript, NestJS, and PostgreSQL.",
      "Modeled tenant-isolated PostgreSQL schemas with Row-Level Security (RLS) and integrated EdDSA/JWT authentication for secure multi-tenant access.",
      "Developed and published the @quantiqen/sdk Node.js package and quantiqen-sdk-python, including batching, retry with backoff, and rate-limit awareness.",
      "Contributed to the QUANTIQEN website, REST APIs, and an Express.js ingestion edge for sending security findings into the platform.",
      "Used Redis and BullMQ background queues to move heavy processing out of request paths and keep API responses fast.",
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
      { name: "Python", icon: SiPython },
      { name: "Docker", icon: SiDocker },
      { name: "NGINX", icon: SiNginx },
      { name: "AWS", icon: FaAws },
    ],
    featured: true,
  },
];
