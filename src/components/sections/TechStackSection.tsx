import { SectionHeading } from "@/components/SectionHeading";
import { techCategories } from "@/data/techStack";

export function TechStackSection() {
  return (
    <section
      id="tech-stack"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="04"
          eyebrow="Tech stack"
          title="Core capabilities and tech stack"
          description="The tools I use to design, build, and ship maintainable full-stack products."
        />

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                key={category.id}
                className="editorial-card flex h-full flex-col p-5"
              >
                <div className="flex items-center gap-3">
                  <span
                    className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    aria-hidden="true"
                  >
                    <CategoryIcon className="size-[18px]" />
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-(--text-primary) sm:text-xl">
                    {category.title}
                  </h3>
                </div>

                <p className="mt-3 text-body-sm text-(--text-secondary)">
                  {category.description}
                </p>

                <div className="mt-4 border-t border-(--border-hairline) pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {category.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-1.5 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-2.5 py-1 text-[13px] font-medium leading-none text-(--text-primary)"
                        >
                          <Icon
                            className="size-3.5 shrink-0 text-(--accent-primary)"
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
