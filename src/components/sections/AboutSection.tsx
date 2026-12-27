import { Briefcase, MapPin, Mail } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { SectionHeading } from "@/components/SectionHeading";
import { PortraitCard } from "@/components/sections/PortraitCard";
import { profile } from "@/data/profile";
import { outlineActionClass, primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-canvas) py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="01"
          eyebrow="About me"
          title="I build complete products, from interface to infrastructure."
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-relaxed text-(--text-secondary) sm:text-lg">
              <p>
                I&apos;m Kalidash Odekare, a Full Stack Developer based in Dinajpur,
                Bangladesh. I enjoy turning messy requirements into clear, reliable web
                applications, with attention to both how a product feels and how it
                holds up behind the scenes.
              </p>
              <p>
                My toolkit centers on TypeScript, Next.js, React, Node.js, NestJS, and
                PostgreSQL. I&apos;ve shipped features across frontend apps, multi-tenant
                APIs, background queues, and public SDK packages, most recently at
                AnantNetra Technologies.
              </p>
              <p>
                I&apos;m open to full-time Full Stack and Frontend Software Developer
                roles where I can own features end to end, learn from experienced
                engineers, and contribute to a product that matters.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-[0.9fr_0.95fr_1.65fr]">
              <div className="editorial-card min-w-0 p-5">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <Briefcase className="size-4 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-sm tracking-wide">Role focus</span>
                </div>
                <p className="mt-3 text-base font-semibold leading-snug text-(--text-primary)">
                  Full Stack Developer
                </p>
                <p className="mt-1 text-sm leading-relaxed text-(--text-secondary)">
                  Open to full-time roles
                </p>
              </div>

              <div className="editorial-card min-w-0 p-5">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <MapPin className="size-4 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-sm tracking-wide">Location</span>
                </div>
                <p className="mt-3 text-base font-semibold leading-snug text-(--text-primary)">
                  {profile.location}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-(--text-secondary)">
                  Remote-friendly
                </p>
              </div>

              <div className="editorial-card min-w-0 p-5 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 text-(--text-secondary)">
                  <Mail className="size-4 shrink-0 text-(--accent-primary)" aria-hidden="true" />
                  <span className="font-mono text-sm tracking-wide">Email</span>
                </div>
                <p className="mt-3 break-all text-base font-semibold leading-snug text-(--text-primary)">
                  {profile.email}
                </p>
                <div className="mt-3">
                  <CopyEmailButton
                    email={profile.email}
                    label="Copy"
                    className={cn(outlineActionClass, "h-9 gap-1.5 px-3 text-sm")}
                  />
                </div>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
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

          <div className="lg:col-span-5 lg:pt-2">
            <PortraitCard />
          </div>
        </div>
      </div>
    </section>
  );
}
