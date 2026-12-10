import { KeyRound, ShieldCheck } from "lucide-react";
import {
  SiDocker,
  SiExpress,
  SiMongodb,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiRedis,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "changeradar",
    title: "ChangeRadar",
    category: "Document Change Intelligence",
    featured: true,
    summary:
      "A document change intelligence platform that detects, diffs, and highlights meaningful content updates so teams can track what changed and why it matters.",
    impact: "Turns noisy document edits into actionable, reviewable change insights.",
    stack: [
      { name: "Nest.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Shadcn", icon: SiShadcnui },
    ],
    liveUrl: "https://changeradar1.vercel.app",
    repositories: {
      frontend: "https://github.com/kalidashodekare14/ChangeRadar-Frontend",
      backend: "https://github.com/kalidashodekare14/ChangeRadar-Backend",
      // backend: add the backend repository URL when it is public.
    },
    caseStudy: {
      problem:
        "Teams monitoring evolving documents struggle to identify meaningful changes quickly, especially when updates are frequent and buried in large text diffs.",
      solution:
        "ChangeRadar ingests document versions, computes structured diffs, and surfaces meaningful content changes through a focused review interface so teams can understand updates quickly without manually scanning noisy text.",
      architecture: [
        "Nest.js backend services handle ingestion, diff processing, and change classification workflows.",
        "PostgreSQL with Prisma stores document versions, metadata, and structured diff records for reliable querying.",
        "Next.js frontend presents change timelines, diff views, and actionable summaries with a focused UI.",
      ],
      decisions: [
        "Modeled document versions and diff artifacts explicitly to support traceable change history.",
        "Separated ingestion/diff processing concerns from presentation for maintainable system evolution.",
        "Used typed end-to-end contracts with TypeScript to reduce regression risk across API and UI boundaries.",
      ],
    },
  },
  {
    id: "quantiqen-sdi",
    title: "QUANTIQEN SDI Platform",
    category: "Production — Multi-Tenant Security SaaS",
    featured: true,
    summary:
      "A production multi-tenant security and data intelligence platform focused on secure tenant isolation, authenticated access, and developer-friendly integrations.",
    impact: "Supported secure production workflows for tenant-aware data and platform access.",
    stack: [
      { name: "Nest.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "EdDSA/JWT", icon: KeyRound },
      { name: "RLS", icon: ShieldCheck },
    ],
    caseStudy: {
      problem:
        "Multi-tenant security platforms need strict data isolation, reliable authentication, and integration surfaces without compromising developer velocity.",
      solution:
        "QUANTIQEN SDI combines tenant-aware backend services, PostgreSQL row-level security, and EdDSA/JWT authentication with developer SDKs to deliver secure, production-ready platform access without slowing integration workflows.",
      architecture: [
        "Backend services enforce tenant-aware access patterns and secure API boundaries for platform operations.",
        "PostgreSQL Row-Level Security (RLS) provides database-level tenant isolation as a defense-in-depth control.",
        "EdDSA/JWT-based authentication supports secure service and user access flows across platform components.",
      ],
      decisions: [
        "Applied PostgreSQL RLS to keep tenant isolation close to the data layer, reducing application-layer leakage risk.",
        "Adopted EdDSA/JWT for modern, verifiable authentication flows suited to distributed services.",
        "Shipped SDK surfaces (@quantiqen/sdk, quantiqen-sdk-python) to make secure integration practical for developers.",
      ],
    },
  },
  {
    id: "eventhive-backend",
    title: "EventHive Backend System",
    category: "Backend — High-Concurrency API",
    featured: true,
    summary:
      "A backend system designed for event-driven workflows and high-concurrency API traffic, emphasizing reliability, data integrity, and scalable service patterns.",
    impact: "Built for consistent API behavior under concurrent event and booking workloads.",
    stack: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Nest.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "Docker", icon: SiDocker },
    ],
    repositories: {
      backend: "https://github.com/kalidashodekare14/EventHive",
    },
    caseStudy: {
      problem:
        "Event platforms face bursty traffic, concurrent state changes, and consistency challenges when many users interact with time-sensitive resources.",
      solution:
        "EventHive uses a modular Nest.js backend with transactional PostgreSQL writes and Redis-backed coordination patterns to keep event and booking workflows reliable under concurrent, bursty traffic.",
      architecture: [
        "Nest.js service modules organize domain logic for events, bookings, and operational workflows.",
        "PostgreSQL provides transactional integrity for critical state changes and persistence.",
        "Redis-backed patterns support caching and fast coordination for high-read/high-concurrency paths.",
      ],
      decisions: [
        "Prioritized transactional boundaries around critical write operations to protect data consistency.",
        "Used caching and queue-friendly service boundaries to absorb traffic spikes without coupling core logic.",
        "Structured the backend for observability and maintainability as features and load grow.",
      ],
    },
  },
];
