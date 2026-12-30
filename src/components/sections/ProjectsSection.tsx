"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCardActions } from "@/components/ProjectCardActions";
import { ProjectMedia } from "@/components/ProjectMedia";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { projects } from "@/data/projects";
import { getProjectHref } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
}

function ProjectCard({ project, compact = false }: ProjectCardProps) {
  return (
    <article
      data-reveal-item
      suppressHydrationWarning
      className="editorial-card group flex flex-col h-full overflow-hidden"
    >
      <ProjectMedia
        image={project.image}
        title={project.title}
        className="rounded-t-xl border-b border-(--border-hairline) dark:border-white/10"
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="font-mono text-sm font-medium tracking-[0.04em] text-(--accent-primary)">
          {project.category}
        </p>
        <h3
          className={cn(
            "mt-3 font-display font-bold tracking-tight text-(--text-primary)",
            compact ? "text-xl sm:text-[1.375rem]" : "text-2xl",
          )}
        >
          {project.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-(--text-secondary)">
          {project.summary}
        </p>

        <div className="mt-5 mb-5 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <TechBadge key={tech.name} tech={tech} />
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-(--border-hairline) pt-4 dark:border-white/10">
          <Link
            href={getProjectHref(project.id)}
            aria-label={`View more details for ${project.title}`}
            className="group/link inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-(--accent-primary) underline-offset-4 transition-colors hover:text-(--accent-hover) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface)"
          >
            View More / Details
            <ArrowRight
              className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>

          <ProjectCardActions project={project} />
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [open, setOpen] = useState(false);

  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);

  useEffect(() => {
    const handler = (event: Event) => {
      const projectId = (event as CustomEvent<string>).detail;
      const project = projects.find((item) => item.id === projectId);
      if (project) {
        setSelectedProject(project);
        setOpen(true);
      }
    };

    window.addEventListener("open-case-study", handler);
    return () => window.removeEventListener("open-case-study", handler);
  }, []);

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Featured engineering projects"
        />

        <div
          data-reveal-group
          className="grid grid-cols-1 gap-6 md:grid-cols-3"
        >
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {additional.length > 0 ? (
          <div className="mt-12 sm:mt-16">
            <div className="mb-5 max-w-3xl">
              <h3
                data-reveal
                suppressHydrationWarning
                className="font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl"
              >
                Additional builds
              </h3>
            </div>
            <div
              data-reveal-group
              className="grid grid-cols-1 gap-6 md:grid-cols-3"
            >
              {additional.map((project) => (
                <ProjectCard key={project.id} project={project} compact />
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  );
}
