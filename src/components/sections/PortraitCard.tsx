"use client";

import { useState } from "react";
import { profile } from "@/data/profile";

export function PortraitCard() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="group relative aspect-4/5 w-full max-w-66 overflow-hidden rounded-2xl border border-(--border-hairline) bg-(--bg-subtle) shadow-[inset_0_1px_2px_rgba(15,23,42,0.08)] transition-[translate,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-(--border-hover) hover:shadow-[0_10px_24px_rgba(15,23,42,0.10),inset_0_1px_2px_rgba(15,23,42,0.08)] active:translate-y-0 dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.4)] dark:hover:border-(--border-hover) dark:hover:shadow-[0_12px_28px_rgba(2,6,23,0.45),inset_0_1px_2px_rgba(0,0,0,0.4)] sm:max-w-74 motion-reduce:hover:translate-y-0 motion-reduce:active:translate-y-0">
      {!imageError ? (
        // eslint-disable-next-line @next/next/no-img-element -- Intentional plain <img> slot for a crisp, controllable portrait frame and fallback.
        <img
          src={profile.portraitPath}
          alt={`${profile.name} portrait`}
          className="h-full w-full object-cover object-top transition-transform duration-300 ease-out group-hover:scale-[1.02] motion-reduce:group-hover:scale-100"
          loading="lazy"
          decoding="async"
          onError={() => setImageError(true)}
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center bg-(--bg-subtle)"
          aria-label="Portrait placeholder"
        >
          <div className="flex flex-col items-center gap-2">
            <div className="flex size-20 items-center justify-center rounded-xl border border-(--accent-edge) bg-(--accent-tint) font-display text-2xl font-bold text-(--accent-primary)">
              KO
            </div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-widest text-(--text-secondary)">
              Portrait photo
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
