"use client";

import { useMemo, useState } from "react";
import { BlogCard } from "@/components/blog/BlogCard";
import { cn } from "@/lib/utils";
import type { BlogPostMeta } from "@/types/blog";

const ALL_TAGS = "All";

interface BlogArchiveProps {
  posts: BlogPostMeta[];
}

export function BlogArchive({ posts }: BlogArchiveProps) {
  const [activeTag, setActiveTag] = useState<string>(ALL_TAGS);

  const tags = useMemo(() => {
    const counts = new Map<string, number>();

    for (const post of posts) {
      for (const tag of post.tags) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }

    return Array.from(counts.keys()).sort((a, b) => {
      const countOrder = (counts.get(b) ?? 0) - (counts.get(a) ?? 0);
      return countOrder !== 0 ? countOrder : a.localeCompare(b);
    });
  }, [posts]);

  const visiblePosts = useMemo(
    () =>
      activeTag === ALL_TAGS
        ? posts
        : posts.filter((post) => post.tags.includes(activeTag)),
    [activeTag, posts],
  );

  const filters = [ALL_TAGS, ...tags];

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-(--border-hairline) py-5 sm:flex-row sm:items-center sm:justify-between">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter stories by tag"
        >
          {filters.map((tag) => {
            const isActive = activeTag === tag;

            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-full border px-3.5 py-1.5 text-[13px] font-medium leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas)",
                  isActive
                    ? "border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                    : "border-(--border-hairline) bg-(--bg-surface) text-(--text-secondary) hover:border-(--border-hover) hover:bg-(--bg-subtle) hover:text-(--text-primary)",
                )}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <p
          aria-live="polite"
          className="shrink-0 font-mono text-meta tracking-[0.02em] text-(--text-secondary)"
        >
          {visiblePosts.length} of {posts.length}{" "}
          {posts.length === 1 ? "story" : "stories"}
        </p>
      </div>

      {visiblePosts.length > 0 ? (
        <div
          data-reveal-group
          className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2"
        >
          {visiblePosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <div className="editorial-card mt-8 p-6 sm:p-8">
          <p className="font-display text-lg font-bold tracking-[-0.015em] text-(--text-primary)">
            No stories with this tag yet.
          </p>
          <p className="mt-2 text-body text-(--text-secondary)">
            Choose another topic or return to all stories.
          </p>
        </div>
      )}
    </div>
  );
}
