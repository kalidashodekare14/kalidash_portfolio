"use client";

import { ArrowUp } from "lucide-react";
import { handleSectionLinkClick } from "@/lib/scroll";

export function Footer() {
  return (
    <footer className="bg-(--bg-canvas) py-10">
      <div className="page-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-base text-(--text-secondary)">
          © 2026 Kalidash Odekare
        </p>
        <a
          href="#top"
          className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3.5 py-2 text-base font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
          aria-label="Back to top"
          onClick={(event) => handleSectionLinkClick(event, "top")}
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
