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
import { SiGithub } from "react-icons/si";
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
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
          aria-hidden="true"
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0">
          <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-(--accent-primary)">
            {index} / {label}
          </p>
          <div className="mt-1 h-px w-12 bg-(--accent-edge)" aria-hidden="true" />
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

  const hasActions = Boolean(project.liveUrl || project.githubUrl);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[88vh] flex flex-col gap-0 overflow-hidden border-(--border-hairline) bg-(--bg-surface) p-0 sm:max-w-3xl"
      >
        <div className="sticky top-0 z-10 border-b border-(--border-hairline) bg-(--bg-surface) px-6 py-5 sm:px-8 sm:py-6">
          <DialogHeader className="gap-2 pr-12 text-left">
            <p className="font-mono text-xs tracking-[0.08em] text-(--accent-primary)">
              {project.category.toUpperCase()}
            </p>
            <DialogTitle className="font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-2xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="absolute top-4 right-4 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary) sm:top-5 sm:right-6"
              />
            }
          >
            <XIcon className="size-4" />
            <span className="sr-only">Close case study</span>
          </DialogClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
          <div className="space-y-8">
            <CaseStudySection index="01" label="ENGINEERING PROBLEM" icon={AlertCircle}>
              <p className="text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                {project.caseStudy.problem}
              </p>
            </CaseStudySection>

            <CaseStudySection index="02" label="SOLUTION" icon={Lightbulb}>
              <p className="text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                {project.caseStudy.solution}
              </p>
            </CaseStudySection>

            <CaseStudySection index="03" label="SYSTEM ARCHITECTURE" icon={Network}>
              <ul className="space-y-3">
                {project.caseStudy.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="04" label="KEY ENGINEERING DECISIONS" icon={CheckCircle2}>
              <ul className="space-y-3">
                {project.caseStudy.decisions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base"
                  >
                    <span
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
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
          <div className="border-t border-(--border-hairline) bg-(--bg-surface) px-6 py-4 sm:px-8">
            <div className="flex flex-wrap gap-3">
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
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
