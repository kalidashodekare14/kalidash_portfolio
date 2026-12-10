import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectRepoLinksProps {
  project: ProjectItem;
  size?: "sm" | "default";
  className?: string;
  buttonClassName?: string;
}

const repoButtonClassName =
  "border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)";

export function ProjectRepoLinks({
  project,
  size = "sm",
  className,
  buttonClassName,
}: ProjectRepoLinksProps) {
  const frontendUrl = project.repositories?.frontend;
  const backendUrl = project.repositories?.backend;

  if (!frontendUrl && !backendUrl) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      {frontendUrl ? (
        <Button
          variant="outline"
          size={size}
          className={cn(repoButtonClassName, buttonClassName)}
          render={
            <a
              href={frontendUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View frontend source code for ${project.title}`}
            />
          }
        >
          <SiGithub className="size-4" aria-hidden="true" />
          Frontend
        </Button>
      ) : null}
      {backendUrl ? (
        <Button
          variant="outline"
          size={size}
          className={cn(repoButtonClassName, buttonClassName)}
          render={
            <a
              href={backendUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View backend source code for ${project.title}`}
            />
          }
        >
          <SiGithub className="size-4" aria-hidden="true" />
          Backend
        </Button>
      ) : null}
    </div>
  );
}
