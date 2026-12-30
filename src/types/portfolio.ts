import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface HeroSpotlightAction {
  label: string;
  caseStudyId?: string;
  sectionId?: string;
}

export interface HeroSpotlightTab {
  id: string;
  label: string;
  title: string;
  subtitle?: string;
  description?: string;
  tags: TechItem[];
  action?: HeroSpotlightAction;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  employmentType: string;
  location: string;
  period: string;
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

export interface ProjectCodeLink {
  label: string;
  href: string;
}

export interface ProjectRepositories {
  frontend?: string;
  backend?: string;
  codeLinks?: ProjectCodeLink[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  featured: boolean;
  summary: string;
  impact: string;
  image?: ProjectMediaAsset;
  gallery?: string[];
  challenges?: ProjectDetailPoint[];
  futurePlans?: ProjectDetailPoint[];
  stack: TechItem[];
  caseStudy: ProjectCaseStudy;
  liveUrl?: string;
  liveLabel?: string;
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
  topics?: string[];
}

export interface ProjectDetailPoint {
  title: string;
  description: string;
}

export interface ProjectMediaAsset {
  src: string;
  alt: string;
}
