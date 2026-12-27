import type { EducationItem } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    id: "bss-honours",
    degree: "B.S.S. (Honours) in Political Science",
    institution: "Pakerhat Govt. College",
    period: "2026 to Present",
    status: "active",
    statusLabel: "In progress",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "B.K High School",
    status: "completed",
    statusLabel: "Completed",
  },
];

export const training: EducationItem[] = [
  {
    id: "ph-next-level-ai-engineering",
    degree: "Next Level Software Development with AI Engineering",
    institution: "Programming Hero",
    period: "2026",
    status: "active",
    statusLabel: "In progress",
    topics: [
      "Vector databases",
      "Multi-tenant SaaS architecture",
      "LangChain",
      "RAG",
      "Multi-agent systems",
      "CI/CD",
    ],
  },
  {
    id: "ph-mern-stack",
    degree: "MERN Stack Development Course with Jhankar Mahbub",
    institution: "Programming Hero",
    period: "2024",
    status: "completed",
    statusLabel: "Completed",
    topics: ["JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
  },
];
