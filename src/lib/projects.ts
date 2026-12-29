import { projects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";

export function getProjectSlug(projectId: string): string {
  return projectId.toLowerCase();
}

export function getProjectHref(projectId: string): string {
  return `/projects/${getProjectSlug(projectId)}`;
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => getProjectSlug(project.id));
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  const normalizedSlug = slug.toLowerCase();

  return projects.find(
    (project) => getProjectSlug(project.id) === normalizedSlug,
  );
}
