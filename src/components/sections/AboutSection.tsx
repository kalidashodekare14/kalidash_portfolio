import { Briefcase, Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { PortraitCard } from "@/components/sections/PortraitCard";
import { profile } from "@/data/profile";

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            01 / ABOUT ME
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Full-stack ownership with a product and system mindset.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[var(--text-secondary)]">
              <p>
                I am {profile.name}, a {profile.role} focused on building dependable web products
                across frontend experience, backend architecture, and data systems.
              </p>
              <p>
                I care about production-quality engineering: clear architecture decisions, secure
                defaults, maintainable code, and interfaces that help users move quickly. My
                experience includes building multi-tenant platform workflows, secure APIs, and
                polished product interfaces for real users.
              </p>
              <p>
                I am actively seeking full-time opportunities where I can contribute as a Full
                Stack or Frontend Software Developer, own meaningful features, and grow within a
                strong engineering team.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="editorial-card p-4">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Briefcase className="size-4 text-[var(--accent-primary)]" />
                  <span className="font-mono text-xs tracking-wide">ROLE FOCUS</span>
                </div>
                <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                  Full Stack &amp; Frontend Software Developer
                </p>
              </div>
              <div className="editorial-card p-4">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <MapPin className="size-4 text-[var(--accent-primary)]" />
                  <span className="font-mono text-xs tracking-wide">LOCATION</span>
                </div>
                <p className="mt-3 text-sm font-medium text-[var(--text-primary)]">
                  {profile.location}
                </p>
              </div>
              <div className="editorial-card p-4">
                <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                  <Mail className="size-4 text-[var(--accent-primary)]" />
                  <span className="font-mono text-xs tracking-wide">EMAIL</span>
                </div>
                <p className="mt-3 break-all text-sm font-medium text-[var(--text-primary)]">
                  {profile.email}
                </p>
                <div className="mt-3">
                  <CopyEmailButton
                    email={profile.email}
                    label="Copy"
                    size="sm"
                    className="h-8 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                aria-label="Visit GitHub profile"
              >
                <SiGithub className="size-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                aria-label="Visit LinkedIn profile"
              >
                <FaLinkedin className="size-4" />
                LinkedIn
              </a>
              <ResumeDownloadButton
                href={profile.resumePath}
                label="Download Resume"
                className="h-10 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 lg:pt-6">
            <PortraitCard />
          </div>
        </div>
      </div>
    </section>
  );
}
