import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { outlineActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const profileCardClass =
  "editorial-card flex items-center gap-4 p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)";

const profileIconClass =
  "flex size-12 shrink-0 items-center justify-center rounded-xl border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-20 sm:py-24"
    >
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's build something valuable together."
          description="I'm open to full-time Full Stack and Frontend Software Developer roles. Reach out about job opportunities, interviews, or engineering conversations."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-4 lg:col-span-5">
            <div className="editorial-card p-6">
              <div className="flex items-start gap-4">
                <div
                  className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                  aria-hidden="true"
                >
                  <Mail className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-sm tracking-wide text-(--text-secondary)">
                    Direct email
                  </p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block break-all rounded-sm text-lg font-semibold text-(--text-primary) underline-offset-4 hover:text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) sm:text-xl"
                    aria-label={`Send email to ${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  <p className="mt-2 text-base leading-relaxed text-(--text-secondary)">
                    Best for role details, interviews, and quick questions.
                  </p>
                </div>
              </div>
              <div className="mt-5">
                <CopyEmailButton
                  email={profile.email}
                  label="Copy Email"
                  className={cn(outlineActionClass, "h-10 gap-2 px-4 text-sm sm:text-base")}
                />
              </div>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={profileCardClass}
              aria-label="Visit GitHub profile"
            >
              <div className={profileIconClass} aria-hidden="true">
                <SiGithub className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-sm tracking-wide text-(--text-secondary)">GitHub</p>
                <p className="mt-1 text-base font-semibold text-(--text-primary) sm:text-lg">
                  Code, repositories, and project history
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-(--text-secondary)" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={profileCardClass}
              aria-label="Visit LinkedIn profile"
            >
              <div className={profileIconClass} aria-hidden="true">
                <FaLinkedin className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-sm tracking-wide text-(--text-secondary)">LinkedIn</p>
                <p className="mt-1 text-base font-semibold text-(--text-primary) sm:text-lg">
                  Connect professionally
                </p>
              </div>
              <ArrowUpRight className="size-5 shrink-0 text-(--text-secondary)" aria-hidden="true" />
            </a>

            <div className={profileCardClass}>
              <div className={profileIconClass} aria-hidden="true">
                <MapPin className="size-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-mono text-sm tracking-wide text-(--text-secondary)">Location</p>
                <p className="mt-1 text-base font-semibold text-(--text-primary) sm:text-lg">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8 lg:p-9">
              <h3 className="font-display text-2xl font-bold tracking-tight text-(--text-primary) sm:text-[1.75rem]">
                Send an inquiry
              </h3>
              <p className="mt-2.5 max-w-xl text-base leading-relaxed text-(--text-secondary)">
                Share the role, team, or interview details and I&apos;ll reply as soon as I
                can.
              </p>
              <div className="mt-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
