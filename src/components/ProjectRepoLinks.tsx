import { SiGithub } from "react-icons/si";
import { Button } from "@/components/ui/button";
import { outlineActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectRepoLinksProps {
  project: ProjectItem;
  className?: string;
  buttonClassName?: string;
}

export function ProjectRepoLinks({
  project,
  className,
  buttonClassName,
}: ProjectRepoLinksProps) {
  const links: Array<{ label: string; href: string; ariaLabel: string }> = [];

  if (project.repositories?.frontend) {
    links.push({
      label: "Frontend",
      href: project.repositories.frontend,
      ariaLabel: `View frontend source code for ${project.title}`,
    });
  }

  if (project.repositories?.backend) {
    links.push({
      label: "Backend",
      href: project.repositories.backend,
      ariaLabel: `View backend source code for ${project.title}`,
    });
  }

  for (const link of project.repositories?.codeLinks ?? []) {
    links.push({
      label: link.label,
      href: link.href,
      ariaLabel: `View ${link.label.toLowerCase()} for ${project.title}`,
    });
  }

  if (links.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {links.map((link) => (
        <Button
          key={link.href}
          nativeButton={false}
          variant="outline"
          size="sm"
          className={cn(
            outlineActionClass,
            "gap-2 px-4 text-sm font-medium sm:text-base",
            buttonClassName,
          )}
          render={
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.ariaLabel}
            />
          }
        >
          <SiGithub className="size-4" aria-hidden="true" />
          {link.label}
        </Button>
      ))}
    </div>
  );
}
