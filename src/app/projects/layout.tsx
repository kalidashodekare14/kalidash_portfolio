import type { ReactNode } from "react";
import { PortfolioRouteShell } from "@/components/layout/PortfolioRouteShell";

export default function ProjectsLayout({ children }: { children: ReactNode }) {
  return <PortfolioRouteShell>{children}</PortfolioRouteShell>;
}
