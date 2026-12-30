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
    category: "AI-Powered Document Change Intelligence",
    featured: true,
    image: {
      src: "/images/projects/changeradar.svg",
      alt: "ChangeRadar document diff review dashboard preview",
    },
    gallery: [
      "/images/projects/changeradar.svg",
      "/images/projects/changeradar-review.svg",
      "/images/projects/changeradar-evidence.svg",
    ],
    challenges: [
      {
        title: "Deterministic diffs on noisy documents",
        description:
          "Raw text diffs buried reviewers in noise. Document versions had to be modeled explicitly and compared in a repeatable way that preserved source evidence for every detected change.",
      },
      {
        title: "Keeping heavy processing off the request path",
        description:
          "Parsing, diffing, and optional LLM analysis can take seconds on large files. Redis and BullMQ jobs isolate that work so uploads and review actions stay responsive.",
      },
      {
        title: "Making AI output auditable instead of authoritative",
        description:
          "LLM summaries can drift or miss context. The review flow treats AI insight as assistive context linked to deterministic evidence, so reviewers always see what actually changed.",
      },
      {
        title: "Workspace isolation and review state",
        description:
          "RBAC, tenant-aware data access, and explicit review states had to line up across API and UI so teams could collaborate without leaking documents across workspaces.",
      },
    ],
    futurePlans: [
      {
        title: "Semantic change classification",
        description:
          "Group changes into categories such as policy, pricing, or compliance updates and let teams filter review queues by risk level.",
      },
      {
        title: "Evaluation harness for AI analysis",
        description:
          "Add regression fixtures and scoring for summaries and impact notes so prompt or model changes can be measured before release.",
      },
      {
        title: "Reviewer collaboration",
        description:
          "Support inline comments, assignments, and approval trails on specific diff blocks, with notifications through email and chat webhooks.",
      },
      {
        title: "Storage and cost controls",
        description:
          "Introduce retention policies, compressed diff artifacts, and caching for repeated comparisons to keep large workspaces efficient.",
      },
    ],
    summary:
      "A ai-powered document change intelligence platform that detects, diffs, and highlights meaningful content updates so teams can track what changed and why it matters.",
    impact:
      "Turns noisy document edits into actionable, reviewable change insights.",
    stack: [
      { name: "Nest.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Redis", icon: SiRedis },
      { name: "Docker", icon: SiDocker },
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
        "NestJS API services enforce workspace RBAC, manage document ingestion, and run deterministic version diffing.",
        "Redis and BullMQ process heavy document parsing and pluggable LLM impact analysis asynchronously without blocking user requests.",
        "PostgreSQL with Prisma and S3-compatible object storage persist versioned files, source-block evidence, and auditable review states.",
        "Next.js frontend delivers side-by-side and unified diff views, evidence panels, and interactive review workflows.",
      ],
      decisions: [
        "Kept diff detection deterministic and evidence-linked while positioning LLM analysis strictly as assistive context.",
        "Modeled document versions and diff artifacts explicitly to support traceable change history and auditability.",
        "Separated async ingestion, diff processing, and pluggable LLM adapters from presentation for maintainable system evolution.",
        "Used end-to-end TypeScript contracts across API and UI boundaries to reduce regression risk.",
      ],
    },
  },
  {
    id: "helpLink",
    title: "HelpLink",
    category: "MERN Stack Disaster Relief Application",
    featured: true,
    image: {
      src: "/images/projects/helplink.svg",
      alt: "HelpLink disaster relief request and donation dashboard preview",
    },
    gallery: [
      "/images/projects/helplink.svg",
      "/images/projects/helplink-requests.svg",
      "/images/projects/helplink-donate.svg",
    ],
    challenges: [
      {
        title: "Separating four role-based experiences",
        description:
          "Receivers, donors, volunteers, and admins each needed distinct permissions and dashboards. NextAuth and JWT middleware had to enforce those boundaries consistently across UI routes and API endpoints.",
      },
      {
        title: "Triaging urgent requests quickly",
        description:
          "During disasters, manual review slows down aid. The backend calls OpenAI to classify urgency while volunteers still verify requests, balancing speed with trust.",
      },
      {
        title: "Local donation payments",
        description:
          "Donors in Bangladesh rely on bKash, Nagad, and cards through SSLCommerz. Each callback and transaction state had to be handled carefully so donation status stayed accurate.",
      },
      {
        title: "Building trust on low-connectivity connections",
        description:
          "Forms and dashboards needed to stay usable on modest mobile connections, which pushed the UI toward clear states, cached API data with RTK Query, and validated multi-step forms.",
      },
    ],
    futurePlans: [
      {
        title: "Offline-first and SMS fallback",
        description:
          "Allow volunteers to queue requests offline and submit by SMS or a lightweight progressive web app when mobile data is unreliable.",
      },
      {
        title: "Map-based volunteer matching",
        description:
          "Match nearby volunteers to verified requests using location data and show response coverage by district.",
      },
      {
        title: "Fraud and abuse safeguards",
        description:
          "Add rate limiting, duplicate request detection, and a clearer audit trail for verification decisions.",
      },
      {
        title: "Localization and accessibility",
        description:
          "Ship Bangla language support, low-bandwidth asset modes, and screen reader improvements for every role dashboard.",
      },
    ],
    summary:
      "HelpLink is a MERN Stack disaster relief and donation platform connecting donors, receivers, volunteers, and admins for rapid crisis response in Bangladesh.",
    impact:
      "Supported secure production workflows for tenant-aware data and platform access.",
    stack: [
      { name: "Express.js", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
    ],
    liveUrl: "https://helplink-frontend.vercel.app",
    repositories: {
      frontend: "https://github.com/kalidashodekare14/HelpLink_Frontend",
      backend: "https://github.com/kalidashodekare14/HelpLink_Backend",
      // backend: add the backend repository URL when it is public.
    },
    caseStudy: {
      problem:
        "When floods, cyclones, or severe winters strike Bangladesh, affected families don't know where to seek reliable support, and willing donors can't easily find verified people in need. As a result, critical aid gets delayed.",
      solution:
        "HelpLink solves this by connecting donors, receivers, volunteers, and admins on a single MERN stack web app. Volunteers verify requests so donors can give with confidence. To make things faster during emergencies, the platform uses AI to detect urgent cases, offers an AI chatbot for user guidance, and provides separate JWT-protected dashboards for each role.",
      architecture: [
        "Frontend: Built with Next.js and Tailwind CSS, using RTK Query and Axios for efficient API caching and data fetching, alongside React Hook Form for validated inputs.",
        "Backend: A RESTful API built with Node.js and Express.js, connected to MongoDB via Mongoose for structured data modeling.",
        "Auth & Security: Uses NextAuth and JWT with middleware-based role access control to isolate routes and dashboards for Receivers, Donors, Volunteers, and Admins.",
        "Payment Integration: Integrated SSLCommerz along with bKash and Nagad to handle secure online donations and transaction tracking.",
        "AI Integration: Connects to the OpenAI API on the backend to classify request urgency levels automatically and power the real-time support chatbot.",
      ],
      decisions: [
        "AI Urgency Triage: Integrated OpenAI to score request urgency automatically, reducing response time for life-critical cases without waiting for manual admin approval.",
        "Four-Role Access Architecture: Used NextAuth and JWT middleware to separate permissions cleanly across Receiver, Donor, Volunteer, and Admin dashboards.",
        "Bangladesh-First Payment Flow: Added SSLCommerz with bKash and Nagad support so local donors can contribute easily using familiar mobile banking methods.",
        "RTK Query + React Hook Form: Paired RTK Query for automated API caching with React Hook Form to keep multi-step request and donation forms fast and well-validated.",
      ],
    },
  },
  {
    id: "healthcare",
    title: "HealthCare",
    category: "Doctor Appointment System",
    featured: true,
    image: {
      src: "/images/projects/healthcare.svg",
      alt: "HealthCare doctor appointment and admin analytics dashboard preview",
    },
    gallery: [
      "/images/projects/healthcare.svg",
      "/images/projects/healthcare-schedule.svg",
      "/images/projects/healthcare-analytics.svg",
    ],
    challenges: [
      {
        title: "Booking without double-booking",
        description:
          "Appointment slots must remain consistent when multiple patients try to book the same doctor. Server-side validation and careful state updates prevent overlapping reservations.",
      },
      {
        title: "Multi-criteria doctor discovery",
        description:
          "Patients search by name, department, and specialization, which required dynamic query building and responsive filtering without slow page transitions.",
      },
      {
        title: "One codebase for UI and API",
        description:
          "Using Next.js API routes kept the MERN stack compact, but it demanded clear boundaries between route handlers, database models, and dashboard views.",
      },
      {
        title: "Turning raw records into admin insight",
        description:
          "Clinic admins needed live totals for doctors, patients, appointments, and revenue, so MongoDB aggregation queries were designed alongside the admin dashboard.",
      },
    ],
    futurePlans: [
      {
        title: "Conflict-safe scheduling",
        description:
          "Move slot holds and confirmations into atomic transactions or a dedicated scheduling service with clear concurrency tests.",
      },
      {
        title: "Telemedicine visits",
        description:
          "Add secure video consultations and in-app notes so follow-ups do not require another in-person trip.",
      },
      {
        title: "Automated reminders and waitlists",
        description:
          "Send email and SMS reminders, release cancelled slots automatically, and offer waitlists for high-demand doctors.",
      },
      {
        title: "Operational hardening",
        description:
          "Introduce role-based staff accounts, audit logs, payment reconciliation reports, and automated tests for booking and analytics flows.",
      },
    ],
    summary:
      "A mern-stack doctor appointment platform where patients can search specialists, book consultations, and pay online, backed by an admin dashboard for managing appointments, users, and revenue analytics.",
    impact:
      "Built for consistent API behavior under concurrent event and booking workloads.",
    stack: [
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "MongoDB", icon: SiMongodb },
      { name: "Tailwin CSS", icon: SiTailwindcss },
    ],
    repositories: {
      frontend: "https://health-care14.vercel.app/",
      backend: "https://github.com/kalidashodekare14/HealthCare",
    },
    caseStudy: {
      problem:
        "Patients face long queues and difficulty finding the right specialists, while clinic admins lack a centralized tool to manage bookings, records, and revenue.",
      solution:
        "The platform lets patients filter doctors by name, department, or specialization to book and pay online, while giving admins full control over operations and real-time analytics from one dashboard.",
      architecture: [
        "Full-Stack Framework: Built as a unified MERN-Stack application using Next.js, leveraging its built-in API routes and dynamic routing to handle both server-side logic and frontend rendering in a single codebase.",
        "Frontend & Styling: Developed with Tailwind CSS to create a clean, responsive user interface for doctor filtering, appointment booking, and the admin analytics dashboard.",
        "Database Layer: Connected directly to MongoDB to store and query doctor profiles, patient records, appointment slots, and payment statuses.",
        "Dynamic Routing & Dashboards: Used Next.js dynamic routes to generate individual doctor profile pages and separate patient appointment views from admin management controls.",
      ],
      decisions: [
        "Unified Next.js MERN-Stack Setup: Instead of maintaining a separate backend server, I used Next.js API routes and dynamic routing to keep data fetching, server logic, and UI rendering tightly integrated and fast to deploy.",
        "Multi-Criteria Doctor Filtering: Implemented dynamic query filtering by name, department, and specialization so patients can quickly find the right doctor without browsing through long lists.",
        "MongoDB for Flexible Medical Records: Chose MongoDB to manage varied doctor schedules, appointment bookings, and payment data cleanly with fast read performance for dashboard analytics.",
        "Centralized Admin Analytics: Built dedicated aggregation queries for the admin dashboard to display real-time counts of total doctors, patients, appointments, and revenue in one place.",
      ],
    },
  },
];
