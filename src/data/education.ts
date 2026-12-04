import type { EducationItem } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    id: "bss-honours",
    degree: "B.S.S. (Honours) in Political Science",
    institution: "Pakerhat Govt. College",
    status: "active",
    description:
      "Undergraduate studies building strong analytical thinking, communication, and structured problem-solving foundations.",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "B.K High School",
    status: "completed",
    description:
      "Completed higher secondary education with a focus on academic discipline and continuous learning.",
  },
];

export const training: EducationItem[] = [
  {
    id: "ph-next-level-ai-engineering",
    degree: "Next Level Software Development with AI Engineering",
    institution: "Programming Hero",
    status: "active",
    statusLabel: "Active • 2026",
    description:
      "Advancing through an intensive TypeScript-based bootcamp focused on multi-tenant SaaS architecture, PostgreSQL, Redis, system design, AI engineering (RAG, LangChain, Multi-Agent systems), and Docker/AWS deployment.",
  },
  {
    id: "ph-complete-web-development",
    degree: "Complete Web Development Course With Jhankar Mahbub",
    institution: "Programming Hero",
    status: "completed",
    statusLabel: "Completed • 2024",
    description:
      "Completed intensive frontend and MERN stack web development training covering modern JavaScript, React, Tailwind CSS, Node.js, Express, MongoDB, authentication, and responsive UI engineering.",
  },
];
