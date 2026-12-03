import { Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/35 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-[var(--accent-primary)]">
            06 / CONTACT
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Let’s build something valuable together
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
            Open to full-time Full Stack and Frontend Software Developer roles. Reach out for
            interviews, engineering discussions, or role opportunities.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="editorial-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-edge)] bg-[var(--accent-tint)] text-[var(--accent-primary)]">
                  <Mail className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)]">DIRECT EMAIL</p>
                  <p className="mt-2 break-all text-sm font-medium text-[var(--text-primary)] sm:text-base">
                    {profile.email}
                  </p>
                  <div className="mt-3">
                    <CopyEmailButton
                      email={profile.email}
                      label="Copy Email"
                      className="h-9 border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)] hover:bg-[var(--bg-subtle)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card flex items-center gap-4 p-5 transition-colors hover:border-[var(--border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              aria-label="Visit GitHub profile"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                <SiGithub className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)]">GITHUB</p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)] sm:text-base">View code and projects</p>
              </div>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card flex items-center gap-4 p-5 transition-colors hover:border-[var(--border-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              aria-label="Visit LinkedIn profile"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                <FaLinkedin className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)]">LINKEDIN</p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)] sm:text-base">Connect professionally</p>
              </div>
            </a>

            <div className="editorial-card flex items-center gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)]">
                <MapPin className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-[var(--text-secondary)]">LOCATION</p>
                <p className="mt-1 text-sm font-medium text-[var(--text-primary)] sm:text-base">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--text-primary)]">
                Send an inquiry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                Share role or interview details and I’ll respond as soon as possible.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
