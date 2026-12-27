import type { MouseEvent } from "react";
import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null): void {
  lenisInstance = instance;
}

export function getLenis(): Lenis | null {
  return lenisInstance;
}

function stripHashFromLocation(): void {
  if (typeof window === "undefined") return;

  if (window.location.hash) {
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}`,
    );
  }
}

export function scrollToSection(sectionId: string): void {
  if (typeof window === "undefined") return;

  const element = document.getElementById(sectionId);
  if (!element) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  stripHashFromLocation();

  if (lenisInstance && !reducedMotion) {
    // Lenis honours each section's `scroll-mt-*` offset, so anchors land
    // exactly where native `scrollIntoView` used to place them.
    lenisInstance.scrollTo(element, { duration: 1.15 });
    return;
  }

  element.scrollIntoView({
    behavior: reducedMotion ? "auto" : "smooth",
    block: "start",
  });
}

export function handleSectionLinkClick(
  event: MouseEvent<HTMLAnchorElement>,
  sectionId: string,
  onNavigate?: () => void,
): void {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  ) {
    return;
  }

  event.preventDefault();
  scrollToSection(sectionId);
  onNavigate?.();
}
