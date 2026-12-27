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
        "inline-flex items-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3.5 py-1.5 text-sm font-medium leading-none text-(--text-primary) transition-[translate,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-(--border-hover) hover:bg-(--bg-subtle) active:translate-y-0 motion-reduce:transition-colors motion-reduce:hover:translate-y-0",
        className,
      )}
    >
      <Icon className="size-4 shrink-0 text-(--accent-primary)" aria-hidden="true" />
      <span>{tech.name}</span>
    </span>
  );
}
