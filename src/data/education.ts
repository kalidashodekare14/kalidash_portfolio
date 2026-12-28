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
    institution: "Goreya College",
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
      "Multi-tenant Architecture",
      "Database Design Techniques",
      "SaaS Product Development",
      "Clean Code & Best Practices",
      "System Design & Scalability",
      "Testing",
      "LLM & Prompt Engineering",
      "RAG & Embeddings",
      "LangChain",
      "Multi-Agent Systems",
      "Tool Calling & AI Guardrails",
      "NGINX",
      "AWS",
      "Multi-Container Applications",
      "VPS",
    ],
  },
  {
    id: "ph-mern-stack",
    degree: "Complete Web Development Course With Jhankar Mahbub",
    institution: "Programming Hero",
    period: "2024",
    status: "completed",
    statusLabel: "Completed",
    topics: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "JavaScript",
      "MongoDB",
    ],
  },
];
