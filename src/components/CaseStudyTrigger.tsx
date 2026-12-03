"use client";

import { Button } from "@/components/ui/button";

interface CaseStudyTriggerProps {
  projectId: string;
  label: string;
  className?: string;
}

export function CaseStudyTrigger({ projectId, label, className }: CaseStudyTriggerProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent("open-case-study", { detail: projectId }));
      }}
      aria-label={`Open architecture case study for ${projectId}`}
    >
      {label}
    </Button>
  );
}
