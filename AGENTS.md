# AGENT.md — Strict Implementation Rules & Design Contract

This repository is **Kalidash Odekare's** 100% job-focused Full Stack & Frontend Software Developer portfolio built with **Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, `next-themes`, `lucide-react`, and `react-icons`**.

Before writing or modifying any code, **you MUST read `ARCHITECTURE.md` and `TASKS.md`** and obey every rule in this document without deviation.

---

## 1. Non-Negotiable Visual & Structural Rules

1. **DO NOT Invent New Colors or Gradients:**
   - Do **NOT** use neon glows, purple/pink gradients, harsh `#000000` black, or default shadcn zinc/blue overrides.
   - Use **ONLY** the exact CSS variables defined in `ARCHITECTURE.md`:
     - **Light Mode (`:root` — Warm Alabaster & Muted Royal Indigo):**
       - `--bg-canvas`: `#FBF9F5`
       - `--bg-surface`: `#FFFFFF`
       - `--bg-subtle`: `#F4F1EA`
       - `--border-hairline`: `#E7E5E4` | `--border-hover`: `#D6D3D1`
       - `--text-primary`: `#1C1917` | `--text-secondary`: `#57534E`
       - `--accent-primary`: `#1E40AF` | `--accent-hover`: `#1D4ED8`
       - `--accent-tint`: `#EEF2FF` | `--accent-edge`: `#C7D2FE`
     - **Dark Mode (`.dark` — Soft Slate & Calm Periwinkle):**
       - `--bg-canvas`: `#0F172A`
       - `--bg-surface`: `#1E293B`
       - `--bg-subtle`: `#162032`
       - `--border-hairline`: `#334155` | `--border-hover`: `#475569`
       - `--text-primary`: `#F1F5F9` | `--text-secondary`: `#94A3B8`
       - `--accent-primary`: `#60A5FA` | `--accent-hover`: `#818CF8`
       - `--accent-tint`: `rgba(96, 165, 250, 0.14)` | `--accent-edge`: `rgba(129, 140, 248, 0.35)`

2. **DO NOT Reorder or Merge Sections:**
   Keep the exact 8-section vertical flow from top to bottom:
   1. **Navbar** (`Navbar.tsx`) — Sticky glass header with `Kalidash.` wordmark, links (`About`, `Experience`, `Projects`, `Tech Stack`, `Education`, `Contact`), `Light/Dark` toggle, `Resume PDF` button, and mobile `Sheet` drawer.
   2. **Hero** (`HeroSection.tsx`) — Subtle `40px × 40px` hairline grid background (`bg-editorial-grid`), availability status pill (`Open to Full Stack & Frontend Roles`), headline, value proposition, CTAs, GitHub/LinkedIn/Copy Email actions, and the **exact 3 Hero Highlight Cards**:
      - **Card 1 (Best Project):** `ChangeRadar` (Document change intelligence platform — `Nest.js`, `TypeScript`, `PostgreSQL`, `Prisma`, `Next.js`, `Tailwind CSS`, `Shadcn` + `Live Demo` & `Architecture` buttons).
      - **Card 2 (Core Tech Skills):** Full-Stack Engineering summary + key stack badges.
      - **Card 3 (Currently Learning):** `System Design`, `AI Agents & Diffing`, `React Native`, `Electron`, `Distributed Queues`.
   3. **About Me** (`AboutSection.tsx`) — Positioned **immediately below the Hero section**. Split layout: Left column (`lg:col-span-7`) with engineering bio, 3 compact highlight cards (`Role Focus`, `Location`, `Email` with copy button), GitHub/LinkedIn/Resume buttons; Right column (`lg:col-span-5`) with framed portrait card and glass `Available` status badge.
   4. **Work Experience** (`ExperienceSection.tsx`) — Production internship at **AnantNetra Technologies Private Limited** (`June 2026 – October 2026`) detailing QUANTIQEN SDI, PostgreSQL RLS, EdDSA/JWT, `@quantiqen/sdk`, `quantiqen-sdk-python`, and `anantnetra.com`.
   5. **Featured Engineering Projects** (`ProjectsSection.tsx` + `ProjectCaseStudyModal.tsx`) — 3-column primary grid (**ChangeRadar**, **QUANTIQEN SDI Platform**, **EventHive Backend System**) + 3-column *Additional Full-Stack Builds* row (**HelpLink**, **Adoptly**, **HealthCare Portal**). Every project opens `ProjectCaseStudyModal`.
   6. **Core Capabilities & Tech Stack** (`TechStackSection.tsx`) — 3-column matrix (*Frontend & UI Engineering*, *Backend & Distributed Systems*, *Databases, Auth & DevOps*) where **every technology pill includes a visible icon** (`react-icons/si` + `lucide-react`).
   7. **Education** (`EducationSection.tsx`) — **Standalone** 2-column section (*B.S.S. (Honours) in Political Science — Pakerhat Govt. College* and *Higher Secondary Certificate (HSC)*). **Do NOT merge About Me into this section.**
   8. **Contact & Footer** (`ContactSection.tsx` + `Footer.tsx`) — Left direct email copy + GitHub + LinkedIn + Location; Right validated interview inquiry form; Footer with `© 2026 Kalidash Odekare` and `Back to top`.

3. **100% Job-Focused Tone (Zero Freelance Language):**
   - Never add a "Services", "Pricing", "Hire Me for Freelance", or "Client Packages" section.
   - Keep all copy focused on full-time **Full Stack / Frontend Software Developer** roles, production ownership, and system architecture.

---

## 2. Coding & Component Standards

- **TypeScript Strictness:** No `any` types. All data in `src/data/*.ts` must strictly satisfy interfaces in `src/types/portfolio.ts`.
- **Server vs. Client Components:**
  - Keep `src/app/page.tsx` and static sections as **Server Components** wherever possible.
  - Isolate `'use client'` only to interactive components (`ThemeToggle`, `Navbar` mobile drawer, `CopyEmailButton`, `ProjectCaseStudyModal`, `ContactForm`).
- **Hydration Safety:** When rendering theme-dependent icons/labels in `ThemeToggle.tsx`, guard with a `mounted` state (`useEffect`) so SSR and initial client render never trigger a hydration mismatch.
- **Icons Rule:**
  - Use `react-icons/si` for brand technology logos inside `TechStackSection.tsx` (`SiTypescript`, `SiNextdotjs`, `SiReact`, `SiJavascript`, `SiTailwindcss`, `SiShadcnui`, `SiRedux`, `SiReactquery`, `SiNodedotjs`, `SiNestjs`, `SiExpress`, `SiRedis`, `SiPostgresql`, `SiPrisma`, `SiMongodb`, `SiDocker`, `SiGit`, `SiVercel`) and `lucide-react` for UI/editorial icons and any stack items without a Simple Icon.
- **Accessibility:**
  - All interactive buttons and icon links must have clear `aria-label` attributes.
  - Maintain `1px` hairline borders (`border-[var(--border-hairline)]`) and focus-visible rings across both Light and Dark modes.

---

## 3. Execution Workflow

1. Work strictly in order from **Phase 1 → Phase 7** in `TASKS.md`.
2. After completing each phase, check off the completed task (`[x]`) in `TASKS.md` and run `npm run build` / `npm run lint` to verify zero TypeScript or Tailwind errors before moving to the next phase.
3. If an asset (`public/images/kalidash-portrait.jpg` or `public/resume/Kalidash_Odekare_Resume.pdf`) is not yet added by the user, provide a clean graceful fallback (`KO` monogram badge in `AboutSection` and toast notification on Resume download) so the app builds and runs without broken images or 404 errors.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
