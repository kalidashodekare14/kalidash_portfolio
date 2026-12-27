import type { EducationItem } from "@/types/portfolio";

export const education: EducationItem[] = [
  {
    id: "bss-honours",
    degree: "B.S.S. (Honours) in Political Science",
    institution: "Pakerhat Govt. College · National University",
    period: "2026 to Present",
    status: "active",
    statusLabel: "In progress",
    description:
      "Undergraduate studies that sharpen analytical reading, structured argument, and communication while I keep building software professionally.",
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "B.K High School",
    status: "completed",
    statusLabel: "Completed",
    description:
      "Completed higher secondary education and built the study habits I still rely on today.",
  },
];

export const training: EducationItem[] = [
  {
    id: "ph-next-level-ai-engineering",
    degree: "Next Level Software Development with AI Engineering",
    institution: "Programming Hero",
    period: "Level 2 · 2026",
    status: "active",
    statusLabel: "In progress",
    description:
      "A project-driven program covering production backend architecture and applied AI engineering for real products.",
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
    description:
      "Hands-on frontend and MERN stack training covering modern JavaScript, React, Tailwind CSS, Node.js, Express, MongoDB, authentication, and responsive UI.",
    topics: ["JavaScript", "React", "Node.js", "Express.js", "MongoDB"],
  },
];
