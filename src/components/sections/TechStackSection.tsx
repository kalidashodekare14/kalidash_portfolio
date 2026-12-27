import { SectionHeading } from "@/components/SectionHeading";
import { techCategories } from "@/data/techStack";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="04"
          eyebrow="Tech stack"
          title="Core capabilities and tech stack"
          description="The tools I reach for to design, build, and ship maintainable full-stack products."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                key={category.id}
                className="editorial-card flex h-full flex-col p-6 sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    aria-hidden="true"
                  >
                    <CategoryIcon className="size-5" />
                  </span>
                  <h3 className="pt-1 font-display text-xl font-bold leading-snug tracking-tight text-(--text-primary) sm:text-2xl">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-5 text-base leading-relaxed text-(--text-secondary)">
                  {category.description}
                </p>

                <div className="mt-6 border-t border-(--border-hairline) pt-6">
                  <div className="flex flex-wrap gap-2.5">
                    {category.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-2.5 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3.5 py-2 text-sm font-medium text-(--text-primary) sm:text-[0.9375rem]"
                        >
                          <Icon
                            className="size-4 shrink-0 text-(--accent-primary)"
                            aria-hidden="true"
                          />
                          <span>{item.name}</span>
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
