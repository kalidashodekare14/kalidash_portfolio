"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CaseStudyTriggerProps {
  projectId: string;
  projectName?: string;
  label?: string;
  children?: ReactNode;
  variant?: "default" | "outline";
  className?: string;
}

export function CaseStudyTrigger({
  projectId,
  projectName,
  label,
  children,
  variant = "outline",
  className,
}: CaseStudyTriggerProps) {
  return (
    <Button
      variant={variant}
      size="sm"
      className={cn("gap-2", className)}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("open-case-study", { detail: projectId }));
      }}
      aria-label={`Open case study for ${projectName ?? projectId}`}
    >
      {children ?? label ?? "View case study"}
    </Button>
  );
}
