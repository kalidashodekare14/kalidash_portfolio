import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface HeroHighlightCard {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: TechItem[];
  primaryAction?: {
    label: string;
    href: string;
    external?: boolean;
  };
  secondaryAction?: {
    label: string;
    href?: string;
    action?: "architecture";
  };
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  employmentType: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
  stack: TechItem[];
  featured?: boolean;
}

export interface ProjectCaseStudy {
  problem: string;
  solution: string;
  architecture: string[];
  decisions: string[];
}

export interface ProjectRepositories {
  frontend?: string;
  backend?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  summary: string;
  impact?: string;
  stack: TechItem[];
  caseStudy: ProjectCaseStudy;
  liveUrl?: string;
  repositories?: ProjectRepositories;
}

export interface TechItem {
  name: string;
  icon: IconComponent;
}

export interface TechCategory {
  id: string;
  title: string;
  icon: IconComponent;
  items: TechItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period?: string;
  status: "active" | "completed";
  statusLabel?: string;
  description: string;
}
