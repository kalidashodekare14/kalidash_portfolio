import { Briefcase, CalendarDays, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Production experience with real ownership."
          description="I've worked on shipped products and developer tooling, with responsibilities spanning frontend, backend, and release workflows."
        />

        <div className="space-y-5">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="editorial-card relative overflow-hidden p-5 sm:p-6 lg:p-8"
            >
              <div
                className="absolute inset-x-0 top-0 h-[3px] bg-(--accent-primary)"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex min-w-0 items-start gap-3.5">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    aria-hidden="true"
                  >
                    <Briefcase className="size-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-(--text-primary) sm:text-xl">
                      {item.role}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-meta text-(--text-secondary)">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-sm font-semibold text-(--text-primary) underline-offset-4 hover:text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                          aria-label={`Visit ${item.company}`}
                        >
                          {item.company}
                          <ExternalLink className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="font-semibold text-(--text-primary)">
                          {item.company}
                        </span>
                      )}
                      <span aria-hidden="true">·</span>
                      <span>{item.employmentType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 flex-col gap-2 lg:items-end">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-(--accent-edge) bg-(--accent-tint) px-2.5 py-1 font-mono text-[11.5px] font-medium leading-none text-(--accent-primary)">
                    <CalendarDays className="size-3.5" aria-hidden="true" />
                    {item.period}
                  </span>
                </div>
              </div>

              <p className="mt-5 max-w-3xl text-body text-(--text-secondary)">
                {item.summary}
              </p>

              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3 text-body text-(--text-secondary)"
                  >
                    <span
                      className="mt-[0.55rem] size-1 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-(--border-hairline) pt-4">
                {item.stack.map((tech) => (
                  <TechBadge key={tech.name} tech={tech} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
