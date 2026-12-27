"use client";

import { useEffect, useLayoutEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { registerLenis } from "@/lib/scroll";

const REVEAL_START = "top 85%";
const HEADING_OFFSET = 18;
const CARD_OFFSET = 20;
const SIDE_OFFSET = 20;
const REVEAL_DURATION = 0.75;
const GROUP_DURATION = 0.75;
const GROUP_STAGGER = 0.07;
const REVEAL_EASE = "power3.out";
const REVEAL_CLEAR_PROPS =
  "opacity,visibility,transform,translate,rotate,scale";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function getRevealOffset(direction?: string): { x: number; y: number } {
  switch (direction) {
    case "left":
      return { x: -SIDE_OFFSET, y: 0 };
    case "right":
      return { x: SIDE_OFFSET, y: 0 };
    case "up":
      return { x: 0, y: CARD_OFFSET };
    default:
      return { x: 0, y: HEADING_OFFSET };
  }
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useIsomorphicLayoutEffect(() => {
    if (prefersReducedMotion()) return;

    let cancelled = false;

    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.085,
      touchMultiplier: 1,
      wheelMultiplier: 1,
      overscroll: true,
      respectReducedMotion: true,
    });
    registerLenis(lenis);

    const syncScrollTrigger = () => ScrollTrigger.update();
    lenis.on("scroll", syncScrollTrigger);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      const revealElements = gsap.utils.toArray<HTMLElement>("[data-reveal]");
      const revealGroups = gsap.utils.toArray<HTMLElement>("[data-reveal-group]");
      const groupedItems = revealGroups.flatMap((group) =>
        Array.from(group.querySelectorAll<HTMLElement>("[data-reveal-item]")),
      );
      const revealTargets = [...revealElements, ...groupedItems];

      // Hide every reveal target before creating triggers so nothing can
      // paint visible and then snap away before its animation starts.
      if (revealTargets.length > 0) {
        gsap.set(revealTargets, { autoAlpha: 0, force3D: true });
      }

      revealElements.forEach((element) => {
        const offset = getRevealOffset(element.dataset.reveal);

        gsap.fromTo(
          element,
          { autoAlpha: 0, ...offset, force3D: true },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: REVEAL_DURATION,
            ease: REVEAL_EASE,
            force3D: true,
            overwrite: "auto",
            clearProps: REVEAL_CLEAR_PROPS,
            scrollTrigger: {
              trigger: element,
              start: REVEAL_START,
              once: true,
            },
          },
        );
      });

      revealGroups.forEach((group) => {
        const items = Array.from(
          group.querySelectorAll<HTMLElement>("[data-reveal-item]"),
        );
        if (items.length === 0) return;

        const isHorizontal = group.dataset.revealGroup === "left";
        const offset = isHorizontal
          ? { x: -SIDE_OFFSET, y: 0 }
          : { x: 0, y: CARD_OFFSET };

        gsap.fromTo(
          items,
          { autoAlpha: 0, ...offset, force3D: true },
          {
            autoAlpha: 1,
            x: 0,
            y: 0,
            duration: GROUP_DURATION,
            ease: REVEAL_EASE,
            stagger: GROUP_STAGGER,
            force3D: true,
            overwrite: "auto",
            clearProps: REVEAL_CLEAR_PROPS,
            scrollTrigger: {
              trigger: group,
              start: REVEAL_START,
              once: true,
            },
          },
        );
      });
    });

    ScrollTrigger.refresh();

    document.fonts?.ready.then(() => {
      if (!cancelled) ScrollTrigger.refresh();
    });

    return () => {
      cancelled = true;
      ctx.revert();
      gsap.ticker.remove(raf);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.off("scroll", syncScrollTrigger);
      lenis.destroy();
      registerLenis(null);
    };
  }, []);

  return <>{children}</>;
}
