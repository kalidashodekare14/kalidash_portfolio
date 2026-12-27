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
      className={cn(
        "editorial-card relative flex h-full flex-col overflow-hidden p-6 sm:p-7",
        isActive && "border-(--accent-edge)",
      )}
    >
      {isActive ? (
        <div className="absolute inset-x-0 top-0 h-1 bg-(--accent-primary)" aria-hidden="true" />
      ) : null}

      <div className="flex items-start justify-between gap-4">
        <div
          className={cn(
            "flex size-12 shrink-0 items-center justify-center rounded-xl border text-(--accent-primary)",
            isActive
              ? "border-(--accent-edge) bg-(--accent-tint)"
              : "border-(--border-hairline) bg-(--bg-subtle)",
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>

        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-sm font-medium tracking-wide",
            status.badgeClass,
          )}
        >
          <span className={cn("size-1.5 rounded-full", status.dotClass)} aria-hidden="true" />
          {item.statusLabel ?? status.label}
        </span>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-(--text-primary) sm:text-2xl">
          {item.degree}
        </h3>
        <p className="mt-2 text-base font-medium text-(--text-secondary) sm:text-[1.0625rem]">
          {item.institution}
        </p>
        {item.period ? (
          <p className="mt-1.5 font-mono text-sm tracking-wide text-(--text-secondary)">
            {item.period}
          </p>
        ) : null}
        <p className="mt-4 text-base leading-relaxed text-(--text-secondary)">
          {item.description}
        </p>

        {item.topics?.length ? (
          <div className="mt-5 flex flex-wrap gap-2">
            {item.topics.map((topic) => (
              <span
                key={topic}
                className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-3 py-1.5 text-sm font-medium text-(--text-primary)"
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
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Academic background and training"
          description="Formal studies alongside focused, hands-on software programs."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((item) => (
            <EducationCard key={item.id} item={item} icon={GraduationCap} />
          ))}
        </div>

        <div className="mt-16 sm:mt-20">
          <div className="mb-7 max-w-3xl">
            <p className="font-mono text-sm font-medium tracking-[0.08em] text-(--accent-primary)">
              Courses &amp; training
            </p>
            <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-3xl">
              Continuous technical learning
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {training.map((item) => (
              <EducationCard key={item.id} item={item} icon={BookOpen} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
