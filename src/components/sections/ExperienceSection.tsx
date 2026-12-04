import { ExternalLink } from "lucide-react";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-(--border-hairline) bg-(--bg-subtle)/35 py-20 sm:py-24"
    >
      <div className="page-container">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            02 / PRODUCTION EXPERIENCE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
            Real-world engineering ownership
          </h2>
        </div>

        <div className="relative space-y-8 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute left-[12px] top-4 bottom-4 w-[2px] bg-(--border-hairline) sm:left-[16px]"
          />

          {experiences.map((item, index) => {
            const isFeatured = item.featured ?? index === 0;

            return (
              <article key={item.id} className="relative editorial-card p-6 sm:p-8">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[23px] top-8 size-4 rounded-full sm:-left-[31px] sm:top-9 ${
                    isFeatured
                      ? "bg-(--accent-primary) ring-4 ring-(--accent-tint)"
                      : "border-2 border-(--border-hairline) bg-(--bg-surface)"
                  }`}
                />

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="font-display text-xl font-semibold tracking-tight text-(--text-primary) sm:text-2xl">
                      {item.role}
                    </h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-(--text-secondary)">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-(--text-primary) underline-offset-4 hover:text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                          aria-label={`Visit ${item.company}`}
                        >
                          {item.company}
                          <ExternalLink className="size-3.5" />
                        </a>
                      ) : (
                        <span className="font-medium text-(--text-primary)">{item.company}</span>
                      )}
                      <span className="text-(--border-hover)" aria-hidden="true">
                        •
                      </span>
                      <span>
                        {item.employmentType} • {item.location}
                      </span>
                    </div>
                  </div>

                  <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-(--accent-edge) bg-(--accent-tint) px-3 py-1 font-mono text-[11px] tracking-wide text-(--accent-primary)">
                    {item.period}
                  </span>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-(--text-secondary) sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-relaxed text-(--text-secondary) sm:text-base"
                    >
                      <span
                        className="mt-2 size-1.5 shrink-0 rounded-full bg-(--accent-primary)"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-(--border-hairline) pt-6">
                  {item.stack.map((tech) => {
                    const Icon = tech.icon;
                    return (
                      <span
                        key={tech.name}
                        className="inline-flex items-center gap-1.5 rounded-md border border-(--border-hairline) bg-(--bg-surface) px-3 py-1.5 text-xs font-medium text-(--text-primary)"
                      >
                        <Icon
                          className="size-3.5 shrink-0 text-(--accent-primary)"
                          aria-hidden="true"
                        />
                        <span>{tech.name}</span>
                      </span>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
