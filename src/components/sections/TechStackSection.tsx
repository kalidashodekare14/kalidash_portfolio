import { techCategories } from "@/data/techStack";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            04 / ENGINEERING MATRIX
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Core capabilities and tech stack
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Tools and technologies I use to build reliable, maintainable full-stack products.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {techCategories.map((category) => (
            <article key={category.id} className="editorial-card flex h-full flex-col p-6">
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                {category.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {category.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {category.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-sm text-[var(--text-primary)]"
                    >
                      <Icon className="size-4 text-[var(--accent-primary)]" aria-hidden="true" />
                      <span className="text-xs font-medium sm:text-sm">{item.name}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
