"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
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
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { handleSectionLinkClick } from "@/lib/scroll";
import { outlineActionClass, primaryActionClass } from "@/lib/styles";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Education", href: "#education" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isBlogRoute = pathname === "/blog" || pathname.startsWith("/blog/");

  useEffect(() => {
    if (!isHome) return;

    const updateActiveSection = () => {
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

    const ctx = gsap.context(() => {
      for (const link of navLinks) {
        const section = document.getElementById(link.href.slice(1));
        if (!section) continue;

        ScrollTrigger.create({
          trigger: section,
          start: "top 40%",
          end: "bottom 40%",
          onToggle: updateActiveSection,
          onRefresh: updateActiveSection,
        });
      }

      updateActiveSection();
    });

    return () => ctx.revert();
  }, [isHome]);

  const getNavHref = (href: string) => {
    if (isHome) return href;
    if (href === "#blog" && isBlogRoute) return "/blog";
    return `/${href}`;
  };

  const isNavLinkActive = (href: string) => {
    if (isHome) return activeSection === href.slice(1);
    return href === "#blog" && isBlogRoute;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-(--border-hairline) bg-(--bg-canvas)/85 backdrop-blur-md">
      <nav
        className="page-container flex h-16 items-center justify-between gap-4"
        aria-label="Primary navigation"
      >
        <KalidashLogo />

        <div className="hidden items-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const sectionId = link.href.slice(1);
            const isActive = isNavLinkActive(link.href);

            return (
              <a
                key={link.href}
                href={getNavHref(link.href)}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex min-h-9 items-center rounded-lg px-2 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) xl:px-3 xl:text-sm",
                  isActive
                    ? "bg-(--accent-tint) text-(--accent-primary)"
                    : "text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)",
                )}
                onClick={
                  isHome
                    ? (event) => handleSectionLinkClick(event, sectionId)
                    : undefined
                }
              >
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <ResumeDownloadButton
            href={profile.resumePath}
            label="Resume PDF"
            variant="default"
            className={cn(primaryActionClass, "h-9 gap-1.5 px-3.5 text-[13px]")}
          />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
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
              <Menu className="size-[18px]" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(19rem,86vw)] border-(--border-hairline) bg-(--bg-surface) sm:max-w-sm"
            >
              <SheetHeader className="border-b border-(--border-hairline) p-4 pr-14">
                <SheetTitle className="font-display text-lg font-bold tracking-tight text-(--text-primary)">
                  <KalidashLogo
                    className="text-[24px]"
                    onNavigate={() => setOpen(false)}
                  />
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-0.5 px-3">
                {navLinks.map((link) => {
                  const sectionId = link.href.slice(1);
                  const isActive = isNavLinkActive(link.href);

                  return (
                    <SheetClose
                      key={link.href}
                      render={
                        <a
                          href={getNavHref(link.href)}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "flex min-h-11 items-center rounded-lg px-3.5 py-2.5 text-[15px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)",
                            isActive
                              ? "bg-(--accent-tint) text-(--accent-primary)"
                              : "text-(--text-secondary) hover:bg-(--bg-subtle) hover:text-(--text-primary)",
                          )}
                          onClick={(event) => {
                            if (isHome) {
                              handleSectionLinkClick(event, sectionId, () =>
                                setOpen(false),
                              );
                              return;
                            }
                            setOpen(false);
                          }}
                        />
                      }
                    >
                      {link.label}
                    </SheetClose>
                  );
                })}
              </div>
              <div className="mt-auto flex flex-col gap-3 border-t border-(--border-hairline) p-4">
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
