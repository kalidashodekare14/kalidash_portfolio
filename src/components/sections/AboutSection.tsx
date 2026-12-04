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
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-20 sm:py-24"
    >
      <div className="page-container">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            01 / ABOUT ME
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
              Production-minded full-stack developer with end-to-end ownership.
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-(--text-secondary)">
              <p>
                I&apos;m Kalidash Odekare, a Full Stack Developer specializing in building
                end-to-end web applications with Next.js, TypeScript, Node.js/NestJS, and
                PostgreSQL. From responsive user interfaces to multi-tenant APIs and secure data
                layers, I focus on shipping reliable, maintainable software.
              </p>
              <p>
                Having delivered production platforms and developer SDKs in real-world engineering
                environments, I bring strong ownership, clean architecture habits, and fast
                execution—and I&apos;m currently open to full-time Full Stack or Frontend Software
                Developer roles.
              </p>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.45fr]">
              <div className="editorial-card min-w-0 p-4">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <Briefcase className="size-4 text-(--accent-primary)" />
                  <span className="font-mono text-xs tracking-wide">ROLE FOCUS</span>
                </div>
                <p className="mt-3 text-sm font-medium leading-snug text-(--text-primary)">
                  Full Stack Developer
                </p>
              </div>
              <div className="editorial-card min-w-0 p-4">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <MapPin className="size-4 text-(--accent-primary)" />
                  <span className="font-mono text-xs tracking-wide">LOCATION</span>
                </div>
                <p className="mt-3 text-sm font-medium leading-snug text-(--text-primary)">
                  {profile.location}
                </p>
              </div>
              <div className="editorial-card min-w-0 p-4 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <Mail className="size-4 text-(--accent-primary)" />
                  <span className="font-mono text-xs tracking-wide">EMAIL</span>
                </div>
                <div className="mt-3">
                  <p className="text-[13px] font-medium leading-snug tracking-[-0.01em] text-(--text-primary) sm:text-sm sm:tracking-normal sm:whitespace-nowrap">
                    {profile.email}
                  </p>
                  {/* <CopyEmailButton
                    email={profile.email}
                    label="Copy"
                    size="sm"
                    className="h-8 shrink-0 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                  /> */}
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-(--border-hairline) bg-(--bg-surface) px-4 text-sm font-medium text-(--text-primary) transition-colors hover:border-(--border-hover) hover:bg-(--bg-subtle) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                aria-label="Visit GitHub profile"
              >
                <SiGithub className="size-4" />
                GitHub
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-(--border-hairline) bg-(--bg-surface) px-4 text-sm font-medium text-(--text-primary) transition-colors hover:border-(--border-hover) hover:bg-(--bg-subtle) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                aria-label="Visit LinkedIn profile"
              >
                <FaLinkedin className="size-4" />
                LinkedIn
              </a>
              <ResumeDownloadButton
                href={profile.resumePath}
                label="Download Resume"
                variant="default"
                className="h-10 border border-transparent bg-(--accent-primary) px-4 text-white shadow-sm hover:bg-(--accent-hover)"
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
