import type { Metadata } from "next";
import { BlogArchive } from "@/components/blog/BlogArchive";
import { getBlogPostMetas } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog and Engineering Notes | Kalidash Odekare",
  description:
    "Engineering notes from Kalidash Odekare on full-stack architecture, queue-backed AI pipelines, multi-tenant systems, SDK design, and clean handovers.",
};

export default function BlogPage() {
  const posts = getBlogPostMetas();

  return (
    <section className="border-b border-(--border-hairline) bg-(--bg-canvas) py-10 sm:py-14 lg:py-16">
      <div className="page-container">
        <div data-reveal suppressHydrationWarning className="max-w-3xl">
          <p className="eyebrow">Engineering notes</p>
          <h1 className="mt-3 font-display text-[2rem] font-bold leading-[1.1] tracking-[-0.025em] text-balance text-(--text-primary) sm:text-[2.5rem]">
            Blog and engineering notes
          </h1>
          <p className="mt-4 max-w-2xl text-body-lg text-(--text-secondary)">
            Practical write-ups from building full-stack products: architecture
            decisions, queue-backed AI pipelines, multi-tenant security, SDK
            design, and clean handovers.
          </p>
        </div>

        <div className="mt-8 sm:mt-10">
          <BlogArchive posts={posts} />
        </div>
      </div>
    </section>
  );
}
