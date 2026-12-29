import { ExternalLink, Monitor, Server } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/types/portfolio";

interface ProjectCardActionsProps {
  project: ProjectItem;
}

const iconButtonClass =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface)";

const activeIconButtonClass =
  "hover:border-(--border-hover) hover:bg-(--bg-subtle) hover:text-(--accent-primary)";

const disabledIconButtonClass =
  "cursor-not-allowed border-dashed text-(--text-secondary) opacity-45";

interface ProjectIconActionProps {
  href?: string;
  label: string;
  title: string;
  disabledLabel: string;
  children: React.ReactNode;
}

function ProjectIconAction({
  href,
  label,
  title,
  disabledLabel,
  children,
}: ProjectIconActionProps) {
  if (!href) {
    return (
      <button
        type="button"
        disabled
        aria-label={disabledLabel}
        title={disabledLabel}
        className={cn(iconButtonClass, disabledIconButtonClass)}
      >
        {children}
      </button>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={title}
      className={cn(iconButtonClass, activeIconButtonClass)}
    >
      {children}
    </a>
  );
}

export function ProjectCardActions({ project }: ProjectCardActionsProps) {
  const frontendUrl = project.repositories?.frontend;
  const backendUrl = project.repositories?.backend;
  const liveLabel = project.liveLabel ?? "Live Demo";

  return (
    <div className="ml-auto flex items-center gap-1.5">
      <ProjectIconAction
        href={project.liveUrl}
        label={`Open ${liveLabel} for ${project.title}`}
        title={`${liveLabel}: ${project.title}`}
        disabledLabel={`Live link not available for ${project.title}`}
      >
        <ExternalLink className="size-[17px]" aria-hidden="true" />
      </ProjectIconAction>

      <ProjectIconAction
        href={frontendUrl}
        label={`View frontend GitHub repository for ${project.title}`}
        title={`Frontend GitHub: ${project.title}`}
        disabledLabel={`Frontend repository not available for ${project.title}`}
      >
        <span className="relative inline-flex" aria-hidden="true">
          <SiGithub className="size-[18px]" />
          <Monitor className="absolute -right-1.5 -bottom-1.5 size-3 rounded-[3px] bg-(--bg-surface) text-(--accent-primary)" />
        </span>
      </ProjectIconAction>

      <ProjectIconAction
        href={backendUrl}
        label={`View backend GitHub repository for ${project.title}`}
        title={`Backend GitHub: ${project.title}`}
        disabledLabel={`Backend repository not available for ${project.title}`}
      >
        <span className="relative inline-flex" aria-hidden="true">
          <SiGithub className="size-[18px]" />
          <Server className="absolute -right-1.5 -bottom-1.5 size-3 rounded-[3px] bg-(--bg-surface) text-(--accent-primary)" />
        </span>
      </ProjectIconAction>
    </div>
  );
}
