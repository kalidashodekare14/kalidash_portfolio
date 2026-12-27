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
      <div className="page-container relative py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-(--border-hairline) bg-(--status-open-bg) px-4 py-2 text-sm font-medium text-(--status-open-fg) sm:text-base">
              <span
                className="size-2 shrink-0 rounded-full bg-(--status-open-fg)"
                aria-hidden="true"
              />
              <span>{profile.availabilityLabel}</span>
            </div>

            <h1 className="mt-7 font-display text-[2.75rem] font-bold leading-[1.05] tracking-tight text-balance text-(--text-primary) sm:text-6xl lg:text-[4.25rem]">
              {profile.name}
            </h1>
            <p className="mt-4 font-display text-2xl font-semibold tracking-tight text-(--accent-primary) sm:text-3xl">
              {profile.role}
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-(--text-secondary) sm:text-xl">
              {profile.valueProposition}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button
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
