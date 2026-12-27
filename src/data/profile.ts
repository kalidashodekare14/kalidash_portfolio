import {
  Blocks,
  Bot,
  Cloud,
  DatabaseZap,
  FileSearch,
  GitBranch,
  Workflow,
} from "lucide-react";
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
    "I build end-to-end web apps, combining intuitive interfaces, reliable backends, and thoughtful engineering to solve real problems with practical software.",
  email: "kalidashodekare14@gmail.com",
  location: "Dinajpur, Bangladesh",
  githubUrl: "https://github.com/kalidashodekare14",
  linkedinUrl: "https://www.linkedin.com/in/kalidash-odekare-webdev",
  whatsappUrl: "https://wa.me/8801776046270",
  resumePath:
    "https://drive.google.com/file/d/1ZiA1BjKZJ7EBIrv9goKuzDbDwumdIpR5/view?usp=sharing",
  portraitPath: "/images/image.jpg",
  availabilityLabel: "Open to Full Stack, Backend & Frontend Roles",
} as const;

export const heroSpotlightTabs: HeroSpotlightTab[] = [
  {
    id: "best-project",
    label: "Best project",
    title: "ChangeRadar",
    description:
      "Compares differences across any type of document and supports multiple AI providers.",
    tags: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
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
    title: "Full-stack engineering",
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
      label: "View tech stack",
      sectionId: "tech-stack",
    },
  },
  {
    id: "learning",
    label: "Learning",
    title: "Next Level Software Development with AI Engineering",
    subtitle: "Programming Hero · 2026",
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
