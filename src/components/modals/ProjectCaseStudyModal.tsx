"use client";

import { ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectCaseStudyModal({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) {
  if (!project) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85vh] overflow-y-auto border-(--border-hairline) bg-(--bg-surface) p-0 sm:max-w-3xl">
        <div className="p-6 sm:p-8">
          <DialogHeader className="gap-3 pr-10">
            <p className="font-mono text-xs tracking-[0.08em] text-(--accent-primary)">
              {project.category.toUpperCase()}
            </p>
            <DialogTitle className="font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              {project.summary}
            </DialogDescription>
          </DialogHeader>

          <div className="mt-8 space-y-8">
            <section>
              <h3 className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">
                ENGINEERING PROBLEM
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                {project.caseStudy.problem}
              </p>
            </section>

            <section>
              <h3 className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">
                SYSTEM ARCHITECTURE
              </h3>
              <ul className="mt-3 space-y-3">
                {project.caseStudy.architecture.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-(--accent-primary)" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">
                KEY ENGINEERING DECISIONS
              </h3>
              <ul className="mt-3 space-y-3">
                {project.caseStudy.decisions.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-(--accent-primary)" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">
                TECHNOLOGIES USED
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <Badge
                    key={tech}
                    variant="outline"
                    className="border-(--border-hairline) bg-(--bg-subtle) px-2.5 py-1 text-[11px] font-medium text-(--text-secondary)"
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </section>

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3 border-t border-(--border-hairline) pt-6">
                {project.liveUrl ? (
                  <Button
                    className="h-10 gap-2 bg-(--accent-primary) text-white hover:bg-(--accent-hover)"
                    render={
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open live demo for ${project.title}`}
                      />
                    }
                  >
                    Live Demo
                    <ExternalLink className="size-4" />
                  </Button>
                ) : null}
                {project.githubUrl ? (
                  <Button
                    variant="outline"
                    className="h-10 gap-2 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                    render={
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View source code for ${project.title}`}
                      />
                    }
                  >
                    <SiGithub className="size-4" />
                    View Source
                  </Button>
                ) : null}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
