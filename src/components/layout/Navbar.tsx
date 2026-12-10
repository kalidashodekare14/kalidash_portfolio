"use client";

import { useState } from "react";
import Image from "next/image";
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
import { ResumeDownloadButton } from "@/components/ResumeDownloadButton";
import { profile } from "@/data/profile";
import { handleSectionLinkClick } from "@/lib/scroll";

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

  return (
    <header className="sticky top-0 z-50 border-b border-(--border-hairline) bg-(--bg-canvas)/85 backdrop-blur-md">
      <nav
        className="page-container flex h-16 items-center justify-between"
        aria-label="Primary navigation"
      >
        <a
          href="#top"
          className="inline-flex items-center gap-2 font-display text-xl font-bold tracking-tight text-(--text-primary)"
          aria-label="Kalidash home"
          onClick={(event) => handleSectionLinkClick(event, "top")}
        >
          <Image
            src="/logo.png"
            alt="Kalidash logo"
            width={36}
            height={36}
            className="size-9 rounded-lg object-contain"
            priority
          />
          <span>
            Kalidash<span className="text-(--accent-primary)">.</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
              onClick={(event) => handleSectionLinkClick(event, link.href.slice(1))}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <ThemeToggle />
          <ResumeDownloadButton
            href={profile.resumePath}
            label="Resume PDF"
            size="sm"
            className="h-9 border-(--accent-primary) bg-(--accent-primary) text-white hover:border-(--accent-hover) hover:bg-(--accent-hover) focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-canvas) dark:border-(--accent-primary) dark:bg-(--accent-primary) dark:text-(--bg-canvas) dark:hover:border-(--accent-hover) dark:hover:bg-(--accent-hover)"
          />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-9 border-(--border-hairline) bg-(--bg-surface) text-(--text-primary) hover:border-(--border-hover) hover:bg-(--bg-subtle)"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="border-(--border-hairline) bg-(--bg-surface)"
            >
              <SheetHeader className="border-b border-(--border-hairline) pb-4">
                <SheetTitle className="font-display text-lg font-bold tracking-tight text-(--text-primary)">
                  <span className="inline-flex items-center gap-2">
                    <Image
                      src="/logo.png"
                      alt="Kalidash logo"
                      width={32}
                      height={32}
                      className="size-8 rounded-lg object-contain"
                    />
                    <span>
                      Kalidash<span className="text-(--accent-primary)">.</span>
                    </span>
                  </span>
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <SheetClose
                    key={link.href}
                    render={
                      <a
                        href={link.href}
                        className="rounded-md px-3 py-2.5 text-sm font-medium text-(--text-secondary) transition-colors hover:bg-(--bg-subtle) hover:text-(--text-primary) focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary)"
                        onClick={(event) =>
                          handleSectionLinkClick(event, link.href.slice(1), () => setOpen(false))
                        }
                      />
                    }
                  >
                    {link.label}
                  </SheetClose>
                ))}
              </div>
              <div className="mt-auto flex flex-col gap-3 border-t border-(--border-hairline) p-4">
                <ResumeDownloadButton
                  href={profile.resumePath}
                  label="Resume PDF"
                  className="h-10 border-(--accent-primary) bg-(--accent-primary) text-white hover:border-(--accent-hover) hover:bg-(--accent-hover) focus-visible:ring-2 focus-visible:ring-(--accent-primary) focus-visible:ring-offset-2 focus-visible:ring-offset-(--bg-surface) dark:border-(--accent-primary) dark:bg-(--accent-primary) dark:text-(--bg-canvas) dark:hover:border-(--accent-hover) dark:hover:bg-(--accent-hover)"
                />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
