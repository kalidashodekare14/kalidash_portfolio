"use client";

import {
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ProjectMediaAsset } from "@/types/portfolio";

interface ProjectCarouselProps {
  images?: string[];
  image?: ProjectMediaAsset;
  title: string;
  className?: string;
  priority?: boolean;
}

const controlButtonClass =
  "inline-flex items-center justify-center rounded-full border border-white/15 bg-[#0B101B]/75 text-slate-100 shadow-[0_2px_10px_rgba(0,0,0,0.25)] backdrop-blur-sm transition-colors hover:border-white/30 hover:bg-[#111827]/90 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B101B] motion-reduce:transition-none";

export function ProjectCarousel({
  images,
  image,
  title,
  className,
  priority = false,
}: ProjectCarouselProps) {
  const fallbackSrc = image?.src ?? "/images/projects/placeholder.svg";
  const slides = images && images.length > 0 ? images : [fallbackSrc];
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const activeIndex = Math.min(index, Math.max(total - 1, 0));
  const touchStartX = useRef<number | null>(null);

  const goTo = (nextIndex: number) => {
    if (total <= 1) return;
    setIndex(((nextIndex % total) + total) % total);
  };

  const goPrevious = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (total <= 1) return;

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    } else if (event.key === "Home") {
      event.preventDefault();
      goTo(0);
    } else if (event.key === "End") {
      event.preventDefault();
      goTo(total - 1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    touchStartX.current = null;

    if (startX === null || total <= 1) return;

    const endX = event.changedTouches[0]?.clientX;
    if (typeof endX !== "number") return;

    const deltaX = endX - startX;
    if (Math.abs(deltaX) < 40) return;

    if (deltaX < 0) {
      goNext();
    } else {
      goPrevious();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={`${title} preview gallery. Use left and right arrow keys to change images.`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={cn(
        "group relative aspect-video w-full overflow-hidden bg-[#0B101B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas)",
        className,
      )}
    >
      <div
        className="flex h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {slides.map((src, slideIndex) => {
          const isActive = slideIndex === activeIndex;
          const alt =
            slideIndex === 0 && image?.alt
              ? image.alt
              : `${title} preview ${slideIndex + 1} of ${total}`;

          return (
            <div
              key={`${src}-${slideIndex}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${slideIndex + 1} of ${total}`}
              aria-hidden={!isActive}
              className="relative h-full w-full shrink-0"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- Carousel previews come from the local project gallery paths in src/data/projects.ts. */}
              <img
                src={src}
                alt={alt}
                width={1280}
                height={720}
                loading={slideIndex === 0 && priority ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          );
        })}
      </div>

      {total > 1 ? (
        <>
          <button
            type="button"
            onClick={goPrevious}
            aria-label={`Previous image for ${title}`}
            title="Previous image"
            className={cn(
              controlButtonClass,
              "absolute top-1/2 left-3 z-10 size-9 -translate-y-1/2",
            )}
          >
            <ChevronLeft className="size-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label={`Next image for ${title}`}
            title="Next image"
            className={cn(
              controlButtonClass,
              "absolute top-1/2 right-3 z-10 size-9 -translate-y-1/2",
            )}
          >
            <ChevronRight className="size-[18px]" aria-hidden="true" />
          </button>

          <div
            className="absolute bottom-3 left-3 z-10 flex items-center gap-0.5 rounded-full border border-white/10 bg-[#0B101B]/70 px-1.5 py-1 backdrop-blur-sm"
            aria-label={`${title} preview image selection`}
          >
            {slides.map((src, slideIndex) => {
              const isActive = slideIndex === activeIndex;

              return (
                <button
                  key={`${src}-dot-${slideIndex}`}
                  type="button"
                  aria-label={`Show image ${slideIndex + 1} of ${total}`}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => goTo(slideIndex)}
                  className="inline-flex size-5 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA]"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none",
                      isActive ? "w-4 bg-[#60A5FA]" : "w-1.5 bg-white/40",
                    )}
                  />
                </button>
              );
            })}
          </div>

          <span
            className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-white/15 bg-[#0B101B]/75 px-2.5 py-1 font-mono text-[11px] font-medium leading-none tabular-nums text-slate-100 backdrop-blur-sm"
            aria-live="polite"
            aria-atomic="true"
          >
            {activeIndex + 1} / {total}
          </span>
        </>
      ) : null}
    </div>
  );
}
