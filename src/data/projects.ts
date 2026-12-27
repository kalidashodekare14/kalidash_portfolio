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
      "An AI-powered document change intelligence platform that compares differences across PDFs, DOCX, TXT, and Markdown files, links every change to source evidence, and supports multiple AI providers.",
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
        "Teams monitoring long-lived documents struggle to tell which edits actually matter. Important changes get buried in noisy text diffs, versions are hard to trace, and reviewers have to manually connect an update to the section it came from.",
      solution:
        "ChangeRadar ingests document versions, runs a deterministic diff engine, and links each meaningful change back to its source evidence. AI analysis is layered on top as assistive context, with multiple providers supported, so teams get a clear review workflow without giving up auditability.",
      architecture: [
        "NestJS API services enforce workspace RBAC, manage document ingestion, and coordinate versioned review workflows.",
        "A deterministic diff engine compares parsed document blocks and stores each change with source evidence instead of relying on model output.",
        "Redis and BullMQ run parsing, diffing, and pluggable AI analysis asynchronously so uploads and reviews stay responsive.",
        "PostgreSQL with Prisma persists workspaces, versions, and review states, while S3 presigned uploads move large files directly to object storage.",
        "The Next.js frontend uses RTK Query for server state and renders side-by-side diffs, evidence panels, and review controls.",
      ],
      decisions: [
        "Kept diff detection deterministic and evidence-linked, positioning LLM analysis strictly as assistive context.",
        "Built provider-agnostic AI adapters so teams can switch models without touching the review workflow.",
        "Modeled document versions and diff artifacts explicitly to support traceable history and auditability.",
        "Moved heavy ingestion and analysis into background workers to keep API latency predictable.",
        "Used end-to-end TypeScript contracts across the API and UI to reduce regression risk.",
      ],
    },
  },
  {
    id: "quantiqen-sdi",
    title: "QUANTIQEN SDI Platform",
    category: "Production Multi-Tenant Security Platform",
    featured: true,
    summary:
      "Security decision infrastructure that turns scattered scanner findings into prioritized, explainable risk decisions. Built at AnantNetra Technologies for multi-tenant security teams.",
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
        "Security teams collect findings from many scanners and tools, but raw findings do not tell them what to fix first. Without context, scoring, and a clear decision trail, critical risk gets lost in volume and tenants need strict isolation between their data.",
      solution:
        "QUANTIQEN SDI turns security findings into prioritized risk insights across detect, understand, score, and decide stages. I contributed across the frontend, backend, product website, and the public SDK packages teams use to send findings into the platform.",
      architecture: [
        "Multi-tenant NestJS services expose typed REST APIs for findings, scoring, and decision workflows.",
        "PostgreSQL Row-Level Security isolates tenant data at the database layer, reinforced by EdDSA-signed JWTs for authentication.",
        "Redis and BullMQ handle asynchronous processing so ingestion and enrichment do not block API requests.",
        "An Express.js ingestion edge accepts findings from external tools and forwards them into the platform.",
        "@quantiqen/sdk for Node.js and quantiqen-sdk-python give integrators batching, retry with backoff, and rate-limit awareness.",
        "The Next.js frontend and product website present risk insights and documentation for security teams.",
      ],
      decisions: [
        "Enforced tenant isolation with PostgreSQL RLS rather than relying only on application-level filters.",
        "Used EdDSA-signed JWT access tokens for asymmetric verification across services.",
        "Shipped official SDKs in two languages so teams can integrate without hand-rolling HTTP clients.",
        "Paired deterministic risk scoring with explainable outputs so decisions can be reviewed and defended.",
        "Kept background processing on Redis and BullMQ to protect request latency under load.",
      ],
    },
  },
  {
    id: "eventhive",
    title: "EventHive Backend System",
    category: "Event Booking REST API",
    featured: true,
    summary:
      "A production-style event booking API with role-based access for attendees and organizers, backed by database-level seat guarantees so concurrent bookings never oversell an event.",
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
        "Event booking systems break in familiar ways. Two people book the last seat at the same moment, organizers lack clear control over their events, and clients need predictable, versioned endpoints instead of ad hoc routes.",
      solution:
        "EventHive is a TypeScript REST API organized around auth, event, and booking modules. Attendees can discover events and reserve seats, organizers can manage their listings, and seat availability is enforced at the database level so overbooking cannot slip through under concurrent requests.",
      architecture: [
        "Express.js 5 API written in TypeScript with separate auth, event, and booking modules and shared service layers.",
        "PostgreSQL persistence using pg, with database-level seat availability constraints as the source of truth for booking capacity.",
        "JWT authentication with bcryptjs password hashing and role-based access for attendees and organizers.",
        "Versioned REST endpoints under /api/v1 with validation and consistent error responses.",
        "Deployed on Vercel as a live API with a hosted PostgreSQL database.",
      ],
      decisions: [
        "Enforced seat integrity inside PostgreSQL instead of checking remaining seats only in application memory.",
        "Separated routing, validation, and service logic so each module stays small and testable.",
        "Used role-based authorization to keep organizer actions separate from attendee actions.",
        "Versioned the API from day one so client applications can evolve safely.",
        "Kept configuration typed and environment-driven for predictable deployment.",
      ],
    },
  },
  {
    id: "helplink",
    title: "HelpLink",
    category: "Disaster Relief & Donation Platform",
    featured: false,
    summary:
      "A disaster relief and donation platform connecting donors, receivers, volunteers, and admins, with AI-assisted urgency triage and local payment flows built for Bangladesh.",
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
        "When floods, cyclones, or severe winter weather hit Bangladesh, affected families often do not know where to find reliable support, and willing donors cannot easily locate verified people in need. Critical aid gets delayed in the gap.",
      solution:
        "HelpLink connects donors, receivers, volunteers, and admins on one platform. Volunteers verify requests so donors can give with confidence, AI helps surface urgent cases, a chatbot guides users through the process, and each role gets its own protected dashboard.",
      architecture: [
        "Next.js and Tailwind CSS frontend using RTK Query and Axios for API caching and data fetching, with React Hook Form for validated request and donation forms.",
        "REST API built with Node.js and Express.js, connected to MongoDB through Mongoose models for users, requests, donations, and verification state.",
        "NextAuth and JWT with middleware-based role access control isolate routes for receivers, donors, volunteers, and admins.",
        "SSLCommerz, bKash, and Nagad integrations support local donation payments and transaction tracking.",
        "OpenAI API classifies request urgency automatically and powers a support chatbot for user guidance.",
      ],
      decisions: [
        "Added AI urgency triage so life-critical requests can be prioritized without waiting for manual review.",
        "Separated permissions across four roles with NextAuth and JWT middleware to keep each dashboard focused.",
        "Integrated local payment methods familiar to donors in Bangladesh instead of card-only checkout.",
        "Paired RTK Query with React Hook Form so multi-step forms stay responsive and well validated.",
        "Made volunteer verification part of the core flow so donors can trust the requests they see.",
      ],
    },
  },
  {
    id: "adoptly",
    title: "Adoptly",
    category: "Team Pet Adoption Platform",
    featured: false,
    summary:
      "A collaborative pet adoption platform where visitors browse adoptable pets, read care resources, and connect with shelters through a responsive, animated interface.",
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
        "Small shelters and adoption groups often share pets through scattered social posts, which makes listings hard to browse, compare, and keep current. Visitors need a clear path from discovering a pet to contacting the shelter.",
      solution:
        "Adoptly is a team-built adoption platform with dedicated pages for the adoption list, individual pet details, services, blog stories, contributors, and contact. The interface focuses on clear browsing, smooth motion, and responsive layouts across devices.",
      architecture: [
        "Next.js application with routes for home, adoption list, pet details, about, services, blog, contributors, and contact.",
        "Firebase provides the backend services and data layer for listings and app content.",
        "TanStack Query manages server state and caching for listing and detail views.",
        "Tailwind CSS, Framer Motion, and Swiper deliver the responsive layout, transitions, and testimonial carousels.",
        "React Hook Form validates contact and adoption inquiry inputs before submission.",
      ],
      decisions: [
        "Split browsing into a dedicated adoption list and pet detail pages so each screen has a clear job.",
        "Used Firebase to keep backend setup light for a short team project cycle.",
        "Added motion and carousels where they support the story without hiding core pet information.",
        "Worked through a shared Git and GitHub workflow with branches and pull requests across the team.",
        "Kept reusable components and layout primitives shared across pages for visual consistency.",
      ],
    },
  },
];
