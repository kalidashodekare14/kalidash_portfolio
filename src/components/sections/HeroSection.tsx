"use client";

import { ArrowRight, Briefcase } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { HeroSpotlightCard } from "@/components/sections/HeroSpotlightCard";
import { Button } from "@/components/ui/button";
import { heroSpotlightTabs, profile } from "@/data/profile";
import { handleSectionLinkClick } from "@/lib/scroll";
import { outlineActionClass, primaryActionClass } from "@/lib/styles";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-(--border-hairline) bg-(--bg-canvas)"
    >
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page-container relative py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-(--border-hairline) bg-(--status-open-bg) px-3 py-1.5 text-[13px] font-medium leading-none text-(--status-open-fg)">
              <span
                className="size-1.5 shrink-0 rounded-full bg-(--status-open-fg)"
                aria-hidden="true"
              />
              <span>{profile.availabilityLabel}</span>
            </div>

            <h1 className="mt-5 font-display text-[2.5rem] font-bold leading-[1.08] tracking-[-0.03em] text-balance text-(--text-primary) sm:text-[2.75rem] lg:text-[3rem]">
              {profile.name}
            </h1>
            <p className="mt-2.5 font-display text-lg font-semibold tracking-[-0.01em] text-(--accent-primary) sm:text-xl">
              {profile.role}
            </p>
            <p className="mt-4 max-w-xl text-body-lg text-(--text-secondary)">
              {profile.valueProposition}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Button
                nativeButton={false}
                className={primaryActionClass}
                render={
                  <a
                    href="#projects"
                    aria-label="View projects"
                    onClick={(event) => handleSectionLinkClick(event, "projects")}
                  />
                }
              >
                View Projects
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>

              <Button
                nativeButton={false}
                variant="outline"
                className={outlineActionClass}
                render={
                  <a
                    href="#experience"
                    aria-label="View work experience"
                    onClick={(event) => handleSectionLinkClick(event, "experience")}
                  />
                }
              >
                <Briefcase className="size-4" aria-hidden="true" />
                Work Experience
              </Button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineActionClass}
                aria-label="Visit GitHub profile"
              >
                <SiGithub className="size-4" aria-hidden="true" />
                GitHub
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={outlineActionClass}
                aria-label="Visit LinkedIn profile"
              >
                <FaLinkedin className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroSpotlightCard tabs={heroSpotlightTabs} />
          </div>
        </div>
      </div>
    </section>
  );
}
