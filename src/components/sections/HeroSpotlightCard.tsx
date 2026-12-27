"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CaseStudyTrigger } from "@/components/CaseStudyTrigger";
import { TechBadge } from "@/components/TechBadge";
import { Button } from "@/components/ui/button";
import { handleSectionLinkClick } from "@/lib/scroll";
import { outlineActionClass, primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";
import type { HeroSpotlightTab } from "@/types/portfolio";

interface HeroSpotlightCardProps {
  tabs: HeroSpotlightTab[];
}

export function HeroSpotlightCard({ tabs }: HeroSpotlightCardProps) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = (index + 1) % tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;

    event.preventDefault();
    const nextTab = tabs[nextIndex];
    setActiveId(nextTab.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      className="overflow-hidden rounded-xl border border-(--border-hairline) bg-(--bg-surface)"
      style={{
        boxShadow: "0 12px 32px color-mix(in srgb, var(--text-primary) 6%, transparent)",
      }}
    >
      <div className="border-b border-(--border-hairline) bg-(--bg-subtle)/70 p-1.5 sm:p-2">
        <div
          role="tablist"
          aria-label="Portfolio highlights"
          className="grid grid-cols-3 gap-1"
        >
          {tabs.map((tab, index) => {
            const isActive = tab.id === activeId;

            return (
              <button
                key={tab.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`spotlight-tab-${tab.id}`}
                aria-selected={isActive}
                aria-controls={`spotlight-panel-${tab.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveId(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={cn(
                  "inline-flex h-9 items-center justify-center rounded-lg border px-2 text-center text-[13px] font-medium leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)",
                  isActive
                    ? "border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) shadow-sm"
                    : "border-transparent text-(--text-secondary) hover:bg-(--bg-surface)/70 hover:text-(--text-primary)",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid">
        {tabs.map((tab) => {
          const isActive = tab.id === activeId;

          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={`spotlight-panel-${tab.id}`}
              aria-labelledby={`spotlight-tab-${tab.id}`}
              aria-hidden={!isActive}
              tabIndex={isActive ? 0 : -1}
              className={cn(
                "col-start-1 row-start-1 flex min-h-[340px] flex-col p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-(--accent-primary) sm:min-h-[350px] sm:p-6",
                isActive ? "visible" : "pointer-events-none invisible",
              )}
            >
              <div>
                <h2 className="font-display text-lg font-bold leading-snug tracking-[-0.015em] text-(--text-primary) sm:text-xl">
                  {tab.title}
                </h2>
                {tab.subtitle ? (
                  <p className="mt-1 text-meta font-medium text-(--text-secondary)">
                    {tab.subtitle}
                  </p>
                ) : null}
                {tab.description ? (
                  <p className="mt-3 text-body-sm text-(--text-secondary)">
                    {tab.description}
                  </p>
                ) : null}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {tab.tags.map((tag) => (
                  <TechBadge key={tag.name} tech={tag} />
                ))}
              </div>

              {tab.action ? (
                <div className="mt-auto flex flex-wrap items-center gap-2.5 pt-5">
                  {tab.action.caseStudyId ? (
                    <CaseStudyTrigger
                      projectId={tab.action.caseStudyId}
                      projectName={tab.title}
                      label={tab.action.label}
                      variant="default"
                      className={primaryActionClass}
                    >
                      {tab.action.label}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </CaseStudyTrigger>
                  ) : tab.action.sectionId ? (
                    <Button
                      variant="outline"
                      className={outlineActionClass}
                      render={
                        <a
                          href={`#${tab.action.sectionId}`}
                          aria-label={`${tab.action.label} for ${tab.title}`}
                          onClick={(event) => {
                            if (tab.action?.sectionId) {
                              handleSectionLinkClick(event, tab.action.sectionId);
                            }
                          }}
                        />
                      }
                    >
                      {tab.action.label}
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
