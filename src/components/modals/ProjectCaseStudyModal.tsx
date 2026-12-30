"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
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
import { gsap, prefersReducedMotion } from "@/lib/gsap";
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
          className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary) sm:size-10"
          aria-hidden="true"
        >
          <Icon className="size-[18px] sm:size-5" />
        </span>
        <p className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.12em] text-(--accent-primary) sm:text-[13px]">
          {index} / {label}
        </p>
      </div>
      {children}
    </section>
  );
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ProjectCaseStudyModal({
  project,
  open,
  onOpenChange,
}: ProjectCaseStudyModalProps) {
  // Base UI mounts the dialog portal on a later frame, so track the actual
  // popup/overlay nodes in state to run the open animation once they exist.
  const [popup, setPopup] = useState<HTMLDivElement | null>(null);
  const [overlay, setOverlay] = useState<HTMLDivElement | null>(null);
  const exitContextRef = useRef<ReturnType<typeof gsap.context> | null>(null);
  const isClosingRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (!open || !project || !popup || !overlay) return;

    isClosingRef.current = false;
    exitContextRef.current?.revert();
    exitContextRef.current = null;

    const ctx = gsap.context(() => {
      gsap.killTweensOf([popup, overlay]);

      if (prefersReducedMotion()) {
        gsap.set([popup, overlay], { clearProps: "opacity,transform" });
        return;
      }

      gsap.fromTo(
        overlay,
        { opacity: 0, force3D: true },
        {
          opacity: 1,
          duration: 0.28,
          ease: "power2.out",
          force3D: true,
          overwrite: "auto",
        },
      );
      gsap.fromTo(
        popup,
        { opacity: 0, scale: 0.965, y: 10, force3D: true },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.36,
          ease: "power3.out",
          force3D: true,
          overwrite: "auto",
        },
      );
    }, popup);

    return () => ctx.revert();
  }, [open, project, popup, overlay]);

  useEffect(() => {
    return () => {
      exitContextRef.current?.revert();
      exitContextRef.current = null;
    };
  }, []);

  if (!project) return null;

  const handleOpenChange = (
    nextOpen: boolean,
    eventDetails: { cancel: () => void },
  ) => {
    if (nextOpen) {
      onOpenChange(true);
      return;
    }

    if (isClosingRef.current) {
      eventDetails.cancel();
      return;
    }

    if (!popup || !overlay || prefersReducedMotion()) {
      onOpenChange(false);
      return;
    }

    eventDetails.cancel();
    isClosingRef.current = true;
    exitContextRef.current?.revert();

    exitContextRef.current = gsap.context(() => {
      gsap.killTweensOf([popup, overlay]);
      gsap.to(overlay, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.in",
        force3D: true,
        overwrite: "auto",
      });
      gsap.to(popup, {
        opacity: 0,
        scale: 0.97,
        y: 6,
        duration: 0.22,
        ease: "power2.in",
        force3D: true,
        overwrite: "auto",
        onComplete: () => {
          isClosingRef.current = false;
          onOpenChange(false);
        },
      });
    }, popup);
  };

  const liveLabel = project.liveLabel ?? "Live Demo";
  const hasActions = Boolean(
    project.liveUrl ||
      project.repositories?.frontend ||
      project.repositories?.backend ||
      project.repositories?.codeLinks?.length,
  );

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        popupRef={setPopup}
        overlayRef={setOverlay}
        showCloseButton={false}
        className="inset-0 m-auto flex h-fit max-h-[90dvh] w-full max-w-[calc(100%-2rem)] translate-x-0 translate-y-0 flex-col gap-0 overflow-hidden rounded-2xl border-(--border-hairline) bg-(--bg-surface) p-0 text-body text-(--text-primary) sm:max-w-[min(56rem,calc(100%-2rem))]"
      >
        <div className="sticky top-0 z-10 shrink-0 border-b border-(--border-hairline) bg-(--bg-surface) px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6">
          <DialogHeader className="gap-2.5 pr-12 text-left md:pr-14">
            <p className="font-mono text-[12.5px] font-semibold uppercase leading-[1.4] tracking-[0.14em] text-(--accent-primary)">
              {project.category}
            </p>
            <DialogTitle className="font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.02em] text-(--text-primary) sm:text-[1.75rem] md:text-[1.875rem]">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-3xl text-[15px] leading-[1.65] text-(--text-primary) sm:text-[16px] sm:leading-[1.7]">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
          <DialogClose
            render={
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 size-10 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary) md:top-5 md:right-5"
              />
            }
          >
            <XIcon className="size-5" />
            <span className="sr-only">Close case study</span>
          </DialogClose>
        </div>

        <div
          className="case-study-scroll flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6 sm:py-6 md:px-8 md:py-8"
          data-lenis-prevent
        >
          <div className="space-y-6 md:space-y-7">
            <CaseStudySection index="01" label="Engineering problem" icon={AlertCircle}>
              <p className="text-[16px] leading-[1.7] text-(--text-primary)">
                {project.caseStudy.problem}
              </p>
            </CaseStudySection>

            <CaseStudySection index="02" label="Solution" icon={Lightbulb}>
              <p className="text-[16px] leading-[1.7] text-(--text-primary)">
                {project.caseStudy.solution}
              </p>
            </CaseStudySection>

            <CaseStudySection index="03" label="System architecture" icon={Network}>
              <ul className="space-y-3.5">
                {project.caseStudy.architecture.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 text-[16px] leading-[1.7] text-(--text-primary)"
                  >
                    <span
                      className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="04" label="Key engineering decisions" icon={CheckCircle2}>
              <ul className="space-y-3.5">
                {project.caseStudy.decisions.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3.5 text-[16px] leading-[1.7] text-(--text-primary)"
                  >
                    <span
                      className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CaseStudySection>

            <CaseStudySection index="05" label="Technologies used" icon={Layers}>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <TechBadge key={tech.name} tech={tech} className="text-[13.5px]" />
                ))}
              </div>
            </CaseStudySection>
          </div>
        </div>

        {hasActions ? (
          <div className="shrink-0 border-t border-(--border-hairline) bg-(--bg-surface) px-4 py-4 sm:px-6 md:px-8 md:py-5">
            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl ? (
                <Button
                  nativeButton={false}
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
              <ProjectRepoLinks project={project} className="gap-2.5" />
            </div>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
