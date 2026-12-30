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
    <div
      data-reveal
      suppressHydrationWarning
      className={cn("mb-8 max-w-2xl sm:mb-10", className)}
    >
      <p className="eyebrow">
        {index} / {eyebrow}
      </p>
      <h2 className="mt-3 font-display text-[1.625rem] font-bold leading-[1.15] tracking-[-0.02em] text-balance text-(--text-primary) sm:text-[1.875rem] lg:text-[2rem]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-xl text-body text-(--text-secondary)">
          {description}
        </p>
      ) : null}
    </div>
  );
}
