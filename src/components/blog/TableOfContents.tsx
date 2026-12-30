"use client";

import { useEffect, useState } from "react";
import { ChevronDown, List } from "lucide-react";
import { handleSectionLinkClick } from "@/lib/scroll";
import { cn } from "@/lib/utils";
import type { BlogHeading } from "@/types/blog";

interface TableOfContentsProps {
  headings: BlogHeading[];
  variant?: "desktop" | "mobile";
}

const ACTIVE_HEADING_OFFSET = 140;

export function TableOfContents({
  headings,
  variant = "desktop",
}: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const updateActiveHeading = () => {
      let current = headings[0]?.id ?? "";

      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (!element) continue;

        if (element.getBoundingClientRect().top <= ACTIVE_HEADING_OFFSET) {
          current = heading.id;
        } else {
          break;
        }
      }

      setActiveId((previous) => (previous === current ? previous : current));
    };

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);

    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  if (headings.length === 0) return null;

  const items = (
    <ul className="space-y-1 border-l border-(--border-hairline)">
      {headings.map((heading) => {
        const isActive = activeId === heading.id;

        return (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              onClick={(event) => handleSectionLinkClick(event, heading.id)}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pr-2 text-[13px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)",
                heading.level === 3 ? "pl-6" : "pl-3.5",
                isActive
                  ? "border-(--accent-primary) font-medium text-(--accent-primary)"
                  : "border-transparent text-(--text-secondary) hover:border-(--border-hover) hover:text-(--text-primary)",
              )}
            >
              {heading.text}
            </a>
          </li>
        );
      })}
    </ul>
  );

  if (variant === "mobile") {
    return (
      <details className="editorial-card group mb-8 p-4 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-sm font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) [&::-webkit-details-marker]:hidden">
          <span className="inline-flex items-center gap-2">
            <List className="size-3.5 text-(--accent-primary)" aria-hidden="true" />
            On this page
          </span>
          <ChevronDown
            className="size-4 text-(--text-secondary) transition-transform group-open:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </summary>
        <div className="mt-4">{items}</div>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-(--text-secondary)">
        On this page
      </p>
      <div className="mt-3">{items}</div>
    </nav>
  );
}
