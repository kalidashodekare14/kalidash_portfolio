"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  label?: string;
  className?: string;
  variant?: "default" | "outline" | "secondary" | "ghost";
  size?: "default" | "sm" | "lg" | "icon" | "icon-sm";
}

export function CopyEmailButton({
  email,
  label = "Copy Email",
  className,
  variant = "outline",
  size = "sm",
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy email");
    }
  };

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleCopy}
      data-copied={copied ? "true" : "false"}
      className={cn(
        className,
        copied &&
          "border-(--accent-primary) bg-(--accent-tint) text-(--accent-primary) hover:border-(--accent-primary) hover:bg-(--accent-tint) dark:border-(--accent-primary) dark:bg-(--accent-tint) dark:text-(--accent-primary) dark:hover:border-(--accent-primary) dark:hover:bg-(--accent-tint)",
      )}
      aria-label={copied ? "Email address copied" : `Copy email address ${email}`}
    >
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {label ? (
        <span aria-live="polite">{copied ? "Copied" : label}</span>
      ) : null}
    </Button>
  );
}
