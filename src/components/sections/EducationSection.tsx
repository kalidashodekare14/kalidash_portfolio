import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            05 / EDUCATION
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Academic background
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {education.map((item) => (
            <article key={item.id} className="editorial-card p-6 sm:p-7">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-edge)] bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                  <GraduationCap className="size-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                    {item.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-secondary)]">
                    {item.institution}
                  </p>
                  {item.period ? (
                    <p className="mt-2 font-mono text-xs tracking-wide text-[var(--text-secondary)]">
                      {item.period}
                    </p>
                  ) : null}
                </div>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
