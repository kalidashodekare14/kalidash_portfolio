import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-12 max-w-3xl sm:mb-14", className)}>
      <p className="font-mono text-sm font-medium tracking-[0.08em] text-(--accent-primary)">
        {index} / {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-[2rem] font-bold leading-[1.15] tracking-tight text-balance text-(--text-primary) sm:text-[2.5rem] lg:text-[2.75rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-5 text-lg leading-relaxed text-(--text-secondary)">
          {description}
        </p>
      ) : null}
    </div>
  );
}
