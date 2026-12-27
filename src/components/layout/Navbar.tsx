"use client";

import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { KalidashLogo } from "@/components/layout/KalidashLogo";
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { profile } from "@/data/profile";
import { handleSectionLinkClick } from "@/lib/scroll";
import { outlineActionClass, primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const marker = window.innerHeight * 0.4;
      let current = "";

      for (const link of navLinks) {
        const section = document.getElementById(link.href.slice(1));
        if (!section) continue;

        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) {
          current = link.href.slice(1);
          break;
        }
      }

      setActiveSection((previous) => (previous === current ? previous : current));
    };

    const scheduleUpdate = () => {
      if (frame === 0) {
        frame = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frame !== 0) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-(--border-hairline) bg-(--bg-canvas)/85 backdrop-blur-md">
      <nav
        className="page-container flex h-16 items-center justify-between gap-4 lg:h-[72px]"
        aria-label="Primary navigation"
      >
        <KalidashLogo />

        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-10 items-center rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) xl:px-3.5 xl:text-[0.9375rem]",
                  isActive
                    ? "bg-(--accent-tint) text-(--accent-primary)"
                    : "text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)",
                )}
                onClick={(event) => handleSectionLinkClick(event, sectionId)}
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          <ThemeToggle />
          <ResumeDownloadButton
            href={profile.resumePath}
            label="Resume PDF"
            variant="default"
            className={cn(primaryActionClass, "h-10 gap-2 px-4 text-sm font-semibold")}
          />
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className={cn(outlineActionClass, "size-10 px-0")}
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(20rem,88vw)] border-(--border-hairline) bg-(--bg-surface) sm:max-w-sm"
            >
              <SheetHeader className="border-b border-(--border-hairline) p-5 pr-14">
                <SheetTitle className="font-display text-lg font-bold tracking-tight text-(--text-primary)">
                  <KalidashLogo
                    className="text-[26px]"
                    onNavigate={() => setOpen(false)}
                  />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => {
                  const sectionId = link.href.slice(1);
                  const isActive = activeSection === sectionId;

                  return (
                    <SheetClose
                      key={link.href}
                      render={
                        <a
                          href={link.href}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex min-h-12 items-center rounded-xl px-4 py-3 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)",
                            isActive
                              ? "bg-(--accent-tint) text-(--accent-primary)"
                              : "text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)",
                          )}
                          onClick={(event) =>
                            handleSectionLinkClick(event, sectionId, () => setOpen(false))
                          }
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  );
                })}
              </div>
              <div className="mt-auto flex flex-col gap-3 border-t border-(--border-hairline) p-5">
                <ResumeDownloadButton
                  href={profile.resumePath}
                  label="Resume PDF"
                  variant="default"
                  className={cn(primaryActionClass, "w-full")}
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
