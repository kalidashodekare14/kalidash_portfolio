import Link from "next/link";
import type { MouseEvent } from "react";
import { handleSectionLinkClick } from "@/lib/scroll";
import { cn } from "@/lib/utils";

interface KalidashLogoProps {
  className?: string;
  onNavigate?: () => void;
}

export function KalidashLogo({ className, onNavigate }: KalidashLogoProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (window.location.pathname === "/") {
      handleSectionLinkClick(event, "top", onNavigate);
      return;
    }

    onNavigate?.();
  };

  return (
    <Link
      href="/"
      aria-label="Kalidash Odekare home"
      onClick={handleClick}
      className={cn(
        "inline-flex items-baseline gap-[0.05em] rounded-sm font-display text-[24px] font-bold leading-none tracking-tight text-(--text-primary) transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) sm:text-[26px]",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 70 100"
        className="h-[0.72em] w-auto shrink-0"
      >
        <g
          fill="none"
          stroke="var(--accent-primary)"
          strokeWidth="14"
          strokeLinecap="butt"
        >
          <path d="M12 50 L60 6" />
          <path d="M12 50 L60 94" />
        </g>
        <rect x="0" y="0" width="20" height="100" fill="currentColor" />
      </svg>
      <span className="leading-none">alidash</span>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 10 10"
        className="h-[0.2em] w-[0.2em] shrink-0"
      >
        <rect x="0" y="0" width="10" height="10" fill="var(--accent-primary)" />
      </svg>
    </Link>
  );
}
