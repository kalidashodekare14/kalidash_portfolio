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
      <div className="mb-4 flex items-center gap-3">
        <span
          className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
          aria-hidden="true"
        >
          <Icon className="size-5" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-sm font-semibold tracking-[0.08em] text-(--accent-primary)">
            {index} / {label}
          </p>
          <div className="mt-1.5 h-px w-12 bg-(--accent-edge)" aria-hidden="true" />
        </div>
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
        className="max-h-[90vh] flex flex-col gap-0 overflow-hidden rounded-2xl border-(--border-hairline) bg-(--bg-surface) p-0 text-base text-(--text-primary) sm:max-w-3xl"
      >
        <div className="sticky top-0 z-10 border-b border-(--border-hairline) bg-(--bg-surface) px-6 py-5 sm:px-8 sm:py-7">
          <DialogHeader className="gap-2.5 pr-12 text-left">
            <p className="font-mono text-sm font-medium tracking-[0.06em] text-(--accent-primary)">
              {project.category}
            </p>
            <DialogTitle className="font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-2xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 size-10 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary) sm:top-6 sm:right-6"
              />
            }
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close case study</span>
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-8 sm:py-8">
          <div className="space-y-9">
            <CaseStudySection index="01" label="ENGINEERING PROBLEM" icon={AlertCircle}>
              <p className="text-base leading-relaxed text-(--text-secondary) sm:text-lg">
                {project.caseStudy.problem}
              </p>
            </CaseStudySection>

            <CaseStudySection index="02" label="SOLUTION" icon={Lightbulb}>
              <p className="text-base leading-relaxed text-(--text-secondary) sm:text-lg">
                {project.caseStudy.solution}
              </p>
            </CaseStudySection>

            <CaseStudySection index="03" label="SYSTEM ARCHITECTURE" icon={Network}>
              <ul className="space-y-3.5">
                {project.caseStudy.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 text-base leading-relaxed text-(--text-secondary) sm:text-[1.0625rem]"
                  >
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="04" label="KEY ENGINEERING DECISIONS" icon={CheckCircle2}>
              <ul className="space-y-3.5">
                {project.caseStudy.decisions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 text-base leading-relaxed text-(--text-secondary) sm:text-[1.0625rem]"
                  >
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="05" label="TECHNOLOGIES USED" icon={Layers}>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <TechBadge key={tech.name} tech={tech} />
                ))}
              </div>
            </CaseStudySection>
          </div>
        </div>

        {hasActions ? (
          <div className="border-t border-(--border-hairline) bg-(--bg-surface) px-6 py-5 sm:px-8">
            <div className="flex flex-wrap items-center gap-3">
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
              <ProjectRepoLinks project={project} className="gap-3" />
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
