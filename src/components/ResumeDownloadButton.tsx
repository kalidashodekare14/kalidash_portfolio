"use client";

import { Download } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ResumeDownloadButtonProps {
  href: string;
  label?: string;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg";
}

export function ResumeDownloadButton({
  href,
  label = "Download Resume",
  className,
  variant = "outline",
  size = "default",
}: ResumeDownloadButtonProps) {
  const handleClick = async () => {
    const isExternal = /^https?:\/\//i.test(href);

    if (isExternal) {
      window.open(href, "_blank", "noopener,noreferrer");
      return;
    }

    try {
      const response = await fetch(href, { method: "HEAD" });
      if (response.ok) {
        window.open(href, "_blank", "noopener,noreferrer");
        return;
      }
    } catch {
      // Fall through to toast.
    }
    toast.info("Resume PDF is being updated. Please check back soon.");
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleClick}
      className={cn("gap-1.5", className)}
      aria-label="Download resume PDF"
    >
      <Download className="size-4" />
      {label}
    </Button>
  );
}
