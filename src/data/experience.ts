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
      "Built frontend and backend features for the QUANTIQEN SDI cybersecurity platform, which monitors raw client data for attack detection and risk assessment.",
      "Modeled tenant-isolated PostgreSQL schemas with Row-Level Security (RLS) and added EdDSA/JWT authentication.",
      "Published the @quantiqen/sdk Node.js package and quantiqen-sdk-python, with batching, retry with backoff, and rate-limit awareness.",
      "Contributed to anantnetra.com, REST APIs, and an Express.js ingestion edge that feeds security data into the platform.",
      "Moved background processing onto Redis and BullMQ queues to keep API responses fast.",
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
