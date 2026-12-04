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
    liveUrl: "https://changeradar.example.com",
    githubUrl: "https://github.com/kalidashodekare14/changeradar",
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
  {
    id: "helplink",
    title: "HelpLink",
    category: "Additional Full-Stack Build",
    featured: false,
    summary:
      "A full-stack support platform connecting people who need help with responders through structured requests and communication flows.",
    stack: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
    caseStudy: {
      problem:
        "Ad-hoc support requests are hard to track, prioritize, and resolve when communication is fragmented across channels.",
      solution:
        "HelpLink centralizes support requests into a structured full-stack workflow, giving users a clear way to submit needs, track status, and coordinate responses through a single platform.",
      architecture: [
        "React frontend delivers request submission and status tracking experiences.",
        "Express/Node.js API manages request lifecycle, user roles, and coordination logic.",
        "MongoDB stores flexible request and communication records for rapid iteration.",
      ],
      decisions: [
        "Modeled request status transitions explicitly to keep support workflows transparent.",
        "Kept UI flows simple for quick request creation and response handling.",
        "Separated API concerns to allow future notification and triage enhancements.",
      ],
    },
  },
  {
    id: "adoptly",
    title: "Adoptly",
    category: "Additional Full-Stack Build",
    featured: false,
    summary:
      "A pet adoption platform that streamlines listings, discovery, and adoption inquiries with a clean full-stack experience.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
    caseStudy: {
      problem:
        "Pet adoption listings often lack clear information flow, making it difficult for adopters to discover pets and for shelters to manage inquiries.",
      solution:
        "Adoptly provides a streamlined adoption experience with searchable listings, clear pet details, and structured inquiry flows that connect adopters and shelters through a consistent full-stack interface.",
      architecture: [
        "Next.js application provides searchable listings and detail pages with responsive UI.",
        "Backend APIs manage listings, inquiries, and adoption workflow data.",
        "Relational data modeling supports consistent listing attributes and inquiry tracking.",
      ],
      decisions: [
        "Designed listing and inquiry schemas to keep adoption workflows structured and auditable.",
        "Focused on clear UI hierarchy so key pet and adoption details are easy to scan.",
        "Used typed interfaces across the stack to keep feature changes safe.",
      ],
    },
  },
  {
    id: "healthcare-portal",
    title: "HealthCare Portal",
    category: "Additional Full-Stack Build",
    featured: false,
    summary:
      "A healthcare clinic portal for managing appointments, patient-facing information, and operational workflows through a streamlined web interface.",
    stack: [
      { name: "React", icon: SiReact },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
    caseStudy: {
      problem:
        "Clinic operations and patient interactions can become inefficient when scheduling, information, and communication are handled manually.",
      solution:
        "HealthCare Portal digitizes key clinic workflows with a web portal for appointment handling, patient-facing information, and structured operational processes that reduce manual coordination.",
      architecture: [
        "Frontend portal provides appointment and information workflows for patients and staff.",
        "Express API handles scheduling, records access patterns, and business rules.",
        "PostgreSQL stores structured operational data with relational integrity.",
      ],
      decisions: [
        "Structured appointment and patient-related data models for consistency and reporting.",
        "Prioritized clear form flows and validation to reduce operational errors.",
        "Kept backend services modular to support future clinic workflow extensions.",
      ],
    },
  },
];
