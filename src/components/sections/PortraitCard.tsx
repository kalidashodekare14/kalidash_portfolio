"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function PortraitCard() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-(--border-hairline) bg-(--bg-subtle) p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] border border-(--border-hairline) bg-(--bg-canvas)">
        {!imageError ? (
          // eslint-disable-next-line @next/next/no-img-element -- Intentional plain <img> slot for a crisp, controllable portrait frame and fallback.
          <img
            src={profile.portraitPath}
            alt={`${profile.name} portrait`}
            className="h-full w-full object-cover"
            loading="lazy"
            decoding="async"
            onError={() => setImageError(true)}
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center bg-(--bg-subtle)"
            aria-label="Portrait placeholder"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-(--accent-edge) bg-(--accent-tint) font-display text-4xl font-bold text-(--accent-primary)">
                KO
              </div>
              <p className="font-mono text-sm tracking-wide text-(--text-secondary)">
                Portrait photo
              </p>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-4 bottom-4">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-(--border-hairline) bg-(--bg-surface)/90 px-4 py-2 text-sm font-medium text-(--text-primary) shadow-sm backdrop-blur-sm sm:text-base">
            <span
              className="inline-block size-2.5 rounded-full bg-(--status-open-fg)"
              aria-hidden="true"
            />
            Available
          </div>
        </div>
      </div>
    </div>
  );
}
