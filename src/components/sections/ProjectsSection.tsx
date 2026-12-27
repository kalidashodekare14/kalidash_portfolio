"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectRepoLinks } from "@/components/ProjectRepoLinks";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { projects } from "@/data/projects";
import { outlineActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
  compact?: boolean;
}

function ProjectCard({ project, onOpen, compact = false }: ProjectCardProps) {
  return (
    <article className="editorial-card flex h-full flex-col p-6 sm:p-7">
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

      <div className="mt-5 flex flex-wrap gap-2">
        {project.stack.map((tech) => (
          <TechBadge key={tech.name} tech={tech} />
        ))}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-7">
        <Button
          variant="outline"
          className={cn(
            outlineActionClass,
            "gap-2 px-4 text-sm font-semibold sm:text-base",
          )}
          onClick={() => onOpen(project)}
          aria-label={`Open case study for ${project.title}`}
        >
          View Case Study
          <ArrowUpRight className="size-4" aria-hidden="true" />
        </Button>
        <ProjectRepoLinks project={project} />
      </div>
    </article>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [open, setOpen] = useState(false);

  const featured = projects.filter((project) => project.featured);
  const additional = projects.filter((project) => !project.featured);

  const openProject = (project: ProjectItem) => {
    setSelectedProject(project);
    setOpen(true);
  };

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
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Featured engineering projects"
          description="Production systems and full-stack builds with clear architecture, deliberate tradeoffs, and a focus on real users."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>

        {additional.length > 0 ? (
          <div className="mt-16 sm:mt-20">
            <div className="mb-7 max-w-3xl">
              <p className="font-mono text-sm font-medium tracking-[0.08em] text-(--accent-primary)">
                More full-stack work
              </p>
              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
                Additional builds
              </h3>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {additional.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={openProject}
                  compact
                />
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
