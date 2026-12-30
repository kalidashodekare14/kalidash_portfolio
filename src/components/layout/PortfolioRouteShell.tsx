"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgressBar } from "@/components/motion/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export function PortfolioRouteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <SmoothScrollProvider key={pathname}>
      <ScrollProgressBar />
      <div id="top" className="min-h-full bg-(--bg-canvas)">
        <Navbar />
        <main className="overflow-x-clip">{children}</main>
        <Footer />
      </div>
    </SmoothScrollProvider>
  );
}
