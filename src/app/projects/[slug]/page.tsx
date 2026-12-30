import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Lightbulb,
  Network,
  Rocket,
  Wrench,
} from "lucide-react";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { ProjectRepoLinks } from "@/components/ProjectRepoLinks";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects";
import { primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { ProjectDetailPoint } from "@/types/portfolio";

export const instant = false;

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

interface DetailSectionProps {
  index: string;
  label: string;
  icon: LucideIcon;
  children: ReactNode;
}

function DetailSection({
  index,
  label,
  icon: Icon,
  children,
}: DetailSectionProps) {
  return (
    <section data-reveal suppressHydrationWarning className="scroll-mt-24">
      <div className="mb-4 flex items-center gap-3">
        <span
          className="flex size-9 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary) sm:size-10"
          aria-hidden="true"
        >
          <Icon className="size-[18px] sm:size-5" />
        </span>
        <h2 className="font-mono text-[12.5px] font-semibold uppercase tracking-[0.12em] text-(--accent-primary) sm:text-[13px]">
          {index} / {label}
        </h2>
      </div>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-3.5 text-[15.5px] leading-[1.7] text-(--text-primary)"
        >
          <span
            className="mt-[0.65rem] size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
            aria-hidden="true"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function DetailPointGrid({ points }: { points: ProjectDetailPoint[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {points.map((point) => (
        <div
          key={point.title}
          className="rounded-2xl border border-(--border-hairline) bg-(--bg-surface) p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
        >
          <h3 className="font-display text-base font-bold leading-snug tracking-[-0.01em] text-(--text-primary)">
            {point.title}
          </h3>
          <p className="mt-2 text-body-sm text-(--text-secondary)">
            {point.description}
          </p>
        </div>
      ))}
    </div>
  );
}

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found | Kalidash Odekare" };
  }

  return {
    title: `${project.title} | Kalidash Odekare`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const challenges = project.challenges ?? [];
  const futurePlans = project.futurePlans ?? [];
  const liveLabel = project.liveLabel ?? "Live Demo";
  const hasLinks = Boolean(
    project.liveUrl ||
      project.repositories?.frontend ||
      project.repositories?.backend ||
      project.repositories?.codeLinks?.length,
  );

  return (
    <section className="border-b border-(--border-hairline) bg-(--bg-canvas) py-10 sm:py-14 lg:py-16">
      <article className="page-container">
        <div data-reveal suppressHydrationWarning className="-ml-2 mb-6 sm:mb-8">
          <Link
            href="/#projects"
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            Back to projects
          </Link>
        </div>

        <header
          data-reveal
          suppressHydrationWarning
          className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10"
        >
          <div className="lg:col-span-7">
            <p className="eyebrow">{project.category}</p>
            <h1 className="mt-3 font-display text-[2rem] font-bold leading-[1.12] tracking-[-0.025em] text-balance text-(--text-primary) sm:text-[2.5rem] lg:text-[2.75rem]">
              {project.title}
            </h1>
            <p className="mt-4 max-w-2xl text-body-lg text-(--text-secondary) sm:text-[1.0625rem]">
              {project.summary}
            </p>
            {project.impact ? (
              <div className="mt-5 rounded-2xl border border-(--accent-edge) bg-(--accent-tint) p-4 sm:p-5">
                <p className="eyebrow-sm">Impact</p>
                <p className="mt-1.5 text-body-sm font-medium text-(--text-primary)">
                  {project.impact}
                </p>
              </div>
            ) : null}
          </div>

          <div className="lg:col-span-5">
            <ProjectCarousel
              key={project.id}
              images={project.gallery}
              image={project.image}
              title={project.title}
              priority
              className="rounded-2xl border border-(--border-hairline) shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            />
          </div>
        </header>

        <div className="mt-8 grid gap-8 border-t border-(--border-hairline) pt-8 sm:mt-10 sm:pt-10 lg:grid-cols-12 xl:gap-12">
          <aside
            data-reveal="right"
            suppressHydrationWarning
            className="lg:col-span-4 lg:col-start-9 lg:row-start-1"
            aria-label="Project links and technologies"
          >
            <div className="space-y-5 lg:sticky lg:top-24">
              <div className="editorial-card p-5 sm:p-6">
                <p className="eyebrow-sm">Project links</p>
                <div className="mt-4 flex flex-col gap-2.5">
                  {project.liveUrl ? (
                    <Button
                      nativeButton={false}
                      className={cn(primaryActionClass, "w-full")}
                      render={
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${liveLabel.toLowerCase()} for ${project.title}`}
                        />
                      }
                    >
                      {liveLabel}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                  <ProjectRepoLinks
                    project={project}
                    className="flex-col items-stretch gap-2.5"
                    buttonClassName="w-full justify-center"
                  />
                </div>
                {!hasLinks ? (
                  <p className="mt-3 text-body-sm text-(--text-secondary)">
                    Links for this project will be added soon.
                  </p>
                ) : null}
              </div>

              <div className="editorial-card p-5 sm:p-6">
                <p className="eyebrow-sm">Technologies used</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <TechBadge
                      key={tech.name}
                      tech={tech}
                      className="text-[13.5px]"
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="min-w-0 space-y-9 lg:col-span-8 lg:col-start-1 lg:row-start-1">
            <DetailSection
              index="01"
              label="Engineering problem"
              icon={AlertCircle}
            >
              <p className="text-[16px] leading-[1.7] text-(--text-primary)">
                {project.caseStudy.problem}
              </p>
            </DetailSection>

            <DetailSection index="02" label="Solution" icon={Lightbulb}>
              <p className="text-[16px] leading-[1.7] text-(--text-primary)">
                {project.caseStudy.solution}
              </p>
            </DetailSection>

            <DetailSection
              index="03"
              label="System architecture"
              icon={Network}
            >
              <BulletList items={project.caseStudy.architecture} />
            </DetailSection>

            <DetailSection
              index="04"
              label="Key engineering decisions"
              icon={CheckCircle2}
            >
              <BulletList items={project.caseStudy.decisions} />
            </DetailSection>

            {challenges.length > 0 ? (
              <DetailSection index="05" label="Challenges faced" icon={Wrench}>
                <DetailPointGrid points={challenges} />
              </DetailSection>
            ) : null}

            {futurePlans.length > 0 ? (
              <DetailSection
                index="06"
                label="Potential improvements and future plans"
                icon={Rocket}
              >
                <DetailPointGrid points={futurePlans} />
              </DetailSection>
            ) : null}
          </div>
        </div>

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-(--border-hairline) pt-6 sm:mt-12">
          <p className="text-meta text-(--text-secondary)">
            {project.category}
          </p>
          <Link
            href="/#projects"
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-semibold text-(--accent-primary) transition-colors hover:bg-(--bg-subtle) hover:text-(--accent-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All projects
          </Link>
        </footer>
      </article>
    </section>
  );
}
