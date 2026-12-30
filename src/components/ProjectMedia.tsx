import { cn } from "@/lib/utils";
import type { ProjectMediaAsset } from "@/types/portfolio";

interface ProjectMediaProps {
  image?: ProjectMediaAsset;
  title: string;
  className?: string;
  priority?: boolean;
}

export function ProjectMedia({
  image,
  title,
  className,
  priority = false,
}: ProjectMediaProps) {
  const src = image?.src ?? "/images/projects/placeholder.svg";
  const alt = image?.alt ?? `${title} project preview`;

  return (
    <div
      className={cn(
        "relative aspect-video w-full overflow-hidden bg-(--bg-subtle)",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- Project media slot renders the project image from src/data/projects.ts without the image optimizer. */}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
  );
}
