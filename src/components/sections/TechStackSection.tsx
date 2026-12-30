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
          eyebrow="ENGINEERING MATRIX"
          title="Core capabilities and tech stack"
          description="Tools and technologies I use to build reliable, maintainable full-stack products."
        />

        <div data-reveal-group className="grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-2">
          {techCategories.map((category) => {
            const CategoryIcon = category.icon;

            return (
              <article
                key={category.id}
                data-reveal-item
                suppressHydrationWarning
                className="editorial-card flex h-full flex-col p-5 sm:p-6"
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

                <div className="mt-4 border-t border-(--border-hairline) pt-4">
                  <div className="flex flex-wrap gap-2.5 md:gap-3">
                    {category.items.map((item) => {
                      const Icon = item.icon;

                      return (
                        <div
                          key={item.name}
                          className="inline-flex items-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface) px-3.5 py-2 text-sm font-medium leading-none text-(--text-primary) transition-[translate,scale,border-color,background-color] duration-200 ease-out hover:-translate-y-0.5 hover:border-(--border-hover) hover:bg-(--bg-subtle) active:translate-y-0 active:scale-[0.97] motion-reduce:transition-colors motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 md:px-4 md:text-[15px]"
                        >
                          <Icon
                            className="size-4 shrink-0 text-(--accent-primary) md:size-[18px]"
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
