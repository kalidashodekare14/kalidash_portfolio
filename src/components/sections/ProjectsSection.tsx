"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { ProjectRepoLinks } from "@/components/ProjectRepoLinks";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { projects } from "@/data/projects";
import { compactActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

const MAX_CARD_TAGS = 5;
const FULL_STACK_LIMIT = 6;

interface ProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem) => void;
  compact?: boolean;
}

function ProjectCard({ project, onOpen, compact = false }: ProjectCardProps) {
  const visibleStack =
    project.stack.length <= FULL_STACK_LIMIT
      ? project.stack
      : project.stack.slice(0, MAX_CARD_TAGS);
  const hiddenCount = project.stack.length - visibleStack.length;

  return (
    <article className="editorial-card flex h-full flex-col p-5">
      <p className="eyebrow-sm text-balance" title={project.category}>
        {project.category}
      </p>
      <h3
        className={cn(
          "mt-2 font-display font-bold leading-snug tracking-[-0.015em] text-(--text-primary)",
          compact ? "text-lg" : "text-lg sm:text-xl",
        )}
      >
        {project.title}
      </h3>
      <p className="mt-2.5 text-body-sm text-(--text-secondary)">
        {project.summary}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {visibleStack.map((tech) => (
          <TechBadge key={tech.name} tech={tech} />
        ))}
        {hiddenCount > 0 ? (
          <span className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-2.5 py-1 text-[13px] font-medium leading-none text-(--text-secondary)">
            +{hiddenCount}
          </span>
        ) : null}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        <Button
          variant="outline"
          className={cn(compactActionClass, "font-semibold")}
          onClick={() => onOpen(project)}
          aria-label={`Open case study for ${project.title}`}
        >
          View Case Study
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </Button>
        <ProjectRepoLinks project={project} buttonClassName="font-semibold" />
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
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="03"
          eyebrow="Selected work"
          title="Featured engineering projects"
          description="A few systems I've built, with notes on architecture, tradeoffs, and how each one holds up for real users."
        />

        <div className="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>

        {additional.length > 0 ? (
          <div className="mt-10 sm:mt-12">
            <div className="mb-5 max-w-2xl">
              <p className="eyebrow">More full-stack work</p>
              <h3 className="mt-2 font-display text-xl font-bold tracking-[-0.015em] text-(--text-primary) sm:text-[1.375rem]">
                Additional builds
              </h3>
            </div>
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2">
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
