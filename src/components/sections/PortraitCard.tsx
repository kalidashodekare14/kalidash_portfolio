"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function PortraitCard() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] sm:p-3">
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-(--border-hairline) bg-(--bg-canvas)">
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
            <div className="flex flex-col items-center gap-2.5">
              <div className="flex h-24 w-24 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) font-display text-3xl font-bold text-(--accent-primary)">
                KO
              </div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-(--text-secondary)">
                Portrait photo
              </p>
            </div>
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-4 bottom-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-(--border-hairline) bg-(--bg-surface)/90 px-3 py-1.5 text-[13px] font-medium leading-none text-(--text-primary) shadow-sm backdrop-blur-sm">
            <span
              className="inline-block size-1.5 rounded-full bg-(--status-open-fg)"
              aria-hidden="true"
            />
            Available
          </div>
        </div>
      </div>
    </div>
  );
}
