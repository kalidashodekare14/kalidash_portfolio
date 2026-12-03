"use client";

import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/profile";

export function PortraitCard() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[var(--bg-canvas)]">
          {!imageError ? (
            <Image
              src={profile.portraitPath}
              alt={`${profile.name} portrait`}
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
              onError={() => setImageError(true)}
              priority={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--accent-edge)] bg-[var(--accent-tint)] font-display text-3xl font-bold text-[var(--accent-primary)]">
                KO
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="absolute -bottom-4 left-4 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] shadow-sm backdrop-blur">
        <span className="mr-2 inline-block size-2 rounded-full bg-[var(--status-open-fg)]" aria-hidden="true" />
        Available
      </div>
    </div>
  );
}
