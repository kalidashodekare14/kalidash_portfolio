import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CalendarDays, Clock3 } from "lucide-react";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { profile } from "@/data/profile";
import { getBlogPost, getBlogSlugs, getMdxPostComponent } from "@/lib/blog";
import { formatBlogDate, formatReadingTime } from "@/lib/blog-format";
import { outlineActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

export const instant = false;

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return { title: "Story not found | Kalidash Odekare" };
  }

  return {
    title: `${post.title} | Kalidash Odekare`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [profile.name],
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  const Post = await getMdxPostComponent(post.slug);

  return (
    <section className="border-b border-(--border-hairline) bg-(--bg-canvas) py-10 sm:py-14 lg:py-16">
      <article className="page-container">
        <div data-reveal suppressHydrationWarning className="-ml-2 mb-6 sm:mb-8">
          <Link
            href="/blog"
            className="group inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          >
            <ArrowLeft
              className="size-4 transition-transform group-hover:-translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
            All stories
          </Link>
        </div>

        <header data-reveal suppressHydrationWarning className="max-w-3xl">
          <p className="eyebrow">Engineering notes</p>
          <h1 className="mt-3 font-display text-[2rem] font-bold leading-[1.12] tracking-[-0.025em] text-balance text-(--text-primary) sm:text-[2.5rem] lg:text-[2.75rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-body-lg text-(--text-secondary) sm:text-[1.0625rem]">
            {post.excerpt}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-meta text-(--text-secondary)">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays
                className="size-3.5 text-(--accent-primary)"
                aria-hidden="true"
              />
              <time dateTime={post.publishedAt}>
                {formatBlogDate(post.publishedAt)}
              </time>
            </span>
            <span aria-hidden="true" className="text-(--border-hover)">
              /
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3
                className="size-3.5 text-(--accent-primary)"
                aria-hidden="true"
              />
              {formatReadingTime(post.readingTime)}
            </span>
            <span aria-hidden="true" className="text-(--border-hover)">
              /
            </span>
            <span>By {profile.name}</span>
          </div>
        </header>

        <div className="mt-8 grid gap-10 border-t border-(--border-hairline) pt-8 sm:mt-10 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_15rem] xl:gap-14">
          <div className="min-w-0">
            <TableOfContents headings={post.headings} variant="mobile" />

            <div data-reveal suppressHydrationWarning className="blog-prose">
              <Post />
            </div>

            <footer className="mt-10 border-t border-(--border-hairline) pt-6 sm:mt-12">
              <div className="flex flex-wrap items-center gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-2.5 py-1 text-xs font-medium leading-none text-(--text-primary)"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="editorial-card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="eyebrow-sm">Written by</p>
                  <p className="mt-1.5 font-display text-lg font-bold tracking-[-0.015em] text-(--text-primary)">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-body-sm text-(--text-secondary)">
                    {profile.role} focused on full-stack products, multi-tenant
                    APIs, and practical AI features.
                  </p>
                </div>
                <Link
                  href="/blog"
                  className={cn(outlineActionClass, "w-fit shrink-0")}
                >
                  More stories
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </footer>
          </div>

          <aside className="hidden lg:block" aria-label="Article sidebar">
            <div className="sticky top-24">
              <TableOfContents headings={post.headings} variant="desktop" />
            </div>
          </aside>
        </div>
      </article>
    </section>
  );
}
