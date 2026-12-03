import { ArrowUp } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[var(--bg-canvas)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-8">
        <p className="text-sm text-[var(--text-secondary)]">
          © 2026 Kalidash Odekare
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
          aria-label="Back to top"
        >
          Back to top
          <ArrowUp className="size-4" aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
