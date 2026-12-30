import { Briefcase, MapPin, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { SectionHeading } from "@/components/SectionHeading";
import { PortraitCard } from "@/components/sections/PortraitCard";
import { profile } from "@/data/profile";
import { compactActionClass, outlineActionClass, primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-7">
            <SectionHeading
              index="01"
              eyebrow="About me"
              title="Full Stack Developer"
              className="mb-6 sm:mb-7"
            />

            <div data-reveal="left" suppressHydrationWarning className="space-y-4 text-body text-(--text-secondary)">
              <p>
                I am Kalidash Odekare, a Full Stack Developer focused on building end-to-end web apps with Next.js, TypeScript, Node.js, NestJS, and PostgreSQL. I work across the whole stack, from clean UIs to multi-tenant APIs and secure databases, aiming for code that is easy to maintain and ship.
              </p>
              <p>
                I have spent real time building production web apps and SaaS products, so I care about clear architecture, taking ownership, and moving fast without cutting corners. Right now, I am looking for full-time Full Stack or Frontend Software Developer roles.
              </p>
            </div>

            <div
              data-reveal-group="left"
              className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.1fr_1.1fr_1.45fr]"
            >
              <div data-reveal-item suppressHydrationWarning className="about-card min-w-0 p-4">
                <div className="flex items-center gap-1.5 text-(--text-secondary)">
                  <Briefcase className="size-3.5 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest">
                    Role focus
                  </span>
                </div>
                <p className="mt-2 text-body font-semibold leading-snug text-(--text-primary)">
                  Full Stack Developer
                </p>
              </div>

              <div data-reveal-item suppressHydrationWarning className="about-card min-w-0 p-4">
                <div className="flex items-center gap-1.5 text-(--text-secondary)">
                  <MapPin className="size-3.5 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest">
                    Location
                  </span>
                </div>
                <p className="mt-2 text-body font-semibold leading-snug text-(--text-primary)">
                  {profile.location}
                </p>
              </div>

              <div
                data-reveal-item
                suppressHydrationWarning
                className="about-card min-w-0 p-4 sm:col-span-2 lg:col-span-1"
              >
                <div className="flex items-center gap-1.5 text-(--text-secondary)">
                  <Mail className="size-3.5 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-[11px] font-medium uppercase tracking-widest">
                    Email
                  </span>
                </div>
                <p className="mt-2 break-all text-body font-semibold leading-snug text-(--text-primary)">
                  {profile.email}
                </p>
                <div className="mt-2.5">
                  <CopyEmailButton
                    email={profile.email}
                    label="Copy"
                    className={cn(compactActionClass, "h-8 gap-1.5 px-2.5 text-xs")}
                  />
                </div>
              </div>
            </div>

            <div data-reveal="left" suppressHydrationWarning className="mt-7 flex flex-wrap items-center gap-2.5">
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
              <ResumeDownloadButton
                href={profile.resumePath}
                label="Download Resume"
                variant="default"
                className={primaryActionClass}
              />
            </div>
          </div>

          <div
            data-reveal="right"
            suppressHydrationWarning
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <PortraitCard />
          </div>
        </div>
      </div>
    </section>
  );
}
