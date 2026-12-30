# Architecture & Design Specification — Kalidash Odekare Portfolio

## 1. Project Overview & Goal
- **Project Name:** `kalidash-portfolio`
- **Role Focus:** 100% Job-Focused Full Stack & Frontend Software Developer Portfolio (No freelance/agency pitches).
- **Target Audience:** Engineering Managers, Technical Leads, and Tech Recruiters.
- **Core Objectives:**
  - Deliver an editorial, calm, high-trust visual experience in both **Light Mode** (`Warm Alabaster`) and **Dark Mode** (`Soft Slate`).
  - Surface production engineering ownership (**AnantNetra Technologies — QUANTIQEN SDI**) and flagship system builds (**ChangeRadar**, **QUANTIQEN SDI**, **EventHive**) immediately.
  - Provide interactive system-architecture case study modals, instant email copy, resume PDF download, and an interview inquiry form.

---

## 2. Recommended Tech Stack
| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15+ (App Router)** | Server Components, Static Generation (SSG), SEO Metadata, optimal image loading (`next/image`) |
| **Language** | **TypeScript (Strict Mode)** | End-to-end type safety for project case studies, experience items, tech stack data, and form schemas |
| **Styling** | **Tailwind CSS v4 / v3.4+** | Utility-first styling, CSS variable mapping (`:root` & `.dark`), responsive breakpoints |
| **UI Primitives** | **shadcn/ui** | Accessible `Dialog` (Case Study Modal), `Sheet` (Mobile Drawer), `Button`, `Badge`, `Input`, `Textarea`, `Sonner` (Toast) |
| **Theme Engine** | **`next-themes`** | Zero-flash Light/Dark mode switching with `localStorage` persistence & system preference detection |
| **Icons** | **`lucide-react` + `react-icons`** | `lucide-react` for clean UI/editorial icons; `react-icons/si` (Simple Icons) for authentic brand logos in Tech Stack (Next.js, NestJS, PostgreSQL, Prisma, TypeScript, Docker, Redis) |
| **Typography** | **`next/font/google`** | `Plus Jakarta Sans` (Headings), `Inter` (Body), `JetBrains Mono` (Metadata, Badges, Dates) |
| **Validation & Mail** | **Zod + Resend / Nodemailer** | Type-safe contact form validation & server action / API route email delivery |
| **Blog Content** | **MDX (`@next/mdx`) + `gray-matter` + Zod** | Local `content/blog/*.mdx` stories with validated frontmatter, `remark-gfm`, `rehype-slug`, reading time, TOC, and copyable code blocks |

---

## 3. Design System & Color Tokens

### 3.1 Typography Scale
- **Display / Headings (`--font-display`):** `Plus Jakarta Sans` (`600`, `700`, `800`) — tight tracking (`-0.025em`).
- **Body Copy (`--font-sans`):** `Inter` (`400`, `500`, `600`) — relaxed line-height (`1.625`).
- **Technical Metadata (`--font-mono`):** `JetBrains Mono` (`400`, `500`, `600`) — section indices (`01 / ABOUT ME`), tech pills, status badges.

### 3.2 Dual-Theme Color Palette (CSS Custom Properties)

#### Light Mode — *"Warm Alabaster & Muted Royal Indigo"* (`:root`)
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FBF9F5` | Primary page background (Soft Warm Alabaster) |
| `--bg-surface` | `#FFFFFF` | Elevated cards, navbar drawer, modals |
| `--bg-subtle` | `#F4F1EA` | Tech pills, secondary containers, subtle section bands |
| `--border-hairline` | `#E7E5E4` | `1px` structural borders & grid lines |
| `--border-hover` | `#D6D3D1` | Card & button hover borders |
| `--text-primary` | `#1C1917` | Headings & high-emphasis labels (Warm Charcoal) |
| `--text-secondary` | `#57534E` | Paragraphs & descriptions (Muted Stone) |
| `--accent-primary` | `#1E40AF` | Primary CTAs, active highlights, section indices |
| `--accent-hover` | `#1D4ED8` | Hover state for primary buttons |
| `--accent-tint` | `#EEF2FF` | Soft tint background for featured badges & icon boxes |
| `--accent-edge` | `#C7D2FE` | Border for accent badges |
| `--status-open-bg` | `#F0FDF4` / `#15803D` | *"Open to Full Stack & Frontend Roles"* pill |

#### Dark Mode — *"Soft Slate & Calm Periwinkle"* (`.dark` / `[data-theme="dark"]`)
| Token | Hex / Value | Usage |
| :--- | :--- | :--- |
| `--bg-canvas` | `#0F172A` | Primary dark canvas (Calm Deep Slate) |
| `--bg-surface` | `#1E293B` | Elevated dark cards & modal containers |
| `--bg-subtle` | `#162032` | Tech pills & alternating section bands |
| `--border-hairline` | `#334155` | Crisp `1px` dark slate borders |
| `--border-hover` | `#475569` | Hover border state |
| `--text-primary` | `#F1F5F9` | Primary headings (Soft Off-White) |
| `--text-secondary` | `#94A3B8` | Body & secondary metadata (Muted Slate) |
| `--accent-primary` | `#60A5FA` | Calm Blue/Periwinkle accent |
| `--accent-hover` | `#818CF8` | Hover state |
| `--accent-tint` | `rgba(96, 165, 250, 0.14)` | Accent badge background |
| `--accent-edge` | `rgba(129, 140, 248, 0.35)` | Accent badge border |
| `--status-open-bg` | `rgba(16, 185, 129, 0.12)` / `#6EE7B7` | Availability status badge |

### 3.3 Surface & Layout Rules
- **Shared Container Convention:** Keep `<section>` wrappers full-width for borders/background bands, and centralize inner layout width/spacing with a shared `.page-container` utility (`max-w-7xl` / `80rem`, centered, `px-4 sm:px-6 lg:px-8`). Reuse this container across navbar, sections, and footer instead of repeating width/padding classes.
- **Section Rhythm:** `py-20 sm:py-24` with alternating `bg-canvas` and subtle `bg-subtle/50` bands separated by `1px` `border-hairline`.
- **Card Elevation:** Flat `1px` border (`rounded-2xl`) with ultra-subtle shadow (`0 1px 2px rgba(0,0,0,0.03)`) and smooth `border-color` + `translateY(-1px)` hover feedback—no heavy neon glows.
- **Hero Backdrop:** Soft, low-opacity ambient radial glow (`bg-hero-glow`) using existing accent tokens for a calm, uncluttered canvas in both light and dark modes.

---

## 4. Directory & File Structure (`src/`)

```text
content/
└── blog/
    ├── changeradar-architecture.mdx      # ChangeRadar diffing + queue-backed AI pipeline story
    └── quantiqen-internship-handover.mdx # QUANTIQEN telemetry platform + SDK handover story

src/
├── app/
│   ├── api/
│   │   └── contact/
│   │       └── route.ts              # Server endpoint for recruiter inquiry emails (Resend/SMTP)
│   ├── blog/
│   │   ├── layout.tsx                # Shared BlogShell (smooth scroll + navbar/footer)
│   │   ├── page.tsx                  # /blog archive with client-side tag filtering
│   │   └── [slug]/page.tsx           # /blog/[slug] editorial reader (SSG, TOC, copyable code)
│   ├── globals.css                   # Tailwind imports + Light/Dark CSS variables + blog prose styles
│   ├── layout.tsx                    # Fonts (Plus Jakarta Sans, Inter, JetBrains Mono), ThemeProvider, Toaster
│   └── page.tsx                      # Main single-page portfolio assembling all sections (Blog before Contact)
├── components/
│   ├── blog/
│   │   ├── BlogArchive.tsx           # Tag filter + story grid for /blog
│   │   ├── BlogCard.tsx              # Shared story card (reading time, date, title, excerpt, tags, CTA)
│   │   ├── BlogSection.tsx           # Homepage 06 / Blog and engineering notes section
│   │   ├── BlogShell.tsx             # Pathname-keyed smooth-scroll shell for blog routes
│   │   ├── MdxCodeBlock.tsx          # Copy-to-clipboard code block
│   │   └── TableOfContents.tsx       # Desktop sticky + mobile collapsible TOC with active heading tracking
│   ├── layout/
│   │   ├── Navbar.tsx                # Sticky glass navbar, route-aware links, ThemeToggle, Resume PDF, Mobile Sheet
│   │   ├── ThemeToggle.tsx           # Light / Dark mode toggle button powered by next-themes
│   │   └── Footer.tsx                # Minimalist copyright & smooth back-to-top anchor
│   ├── sections/
│   │   ├── HeroSection.tsx           # Status pill, headline, CTAs, social/copy actions + 3 Hero Highlight Cards
│   │   ├── AboutSection.tsx          # Split layout: Left bio + quick facts + CV download | Right framed portrait card
│   │   ├── ExperienceSection.tsx     # Production internship card (AnantNetra Technologies — QUANTIQEN SDI)
│   │   ├── ProjectsSection.tsx       # 3-col Featured Projects (ChangeRadar, QUANTIQEN SDI, EventHive) + Additional Builds
│   │   ├── TechStackSection.tsx      # 3-col Engineering Matrix with brand/tech icons on every pill
│   │   ├── EducationSection.tsx      # Standalone 2-col Academic Background (B.S.S. Honours & HSC)
│   │   └── ContactSection.tsx        # Left direct email copy & profiles | Right validated inquiry form
│   ├── modals/
│   │   └── ProjectCaseStudyModal.tsx # shadcn Dialog displaying Problem, Architecture, Engineering Decisions & Links
│   ├── ProjectRepoLinks.tsx          # Frontend + optional Backend GitHub repository buttons
│   └── ui/                           # shadcn/ui generated primitives (button, badge, dialog, sheet, input, textarea, sonner)
├── data/
│   ├── profile.ts                    # Personal info, social URLs, resume file path, Hero 3 cards data
│   ├── experience.ts                 # Internship roles, dates, architectural deliverables, production stack
│   ├── projects.ts                   # Featured & additional projects with full modal case-study data, live URL & frontend/backend GitHub repository URLs
│   ├── techStack.ts                  # Categorized stack items mapped to React Icons / Lucide icons
│   └── education.ts                  # Academic credentials
├── lib/
│   ├── blog.ts                       # MDX loading, Zod frontmatter validation, heading extraction, dynamic imports
│   ├── blog-format.ts                # Reading time + publish date formatting
│   ├── utils.ts                      # shadcn `cn()` helper
│   └── validations.ts                # Zod schema for recruiter contact form
├── types/
│   ├── blog.ts                       # BlogPostMeta, BlogHeading, BlogPost interfaces
│   └── portfolio.ts                  # TypeScript interfaces (ProjectItem, ExperienceItem, TechItem, EducationItem)
└── mdx-components.tsx                # Global MDX component mappings (links, tables, code blocks)
```

---

## 5. Section-by-Section Component Architecture

1. **Sticky Glass Navbar (`Navbar.tsx`):**
   - Brand wordmark: `Kalidash.`
   - Navigation anchors: `About`, `Experience`, `Projects`, `Tech Stack`, `Education`, `Blog`, `Contact`.
   - On `/blog` and `/blog/[slug]`, section links resolve to `/#anchor` and `Blog` points to `/blog`.
   - Right actions: `ThemeToggle` (`Light` / `Dark`), `Resume PDF` download button (`/resume/Kalidash_Odekare_Resume.pdf`), and mobile `Sheet` drawer.
2. **Editorial Hero (`HeroSection.tsx`):**
   - Availability badge (`Open to Full Stack & Frontend Roles`).
   - Display headline + concise engineering value proposition.
   - Primary CTA (`View Engineering Projects`), Secondary CTA (`Work Experience`), GitHub, LinkedIn, and one-click `Copy Email` button with toast feedback.
   - **3 Highlight Cards:**
     1. *Best Project:* **ChangeRadar** (Document change intelligence platform — `Nest.js`, `TypeScript`, `PostgreSQL`, `Prisma`, `Next.js`, `Tailwind CSS`, `Shadcn` + `Live Demo` & `Architecture` trigger).
     2. *Core Tech Skills:* Full-Stack Engineering summary & key stack tags.
     3. *Currently Learning:* `System Design`, `AI Agents & Diffing`, `React Native`, `Electron`, `Distributed Queues`.
3. **About Me (`AboutSection.tsx` — Immediately Below Hero):**
   - **Left Column (`lg:col-span-7`):** Engineering narrative, 3 compact highlight cards (`Role Focus`, `Location`, `Email` with copy action), GitHub, LinkedIn, and Resume download button.
   - **Right Column (`lg:col-span-5`):** Framed portrait card (`next/image`) with glass status badge overlay (`Available`).
4. **Work Experience (`ExperienceSection.tsx`):**
   - Top accent hairline bar, role metadata (`Full Stack Developer Intern` at `AnantNetra Technologies Private Limited`, `June 2026 – October 2026`), architectural bullet points (QUANTIQEN SDI, PostgreSQL RLS, EdDSA/JWT, `@quantiqen/sdk` & `quantiqen-sdk-python`), and production stack pills.
5. **Featured Engineering Projects (`ProjectsSection.tsx` + `ProjectCaseStudyModal.tsx`):**
   - **Top 3-Column Grid:**
     1. **ChangeRadar** *(Featured — Document Change Intelligence)*
     2. **QUANTIQEN SDI Platform** *(Production — Multi-Tenant Security SaaS)*
     3. **EventHive Backend System** *(Backend — High-Concurrency API)*
   - **Bottom 3-Column Compact Row (Additional Full-Stack Builds):** `HelpLink`, `Adoptly`, `HealthCare Portal`.
   - Clicking any project's CTA opens `ProjectCaseStudyModal` with structured *Engineering Problem*, *System Architecture*, *Key Engineering Decisions*, *Technologies Used*, *Live Demo*, and separate *Frontend* / *Backend* GitHub repository links (backend optional).
6. **Core Capabilities & Tech Stack (`TechStackSection.tsx`):**
   - 3-column matrix (*Frontend & UI Engineering*, *Backend & Distributed Systems*, *Databases, Auth & DevOps*).
   - Every technology pill renders its corresponding brand/technical icon (`react-icons/si` + `lucide-react`) alongside the label.
7. **Standalone Education (`EducationSection.tsx`):**
   - Clean 2-column cards: **B.S.S. (Honours) in Political Science** (*Pakerhat Govt. College*) and **Higher Secondary Certificate (HSC)**.
8. **Blog & Engineering Notes (`BlogSection.tsx`, `src/app/blog/*`):**
   - Homepage `06 / Blog and engineering notes` section with a responsive 2-column story grid and `View all stories` link to `/blog`.
   - Stories live as local MDX files in `content/blog/*.mdx` with Zod-validated frontmatter (`slug`, `title`, `excerpt`, `publishedAt`, `readingTime`, `tags`, `featured`); adding a file publishes a new story without code changes.
   - `/blog` archive supports client-side tag filtering; `/blog/[slug]` renders an editorial reader with publish date, reading time, table of contents, and copyable code blocks.
   - Story cards show reading time, date, title, summary, topic pills, and a `Read story` link.
9. **Contact Section (`ContactSection.tsx`):**
   - **Left Column:** Direct Email card with one-click copy, GitHub card, LinkedIn card, and Location card.
   - **Right Column:** Validated inquiry form (`Name`, `Work Email`, `Role / Interview Details`) with instant confirmation feedback and API submission.