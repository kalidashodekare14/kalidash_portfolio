import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { ContactForm } from "@/components/ContactForm";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { SectionHeading } from "@/components/SectionHeading";
import { profile } from "@/data/profile";
import { compactActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const profileCardClass =
  "editorial-card flex items-center gap-3.5 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)";

const profileIconClass =
  "flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)";

const cardLabelClass =
  "font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-(--text-secondary)";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/40 py-14 sm:py-16 lg:py-20"
    >
      <div className="page-container">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title="Let's talk about the role and your team."
          description="I'm open to full-time Full Stack and Frontend Software Developer roles. Reach out about job opportunities, interviews, or a quick engineering chat."
        />

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-3 lg:col-span-5">
            <div className="editorial-card p-5">
              <div className="flex items-start gap-3.5">
                <div
                  className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)"
                  aria-hidden="true"
                >
                  <Mail className="size-[18px]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className={cardLabelClass}>Direct email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mt-1 block break-all rounded-sm text-base font-semibold text-(--text-primary) underline-offset-4 hover:text-(--accent-primary) hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                    aria-label={`Send email to ${profile.email}`}
                  >
                    {profile.email}
                  </a>
                  <p className="mt-1.5 text-body-sm text-(--text-secondary)">
                    Best for role details, interviews, and quick questions.
                  </p>
                </div>
              </div>
              <div className="mt-4">
                <CopyEmailButton
                  email={profile.email}
                  label="Copy Email"
                  className={cn(compactActionClass, "gap-1.5 px-3")}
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
                <SiGithub className="size-[18px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={cardLabelClass}>GitHub</p>
                <p className="mt-0.5 text-body font-semibold text-(--text-primary)">
                  Code, repositories, and project history
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-(--text-secondary)" aria-hidden="true" />
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={profileCardClass}
              aria-label="Visit LinkedIn profile"
            >
              <div className={profileIconClass} aria-hidden="true">
                <FaLinkedin className="size-[18px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={cardLabelClass}>LinkedIn</p>
                <p className="mt-0.5 text-body font-semibold text-(--text-primary)">
                  Connect professionally
                </p>
              </div>
              <ArrowUpRight className="size-4 shrink-0 text-(--text-secondary)" aria-hidden="true" />
            </a>

            <div className={profileCardClass}>
              <div className={profileIconClass} aria-hidden="true">
                <MapPin className="size-[18px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className={cardLabelClass}>Location</p>
                <p className="mt-0.5 text-body font-semibold text-(--text-primary)">
                  {profile.location}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-card p-5 sm:p-6 lg:p-7">
              <h3 className="font-display text-lg font-bold tracking-[-0.015em] text-(--text-primary) sm:text-xl">
                Send an inquiry
              </h3>
              <p className="mt-2 max-w-lg text-body-sm text-(--text-secondary)">
                Share the role, team, or interview details and I&apos;ll reply as soon as I
                can.
              </p>
              <div className="mt-5">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
