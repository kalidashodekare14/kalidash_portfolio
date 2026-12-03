import { ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/experience";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            02 / PRODUCTION EXPERIENCE
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Real-world engineering ownership
          </h2>
        </div>

        <div className="space-y-6">
          {experiences.map((item) => (
            <article
              key={item.id}
              className="editorial-card overflow-hidden"
            >
              <div className="h-1 w-full bg-[var(--accent-primary)]" aria-hidden="true" />
              <div className="p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                        {item.role}
                      </h3>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--text-secondary)]">
                      {item.companyUrl ? (
                        <a
                          href={item.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline-offset-4 hover:text-[var(--accent-primary)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                          aria-label={`Visit ${item.company}`}
                        >
                          {item.company}
                          <ExternalLink className="size-3.5" />
                        </a>
                      ) : (
                        <span className="font-medium text-[var(--text-primary)]">{item.company}</span>
                      )}
                      <span className="text-[var(--border-hover)]" aria-hidden="true">•</span>
                      <span>{item.location}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className="w-fit border-[var(--accent-edge)] bg-[var(--accent-tint)] px-3 py-1 font-mono text-[11px] text-[var(--accent-primary)]"
                  >
                    {item.period}
                  </Badge>
                </div>

                <p className="mt-5 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                  {item.summary}
                </p>

                <ul className="mt-6 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[var(--border-hairline)] pt-6">
                  {item.stack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
