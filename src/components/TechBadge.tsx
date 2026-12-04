import type { TechItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

interface TechBadgeProps {
  tech: TechItem;
  className?: string;
}

export function TechBadge({ tech, className }: TechBadgeProps) {
  const Icon = tech.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-lg border border-(--border-hairline) bg-(--bg-surface) px-3 py-1.5 text-xs font-medium text-(--text-primary)",
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0 text-(--accent-primary)" aria-hidden="true" />
      <span>{tech.name}</span>
    </span>
  );
}
