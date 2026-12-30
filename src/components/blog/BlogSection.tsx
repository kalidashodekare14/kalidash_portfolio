import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { BlogCard } from "@/components/blog/BlogCard";
import { getAllBlogPosts } from "@/lib/blog";

const HOMEPAGE_STORY_LIMIT = 4;

export function BlogSection() {
  const posts = getAllBlogPosts();
  const featuredPosts = posts.filter((post) => post.featured);
  const stories = (featuredPosts.length > 0 ? featuredPosts : posts).slice(
    0,
    HOMEPAGE_STORY_LIMIT,
  );

  if (stories.length === 0) return null;

  return (
    <section
      id="blog"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Engineering notes"
          title="Blog and engineering notes"
          description="Field notes from building full-stack products, written for developers and hiring teams who want the reasoning behind the code."
        />

        <div
          data-reveal-group
          className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
        >
          {stories.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>

        <div data-reveal suppressHydrationWarning className="mt-6 flex justify-end sm:mt-7">
          <Link
            href="/blog"
            aria-label="View all blog stories"
            className="group inline-flex items-center gap-1.5 rounded-sm px-1 py-1 text-sm font-semibold text-(--accent-primary) underline-offset-4 transition-colors hover:text-(--accent-hover) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas)"
          >
            View all stories
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
