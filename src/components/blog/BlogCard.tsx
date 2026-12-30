import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";
import { formatBlogDate, formatReadingTime } from "@/lib/blog-format";
import { cn } from "@/lib/utils";
import type { BlogPostMeta } from "@/types/blog";

interface BlogCardProps {
  post: BlogPostMeta;
  className?: string;
}

const CARD_TOPIC_LIMIT = 4;

export function BlogCard({ post, className }: BlogCardProps) {
  const visibleTags = post.tags.slice(0, CARD_TOPIC_LIMIT);
  const postHref = `/blog/${post.slug}`;

  return (
    <article
      data-reveal-item
      suppressHydrationWarning
      className={cn("editorial-card group flex h-full flex-col p-6 sm:p-7", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-(--accent-edge) bg-(--accent-tint) px-2.5 py-1 font-mono text-[11px] font-medium uppercase leading-none tracking-[0.08em] text-(--accent-primary)">
          <Clock3 className="size-3" aria-hidden="true" />
          {formatReadingTime(post.readingTime)}
        </span>
        <time
          dateTime={post.publishedAt}
          className="font-mono text-[11.5px] font-medium tracking-[0.02em] text-(--text-secondary)"
        >
          {formatBlogDate(post.publishedAt)}
        </time>
      </div>

      <h3 className="mt-4 line-clamp-2 font-display text-xl font-bold leading-snug tracking-[-0.015em] text-(--text-primary) sm:text-[1.375rem]">
        <Link
          href={postHref}
          className="rounded-sm transition-colors hover:text-(--accent-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface)"
        >
          {post.title}
        </Link>
      </h3>

      <p className="mt-3 line-clamp-3 text-body text-(--text-secondary)">
        {post.excerpt}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {visibleTags.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center rounded-full border border-(--border-hairline) bg-(--bg-subtle) px-2.5 py-1 text-xs font-medium leading-none text-(--text-primary)"
          >
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-auto pt-6">
        <Link
          href={postHref}
          aria-label={`Read story: ${post.title}`}
          className="inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-(--accent-primary) underline-offset-4 transition-colors hover:text-(--accent-hover) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface)"
        >
          Read story
          <ArrowRight
            className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
