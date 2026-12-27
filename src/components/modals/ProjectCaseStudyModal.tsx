"use client";

import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Layers,
  Lightbulb,
  Network,
  XIcon,
} from "lucide-react";
import { ProjectRepoLinks } from "@/components/ProjectRepoLinks";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { primaryActionClass } from "@/lib/styles";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface CaseStudySectionProps {
  index: string;
  label: string;
  icon: LucideIcon;
  children: React.ReactNode;
}

function CaseStudySection({ index, label, icon: Icon, children }: CaseStudySectionProps) {
  return (
    <section className="scroll-mt-4">
      <div className="mb-3 flex items-center gap-2.5">
        <span
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-(--accent-primary)">
          {index} / {label}
        </p>
      </div>
      {children}
    </section>
  );
}

export function ProjectCaseStudyModal({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) {
  if (!project) return null;

  const liveLabel = project.liveLabel ?? "Live Demo";
  const hasActions = Boolean(
    project.liveUrl ||
      project.repositories?.frontend ||
      project.repositories?.backend ||
      project.repositories?.codeLinks?.length,
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[88vh] flex flex-col gap-0 overflow-hidden rounded-2xl border-(--border-hairline) bg-(--bg-surface) p-0 text-body text-(--text-primary) sm:max-w-2xl"
      >
        <div className="sticky top-0 z-10 border-b border-(--border-hairline) bg-(--bg-surface) px-5 py-4 sm:px-7 sm:py-5">
          <DialogHeader className="gap-2 pr-10 text-left">
            <p className="eyebrow-sm">{project.category}</p>
            <DialogTitle className="font-display text-xl font-bold tracking-[-0.02em] text-(--text-primary) sm:text-[1.375rem]">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-xl text-body-sm text-(--text-secondary)">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-3 right-3 size-9 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary) sm:top-4 sm:right-4"
              />
            }
          >
            <XIcon className="size-[18px]" />
            <span className="sr-only">Close case study</span>
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className="space-y-6 sm:space-y-7">
            <CaseStudySection index="01" label="Engineering problem" icon={AlertCircle}>
              <p className="text-body-sm text-(--text-secondary) sm:text-body">
                {project.caseStudy.problem}
              </p>
            </CaseStudySection>

            <CaseStudySection index="02" label="Solution" icon={Lightbulb}>
              <p className="text-body-sm text-(--text-secondary) sm:text-body">
                {project.caseStudy.solution}
              </p>
            </CaseStudySection>

            <CaseStudySection index="03" label="System architecture" icon={Network}>
              <ul className="space-y-2">
                {project.caseStudy.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-body-sm text-(--text-secondary) sm:text-body"
                  >
                    <span
                      className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="04" label="Key engineering decisions" icon={CheckCircle2}>
              <ul className="space-y-2">
                {project.caseStudy.decisions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-body-sm text-(--text-secondary) sm:text-body"
                  >
                    <span
                      className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="05" label="Technologies used" icon={Layers}>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <TechBadge key={tech.name} tech={tech} />
                ))}
              </div>
            </CaseStudySection>
          </div>
        </div>

        {hasActions ? (
          <div className="border-t border-(--border-hairline) bg-(--bg-surface) px-5 py-4 sm:px-7">
            <div className="flex flex-wrap items-center gap-2">
              {project.liveUrl ? (
                <Button
                  className={primaryActionClass}
                  render={
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${liveLabel.toLowerCase()} for ${project.title}`}
                    />
                  }
                >
                  {liveLabel}
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Button>
              ) : null}
              <ProjectRepoLinks project={project} className="gap-2" />
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
