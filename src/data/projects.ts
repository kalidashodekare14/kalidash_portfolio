import { Cloud, KeyRound, ShieldCheck, Sparkles, Workflow } from "lucide-react";
import { FaAws } from "react-icons/fa6";
import {
  SiDocker,
  SiExpress,
  SiFirebase,
  SiFramer,
  SiJavascript,
  SiMongodb,
  SiMongoose,
  SiNestjs,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReacthookform,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiSwiper,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";
import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    id: "changeradar",
    title: "ChangeRadar",
    category: "AI-Powered Document Change Intelligence",
    featured: true,
    summary:
      "Compares differences across any type of document and supports multiple AI providers.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "AWS S3", icon: Cloud },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "shadcn/ui", icon: SiShadcnui },
      { name: "RTK Query", icon: SiReactquery },
    ],
    liveUrl: "https://changeradar1.vercel.app",
    liveLabel: "Live Demo",
    repositories: {
      frontend: "https://github.com/kalidashodekare14/ChangeRadar-Frontend",
      backend: "https://github.com/kalidashodekare14/ChangeRadar-Backend",
    },
    caseStudy: {
      problem:
        "Reviewing document changes by hand is slow, especially when the meaningful edits are buried in long text diffs.",
      solution:
        "ChangeRadar compares differences across any type of document, supports multiple AI providers, and links each change back to its source evidence.",
      architecture: [
        "NestJS API services handle workspace access, document ingestion, and versioned review workflows.",
        "A deterministic diff engine compares parsed document blocks and stores each change with source evidence.",
        "Redis and BullMQ run parsing, diffing, and AI analysis in the background.",
        "PostgreSQL with Prisma stores workspaces, versions, and review states, and AWS S3 stores uploaded files.",
        "The Next.js frontend uses RTK Query for server state and renders diffs, evidence panels, and review controls.",
      ],
      decisions: [
        "Kept diff detection deterministic and evidence-linked, with AI analysis as supporting context.",
        "Added provider-agnostic AI adapters so models can change without changing the review workflow.",
        "Moved parsing, diffing, and AI analysis to background workers to keep API responses fast.",
        "Used TypeScript across the API and frontend.",
      ],
    },
  },
  {
    id: "quantiqen-sdi",
    title: "QUANTIQEN SDI Platform",
    category: "Cybersecurity Platform",
    featured: true,
    summary:
      "A cybersecurity platform that monitors raw client data for attack detection and risk assessment. I worked on the frontend and backend at AnantNetra Technologies.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express.js", icon: SiExpress },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "PostgreSQL RLS", icon: ShieldCheck },
      { name: "EdDSA / JWT", icon: KeyRound },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "Docker", icon: SiDocker },
      { name: "NGINX", icon: SiNginx },
      { name: "AWS", icon: FaAws },
    ],
    liveUrl: "https://anantnetra.com/quantiqen",
    liveLabel: "Product Page",
    caseStudy: {
      problem:
        "Security teams need to monitor raw client data for attack detection and risk assessment while keeping each tenant's data isolated.",
      solution:
        "QUANTIQEN SDI is a cybersecurity platform that monitors raw client data for attack detection and risk assessment. I worked across the frontend and backend, along with developer SDKs and the product website.",
      architecture: [
        "Next.js frontend and NestJS backend services built with TypeScript.",
        "PostgreSQL Row-Level Security isolates tenant data at the database layer.",
        "EdDSA-signed JWT authentication secures access across services.",
        "Redis and BullMQ handle background processing so API requests stay responsive.",
        "An Express.js ingestion edge receives security data and forwards it into the platform.",
        "@quantiqen/sdk for Node.js and quantiqen-sdk-python provide batching, retry with backoff, and rate limiting for integrations.",
      ],
      decisions: [
        "Used PostgreSQL Row-Level Security for tenant isolation instead of relying only on application filters.",
        "Used EdDSA-signed JWT access tokens for asymmetric verification across services.",
        "Published SDKs for Node.js and Python so clients can integrate without writing custom HTTP code.",
        "Moved background processing to Redis and BullMQ to keep API responses fast.",
      ],
    },
  },
  {
    id: "eventhive",
    title: "EventHive Backend System",
    category: "Event Booking REST API",
    featured: true,
    summary:
      "An event booking backend with role-based access for attendees and organizers and database-level seat guarantees to prevent overselling.",
    stack: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "JWT", icon: KeyRound },
      { name: "REST API", icon: Cloud },
    ],
    liveUrl: "https://event-hive-steel-alpha.vercel.app",
    liveLabel: "Live API",
    repositories: {
      backend: "https://github.com/kalidashodekare14/EventHive",
    },
    caseStudy: {
      problem:
        "Event booking APIs need predictable endpoints, clear roles for attendees and organizers, and a way to stop two people from booking the last seat at the same time.",
      solution:
        "EventHive is a TypeScript REST API with auth, event, and booking modules. Seat availability is enforced in PostgreSQL so concurrent bookings cannot oversell an event.",
      architecture: [
        "Express.js 5 API written in TypeScript with separate auth, event, and booking modules.",
        "PostgreSQL stores events and bookings, with database-level seat checks as the source of truth for capacity.",
        "JWT authentication with bcryptjs password hashing and role-based access for attendees and organizers.",
        "Versioned REST endpoints under /api/v1 with validation and consistent error responses.",
        "Deployed on Vercel with a hosted PostgreSQL database.",
      ],
      decisions: [
        "Enforced seat integrity inside PostgreSQL instead of checking remaining seats only in application memory.",
        "Separated routing, validation, and service logic so each module stays small and testable.",
        "Used role-based authorization to keep organizer actions separate from attendee actions.",
        "Versioned the API from day one so client applications can evolve safely.",
      ],
    },
  },
  {
    id: "helplink",
    title: "HelpLink",
    category: "Disaster Relief & Donation Platform",
    featured: false,
    summary:
      "A disaster relief and donation platform connecting donors, receivers, volunteers, and admins in Bangladesh.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "RTK Query", icon: SiReactquery },
      { name: "React Hook Form", icon: SiReacthookform },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Mongoose", icon: SiMongoose },
      { name: "OpenAI API", icon: Sparkles },
      { name: "NextAuth / JWT", icon: KeyRound },
    ],
    liveUrl: "https://helplink-frontend.vercel.app",
    liveLabel: "Live Demo",
    repositories: {
      frontend: "https://github.com/kalidashodekare14/HelpLink_Frontend",
      backend: "https://github.com/kalidashodekare14/HelpLink_Backend",
    },
    caseStudy: {
      problem:
        "Disaster relief requests in Bangladesh can be hard to verify and prioritize, and donors need a reliable way to find people who need help.",
      solution:
        "HelpLink connects donors, receivers, volunteers, and admins with role-based dashboards, volunteer verification, AI urgency triage, and local payment support.",
      architecture: [
        "Next.js and Tailwind CSS frontend using RTK Query for data fetching and React Hook Form for request and donation forms.",
        "Node.js and Express.js REST API connected to MongoDB through Mongoose models.",
        "NextAuth and JWT middleware protect routes for receivers, donors, volunteers, and admins.",
        "SSLCommerz, bKash, and Nagad support local donation payments and transaction tracking.",
        "The OpenAI API classifies request urgency and powers a support chatbot.",
      ],
      decisions: [
        "Added AI urgency triage so urgent requests can be prioritized.",
        "Separated permissions across four roles with NextAuth and JWT middleware.",
        "Integrated local payment methods used by donors in Bangladesh.",
        "Made volunteer verification part of the request flow.",
      ],
    },
  },
  {
    id: "adoptly",
    title: "Adoptly",
    category: "Team Pet Adoption Platform",
    featured: false,
    summary:
      "A team-built pet adoption platform for browsing adoptable pets and contacting shelters.",
    stack: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "TanStack Query", icon: SiReactquery },
      { name: "Firebase", icon: SiFirebase },
      { name: "React Hook Form", icon: SiReacthookform },
      { name: "Framer Motion", icon: SiFramer },
      { name: "Swiper", icon: SiSwiper },
    ],
    liveUrl: "https://adoptly-team-project.vercel.app",
    liveLabel: "Live Site",
    repositories: {
      codeLinks: [
        {
          label: "Repository",
          href: "https://github.com/Mehedi86/adoptly-team-project",
        },
      ],
    },
    caseStudy: {
      problem:
        "Small shelters need one clear place to list pets so visitors can browse, compare, and contact them.",
      solution:
        "Adoptly is a team-built Next.js adoption platform with pages for the adoption list, pet details, services, blog, contributors, and contact.",
      architecture: [
        "Next.js application with routes for home, adoption list, pet details, about, services, blog, contributors, and contact.",
        "Firebase provides the backend services and data layer for listings and app content.",
        "TanStack Query manages server state and caching for listing and detail views.",
        "Tailwind CSS, Framer Motion, and Swiper handle the responsive layout, transitions, and carousels.",
        "React Hook Form validates contact and adoption inquiry inputs before submission.",
      ],
      decisions: [
        "Split browsing into a dedicated adoption list and pet detail pages.",
        "Used Firebase to keep backend setup light for a short team project cycle.",
        "Kept reusable components and layout primitives shared across pages.",
      ],
    },
  },
];
