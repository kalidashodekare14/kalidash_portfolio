"use client";

import { ArrowUp } from "lucide-react";
import { handleSectionLinkClick } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="bg-(--bg-canvas) py-7">
      <div className="page-container flex flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="text-meta text-(--text-secondary)">
          © 2026 Kalidash Odekare
        </p>
        <a
          href="#top"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 py-1.5 text-meta font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          aria-label="Back to top"
          onClick={(event) => handleSectionLinkClick(event, "top")}
        >
          Back to top
          <ArrowUp className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
