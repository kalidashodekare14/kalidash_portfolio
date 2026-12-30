import { BookOpen, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { education, training } from "@/data/education";
import { cn } from "@/lib/utils";
import type { EducationItem } from "@/types/portfolio";

const statusConfig = {
  active: {
    label: "In progress",
    badgeClass: "border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)",
    dotClass: "bg-(--accent-primary)",
  },
  completed: {
    label: "Completed",
    badgeClass: "border-(--border-hairline) bg-(--bg-subtle) text-(--text-secondary)",
    dotClass: "bg-(--text-secondary)",
  },
} as const;

function EducationCard({
  item,
  icon: Icon,
}: {
  item: EducationItem;
  icon: typeof GraduationCap;
}) {
  const status = statusConfig[item.status];
  const isActive = item.status === "active";

  return (
    <article
      data-reveal-item
      suppressHydrationWarning
      className={cn(
        "editorial-card relative flex h-full flex-col overflow-hidden p-5",
        isActive && "border-(--accent-edge)",
      )}
    >
      {isActive ? (
        <div className="absolute inset-x-0 top-0 h-[3px] bg-(--accent-primary)" aria-hidden="true" />
      ) : null}

      <div className="flex items-start justify-between gap-3">
        <div
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-lg border text-(--accent-primary)",
            isActive
              ? "border-(--accent-edge) bg-(--accent-tint)"
              : "border-(--border-hairline) bg-(--bg-subtle)",
          )}
        >
          <Icon className="size-[18px]" aria-hidden="true" />
        </div>

        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em]",
            status.badgeClass,
          )}
        >
          <span className={cn("size-1.5 rounded-full", status.dotClass)} aria-hidden="true" />
          {item.statusLabel ?? status.label}
        </span>
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-(--text-primary) sm:text-xl">
          {item.degree}
        </h3>
        <p className="mt-1 text-body-sm font-medium text-(--text-secondary)">
          {item.institution}
        </p>
        {item.period ? (
          <p className="mt-1 font-mono text-meta tracking-[0.02em] text-(--text-secondary)">
            {item.period}
          </p>
        ) : null}
        {item.topics?.length ? (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {item.topics.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-2.5 py-1 text-xs font-medium leading-none text-(--text-primary)"
              >
                {topic}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Education"
        />

        <div data-reveal-group className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {education.map((item) => (
            <EducationCard key={item.id} item={item} icon={GraduationCap} />
          ))}
        </div>

        <div className="mt-10 sm:mt-12">
          <h3
            data-reveal
            suppressHydrationWarning
            className="mb-5 font-display text-xl font-bold tracking-[-0.015em] text-(--text-primary) sm:text-[1.375rem]"
          >
            Courses
          </h3>

          <div data-reveal-group className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
            {training.map((item) => (
              <EducationCard key={item.id} item={item} icon={BookOpen} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
