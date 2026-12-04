import { BookOpen, GraduationCap } from "lucide-react";
import { education, training } from "@/data/education";
import type { EducationItem } from "@/types/portfolio";
import { cn } from "@/lib/utils";

const statusConfig = {
  active: {
    label: "Active • Pursuing",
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
            "flex size-11 shrink-0 items-center justify-center rounded-xl border text-(--accent-primary)",
            isActive
              ? "border-(--accent-edge) bg-(--accent-tint)"
              : "border-(--border-hairline) bg-(--bg-subtle)",
          )}
        >
          <Icon className="size-5" aria-hidden="true" />
        </div>

        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-medium tracking-wide",
            status.badgeClass,
          )}
        >
          <span className={cn("size-1.5 rounded-full", status.dotClass)} aria-hidden="true" />
          {item.statusLabel ?? status.label}
        </span>
      </div>

      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="font-display text-xl font-semibold tracking-tight text-(--text-primary)">
          {item.degree}
        </h3>
        <p className="mt-2 text-sm font-medium text-(--text-secondary)">{item.institution}</p>
        {item.period ? (
          <p className="mt-2 font-mono text-xs tracking-wide text-(--text-secondary)">
            {item.period}
          </p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-(--text-secondary) sm:text-base">
          {item.description}
        </p>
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
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            05 / EDUCATION
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
            Academic background
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {education.map((item) => (
            <EducationCard key={item.id} item={item} icon={GraduationCap} />
          ))}
        </div>

        <div className="mt-14">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            TRAINING &amp; BOOTCAMPS
          </p>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-(--text-primary) sm:text-3xl">
            Technical courses
          </h3>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {training.map((item) => (
            <EducationCard key={item.id} item={item} icon={BookOpen} />
          ))}
        </div>
      </div>
    </section>
  );
}
