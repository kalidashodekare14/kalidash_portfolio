import { techCategories } from "@/data/techStack";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/35 py-20 sm:py-24"
    >
      <div className="page-container">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            04 / ENGINEERING MATRIX
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
            Core capabilities and tech stack
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-(--text-secondary)">
            Tools and technologies I use to build reliable, maintainable full-stack products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article key={category.id} className="editorial-card flex h-full flex-col p-6">
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    aria-hidden="true"
                  >
                    <CategoryIcon className="size-4" />
                  </span>
                  <h3 className="font-display text-xl font-semibold tracking-tight text-(--text-primary)">
                    {category.title}
                  </h3>
                </div>

                <div className="mt-5 border-t border-(--border-hairline) pt-5">
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3 py-1.5 text-sm text-(--text-primary)"
                        >
                          <Icon className="size-4 text-(--accent-primary)" aria-hidden="true" />
                          <span className="text-xs font-medium sm:text-sm">{item.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
