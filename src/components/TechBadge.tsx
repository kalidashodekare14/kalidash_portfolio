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
        "inline-flex items-center gap-1.5 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-2 py-1 text-[13px] font-medium leading-none text-(--text-primary) sm:px-2.5",
        className,
      )}
    >
      <Icon className="size-3.5 shrink-0 text-(--accent-primary)" aria-hidden="true" />
      <span>{tech.name}</span>
    </span>
  );
}
