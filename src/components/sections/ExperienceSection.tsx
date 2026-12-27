import { Briefcase, CalendarDays, ExternalLink } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { TechBadge } from "@/components/TechBadge";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="02"
          eyebrow="Experience"
          title="Production experience with real ownership."
          description="I've worked on shipped products and developer tooling, with responsibilities spanning frontend, backend, and release workflows."
        />

        <div className="space-y-8">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="editorial-card relative overflow-hidden p-6 sm:p-8 lg:p-10"
            >
              <div
                className="absolute inset-x-0 top-0 h-1 bg-(--accent-primary)"
                aria-hidden="true"
              />

              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    aria-hidden="true"
                  >
                    <Briefcase className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-(--text-primary) sm:text-3xl">
                      {item.role}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-base text-(--text-secondary)">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-sm font-semibold text-(--text-primary) underline-offset-4 hover:text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                          aria-label={`Visit ${item.company}`}
                        >
                          {item.company}
                          <ExternalLink className="size-4" aria-hidden="true" />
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

                <div className="flex shrink-0 flex-col gap-2.5 lg:items-end">
                  <span className="inline-flex w-fit items-center gap-2 rounded-full border border-(--accent-edge) bg-(--accent-tint) px-4 py-2 font-mono text-sm font-medium text-(--accent-primary)">
                    <CalendarDays className="size-4" aria-hidden="true" />
                    {item.period}
                  </span>
                  {item.tenureNote ? (
                    <p className="max-w-xs text-sm leading-relaxed text-(--text-secondary) sm:text-base lg:text-right">
                      {item.tenureNote}
                    </p>
                  ) : null}
                </div>
              </div>

              <p className="mt-7 max-w-4xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
                {item.summary}
              </p>

              <ul className="mt-6 space-y-3.5">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-3.5 text-base leading-relaxed text-(--text-secondary) sm:text-[1.0625rem]"
                  >
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                      aria-hidden="true"
                    />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-2 border-t border-(--border-hairline) pt-6">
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
