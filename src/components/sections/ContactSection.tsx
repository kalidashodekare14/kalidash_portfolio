import { Mail, MapPin } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/data/profile";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="scroll-mt-24 border-b border-(--border-hairline) bg-(--bg-subtle)/35 py-20 sm:py-24"
    >
      <div className="page-container">
        <div className="mb-10">
          <p className="font-mono text-sm tracking-[0.08em] text-(--accent-primary)">
            06 / CONTACT
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-(--text-primary) sm:text-4xl">
            Let’s build something valuable together
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-(--text-secondary)">
            Open to full-time Full Stack and Frontend Software Developer roles. Reach out regarding job opportunities, technical interviews, or engineering discussions.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="editorial-card p-5">
              <div className="flex items-start gap-4">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) text-(--accent-primary)">
                  <Mail className="size-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">DIRECT EMAIL</p>
                  <p className="mt-2 break-all text-sm font-medium text-(--text-primary) sm:text-base">
                    {profile.email}
                  </p>
                  <div className="mt-3">
                    <CopyEmailButton
                      email={profile.email}
                      label="Copy Email"
                      className="h-9 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                    />
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/+8801776046270"
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card flex items-center gap-4 p-5 transition-colors hover:border-(--border-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              aria-label="Chat on WhatsApp"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)">
                <FaWhatsapp className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">WHATSAPP</p>
                <p className="mt-1 text-sm font-medium text-(--text-primary) sm:text-base">
                  Direct chat (+880 1776-046270)
                </p>
              </div>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card flex items-center gap-4 p-5 transition-colors hover:border-(--border-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              aria-label="Visit GitHub profile"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)">
                <SiGithub className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">GITHUB</p>
                <p className="mt-1 text-sm font-medium text-(--text-primary) sm:text-base">View code and projects</p>
              </div>
            </a>

            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-card flex items-center gap-4 p-5 transition-colors hover:border-(--border-hover) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              aria-label="Visit LinkedIn profile"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)">
                <FaLinkedin className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">LINKEDIN</p>
                <p className="mt-1 text-sm font-medium text-(--text-primary) sm:text-base">Connect professionally</p>
              </div>
            </a>

            <div className="editorial-card flex items-center gap-4 p-5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-(--border-hairline) bg-(--bg-subtle) text-(--text-primary)">
                <MapPin className="size-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.08em] text-(--text-secondary)">LOCATION</p>
                <p className="mt-1 text-sm font-medium text-(--text-primary) sm:text-base">{profile.location}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="editorial-card p-6 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-(--text-primary)">
                Send an inquiry
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-(--text-secondary)">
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
