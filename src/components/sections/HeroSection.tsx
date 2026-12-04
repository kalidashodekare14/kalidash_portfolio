import { ArrowRight, Briefcase, ExternalLink } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import { CaseStudyTrigger } from "@/components/CaseStudyTrigger";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { heroHighlightCards, profile } from "@/data/profile";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-(--border-hairline) bg-(--bg-canvas)"
    >
      <div className="bg-hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="page-container relative py-20 sm:py-24 lg:py-28">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--accent-edge) bg-(--accent-tint) px-3 py-1 text-xs font-medium text-(--accent-primary)">
            <span
              className="size-2 rounded-full bg-(--status-open-fg)"
              aria-hidden="true"
            />
            <span className="font-mono tracking-wide">{profile.availabilityLabel}</span>
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-(--text-primary) sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-(--accent-primary) sm:text-3xl lg:text-4xl">
            Full Stack Developer
          </p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-(--text-secondary) sm:text-lg">
            {profile.valueProposition}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Button
                className="h-11 gap-2 bg-(--accent-primary) px-5 text-white hover:bg-(--accent-hover)"
                render={<a href="#projects" aria-label="View engineering projects" />}
              >
                View Engineering Projects
                <ArrowRight className="size-4" />
              </Button>
              <Button
                variant="outline"
                className="h-11 gap-2 border-(--border-hairline) bg-(--bg-surface) px-5 text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                render={<a href="#experience" aria-label="View work experience" />}
              >
                <Briefcase className="size-4" />
                Work Experience
              </Button>
            </div>

            <div className="hidden h-6 w-px bg-(--border-hairline) md:block" aria-hidden="true" />

            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-2 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)"
                render={
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit GitHub profile"
                  />
                }
              >
                <SiGithub className="size-4" />
                GitHub
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-9 gap-2 text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)"
                render={
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Visit LinkedIn profile"
                  />
                }
              >
                <FaLinkedin className="size-4" />
                LinkedIn
              </Button>
              <CopyEmailButton
                email={profile.email}
                className="h-9 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {heroHighlightCards.map((card) => (
            <article
              key={card.id}
              className="editorial-card flex h-full flex-col p-6 lg:p-7"
            >
              <p className="font-mono text-xs tracking-[0.08em] text-(--accent-primary)">
                {card.eyebrow.toUpperCase()}
              </p>
              <h2 className="mt-3 font-display text-xl font-semibold tracking-tight text-(--text-primary)">
                {card.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-(--text-secondary)">
                {card.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {card.tags.map((tag) => {
                  const Icon = tag.icon;
                  return (
                    <span
                      key={tag.name}
                      className="inline-flex items-center gap-1.5 rounded-md border border-(--accent-edge) bg-(--accent-tint) px-2.5 py-1.5 text-xs font-medium text-(--text-primary)"
                    >
                      <Icon
                        className="size-3.5 shrink-0 text-(--accent-primary)"
                        aria-hidden="true"
                      />
                      <span>{tag.name}</span>
                    </span>
                  );
                })}
              </div>
              {(card.primaryAction || card.secondaryAction) && (
                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  {card.primaryAction ? (
                    <Button
                      size="sm"
                      className="h-8 gap-1.5 bg-(--accent-primary) text-white hover:bg-(--accent-hover)"
                      render={
                        <a
                          href={card.primaryAction.href}
                          target={card.primaryAction.external ? "_blank" : undefined}
                          rel={card.primaryAction.external ? "noopener noreferrer" : undefined}
                          aria-label={`${card.primaryAction.label} for ${card.title}`}
                        />
                      }
                    >
                      {card.primaryAction.label}
                      <ExternalLink className="size-3.5" />
                    </Button>
                  ) : null}
                  {card.secondaryAction ? (
                    card.secondaryAction.action === "architecture" ? (
                      <CaseStudyTrigger
                        projectId="changeradar"
                        label={card.secondaryAction.label}
                        className="h-8 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                      />
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        className="h-8 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                        render={
                          <a
                            href={card.secondaryAction.href ?? "#projects"}
                            aria-label={`${card.secondaryAction.label} for ${card.title}`}
                          />
                        }
                      >
                        {card.secondaryAction.label}
                      </Button>
                    )
                  ) : null}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
