"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectCaseStudyModal } from "@/components/modals/ProjectCaseStudyModal";
import { projects } from "@/data/projects";
import type { ProjectItem } from "@/types/portfolio";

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
      const customEvent = event as CustomEvent<string>;
      const project = projects.find((item) => item.id === customEvent.detail);
      if (project) {
        openProject(project);
      }
    };

    window.addEventListener("open-case-study", handler);
    return () => window.removeEventListener("open-case-study", handler);
  }, []);

  return (
    <section
      id="projects"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            03 / SELECTED SYSTEMS
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Featured engineering projects
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Production-minded systems and full-stack builds with clear architecture, practical
            tradeoffs, and measurable product value.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {featured.map((project) => (
            <article key={project.id} className="editorial-card flex h-full flex-col p-6">
              <p className="font-mono text-xs tracking-[0.08em] text-[var(--accent-primary)]">
                {project.category.toUpperCase()}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.summary}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
              <div className="mt-6 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-9 gap-2 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
                  onClick={() => openProject(project)}
                  aria-label={`Open case study for ${project.title}`}
                >
                  View Case Study
                  <ArrowUpRight className="size-4" />
                </Button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <div className="mb-6 flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
              Additional Full-Stack Builds
            </h3>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {additional.map((project) => (
              <article key={project.id} className="editorial-card flex h-full flex-col p-5">
                <p className="font-mono text-[11px] tracking-[0.08em] text-[var(--accent-primary)]">
                  {project.category.toUpperCase()}
                </p>
                <h4 className="mt-2 font-display text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                  {project.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {project.summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.slice(0, 4).map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                <div className="mt-5 pt-1">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent-primary)] underline-offset-4 hover:text-[var(--accent-hover)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label={`Open case study for ${project.title}`}
                  >
                    View Case Study
                    <ArrowUpRight className="size-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        open={open}
        onOpenChange={setOpen}
      />
    </section>
  );
}
