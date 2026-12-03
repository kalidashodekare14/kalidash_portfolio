import type { ExperienceItem } from "@/types/portfolio";

export const experiences: ExperienceItem[] = [
  {
    id: "anantnetra-quantiqen",
    role: "Full Stack Developer Intern",
    company: "AnantNetra Technologies Private Limited",
    companyUrl: "https://anantnetra.com",
    location: "Remote",
    period: "June 2026 – October 2026",
    summary:
      "Contributed to production engineering for QUANTIQEN SDI, a multi-tenant security and data intelligence platform, with ownership across backend systems, access control, and developer tooling.",
    highlights: [
      "Engineered core QUANTIQEN SDI platform capabilities with a focus on secure, multi-tenant system behavior.",
      "Implemented PostgreSQL Row-Level Security (RLS) patterns to enforce tenant isolation at the data layer.",
      "Worked on EdDSA/JWT-based authentication and authorization flows for secure service access.",
      "Built and maintained developer SDKs including @quantiqen/sdk and quantiqen-sdk-python to support platform integration.",
    ],
    stack: [
      "TypeScript",
      "Nest.js",
      "PostgreSQL",
      "Prisma",
      "Next.js",
      "EdDSA/JWT",
      "RLS",
      "SDK Development",
    ],
  },
];
