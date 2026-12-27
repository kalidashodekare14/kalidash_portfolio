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
      backend: "https://github.com/kalidashodekare14/EventHive",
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
