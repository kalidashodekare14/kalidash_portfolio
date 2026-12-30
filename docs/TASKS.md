# Development Roadmap & Phase Tasks — Kalidash Portfolio

**Tech Stack:** Next.js (App Router) • TypeScript • Tailwind CSS • shadcn/ui • `next-themes` • `lucide-react` & `react-icons`

---

## Phase 1: Project Initialization & Core Dependencies
- [x] **1.1 Bootstrap Next.js App:**
  - Run `npx create-next-app@latest kalidash-portfolio --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"`
- [x] **1.2 Install Icon, Theme & Validation Libraries:**
  - Run `npm install next-themes lucide-react react-icons zod`
- [x] **1.3 Initialize shadcn/ui & Required Primitives:**
  - Run `npx shadcn@latest init` (select `New York` style, `Stone` base color, CSS variables = `yes`)
  - Add components: `npx shadcn@latest add button badge dialog sheet input textarea sonner`
- [x] **1.4 Organize Folder Structure:**
  - Create `src/types`, `src/data`, `src/components/layout`, `src/components/sections`, `src/components/modals`, and `public/images` + `public/resume`.

---

## Phase 2: Design Tokens, Typography & Light/Dark Theme Setup
- [x] **2.1 Configure Google Fonts (`src/app/layout.tsx`):**
  - Load `Plus Jakarta Sans` (`--font-display`), `Inter` (`--font-sans`), and `JetBrains Mono` (`--font-mono`) via `next/font/google`.
- [x] **2.2 Define Light & Dark CSS Variables (`src/app/globals.css`):**
  - Implement `:root` tokens for **Warm Alabaster Light Mode** (`#FBF9F5` canvas, `#FFFFFF` surface, `#F4F1EA` subtle, `#E7E5E4` border, `#1C1917` primary text, `#1E40AF` indigo accent).
  - Implement `.dark` tokens for **Soft Slate Dark Mode** (`#0F172A` canvas, `#1E293B` surface, `#162032` subtle, `#334155` border, `#F1F5F9` primary text, `#60A5FA` calm blue accent).
  - Add `.bg-hero-glow` (soft ambient radial glow using accent tokens), `.page-container` (shared `max-w-7xl` layout container with responsive horizontal padding), and `.editorial-card` utility classes.
- [x] **2.3 Configure Theme Provider & Toast Notifications (`src/app/layout.tsx`):**
  - Wrap app in `ThemeProvider` (`attribute="class"`, `defaultTheme="system"`, `enableSystem`) and mount `<Toaster />` from `sonner`.

---

## Phase 3: Strongly-Typed Data Layer (`src/types` & `src/data`)
- [x] **3.1 Define TypeScript Interfaces (`src/types/portfolio.ts`):**
  - Create interfaces for `HeroHighlightCard`, `ExperienceItem`, `ProjectItem`, `TechCategory`, `TechItem`, and `EducationItem`.
- [x] **3.2 Populate Structured Content Files (`src/data/`):**
  - `profile.ts`: Name, headline, bio paragraphs, email (`kalidashodekare14@gmail.com`), location (`Dinajpur, Bangladesh`), GitHub/LinkedIn URLs, portrait image path, resume PDF path, and the **3 Hero Highlight Cards** (*ChangeRadar*, *Core Tech Skills*, *Currently Learning*).
  - `experience.ts`: **AnantNetra Technologies Private Limited** (`June 2026 – October 2026`) internship details, deliverables (QUANTIQEN SDI, PostgreSQL RLS, EdDSA/JWT, `@quantiqen/sdk`, `quantiqen-sdk-python`), and production stack tags.
  - `projects.ts`:
    - Featured: **ChangeRadar** (with Live Demo URL & full stack: `Nest.js`, `TypeScript`, `PostgreSQL`, `Prisma`, `Next.js`, `Tailwind CSS`, `Shadcn`), **QUANTIQEN SDI Platform**, and **EventHive Backend System**.
    - Additional: **HelpLink**, **Adoptly**, and **HealthCare Clinic Portal**.
  - `techStack.ts`: Map every skill across the 3 columns to its brand icon from `react-icons/si` (`SiNextdotjs`, `SiReact`, `SiTypescript`, `SiNestjs`, `SiNodedotjs`, `SiPostgresql`, `SiPrisma`, `SiMongodb`, `SiRedis`, `SiDocker`, `SiTailwindcss`, etc.) with `lucide-react` fallbacks.
  - `education.ts`: **B.S.S. (Honours) in Political Science** (*Pakerhat Govt. College*) and **Higher Secondary Certificate (HSC)**.

---

## Phase 4: Navigation, Hero & About Sections
- [x] **4.1 Build Sticky Glass Navbar (`src/components/layout/Navbar.tsx` & `ThemeToggle.tsx`):**
  - Implement `Kalidash.` wordmark, desktop section links (`About`, `Experience`, `Projects`, `Tech Stack`, `Education`, `Contact`), `Light/Dark` toggle button, `Resume PDF` button, and responsive mobile `Sheet` menu.
- [x] **4.2 Build Editorial Hero Section (`src/components/sections/HeroSection.tsx`):**
  - Implement availability status pill, display headline, value proposition, `View Engineering Projects` & `Work Experience` CTAs, GitHub/LinkedIn icon links, and one-click `Copy Email` button with toast feedback.
  - Render the **3 Hero Cards**:
    1. *Best Project:* **ChangeRadar** + tech badges + `Live Demo` & `Architecture` links.
    2. *Core Tech Skills:* Full-stack summary + key tech tags.
    3. *Currently Learning:* `System Design`, `AI Agents & Diffing`, `React Native`, `Electron`, `Distributed Queues`.
- [x] **4.3 Build Split About Me Section (`src/components/sections/AboutSection.tsx`):**
  - Place directly below Hero (`01 / About Me`).
  - Left column: Bio narrative, 3 quick-info cards (`Role Focus`, `Location`, `Email` with copy button), GitHub, LinkedIn, and `Download Resume` button.
  - Right column: Framed portrait card using `next/image` with glass `Available` overlay badge and monogram fallback.

---

## Phase 5: Experience, Projects & Case Study Modal
- [x] **5.1 Build Work Experience Section (`src/components/sections/ExperienceSection.tsx`):**
  - Render `02 / Production Experience` card with top accent rule, company/date badges, architectural deliverables list, and production stack tags.
- [x] **5.2 Build Projects Section (`src/components/sections/ProjectsSection.tsx`):**
  - Render `03 / Selected Systems` 3-column featured grid (**ChangeRadar**, **QUANTIQEN SDI**, **EventHive**) + 3-column *Additional Full-Stack Builds* row (**HelpLink**, **Adoptly**, **HealthCare Portal**).
- [x] **5.3 Build Interactive Case Study Modal (`src/components/modals/ProjectCaseStudyModal.tsx`):**
  - Use shadcn `Dialog` to display *Engineering Problem*, *System Architecture*, *Key Engineering Decisions*, *Technologies Used*, *Live Demo* button (for ChangeRadar), and separate *Frontend* / *Backend* GitHub repository links (backend optional).

---

## Phase 6: Tech Stack (with Icons), Standalone Education & Contact
- [x] **6.1 Build Tech Stack Matrix (`src/components/sections/TechStackSection.tsx`):**
  - Render `04 / Engineering Matrix` 3-column cards (*Frontend & UI Engineering*, *Backend & Distributed Systems*, *Databases, Auth & DevOps*) with icons inside every technology pill.
- [x] **6.2 Build Standalone Education Section (`src/components/sections/EducationSection.tsx`):**
  - Render `05 / Education` clean 2-column grid for Honours (*Pakerhat Govt. College*) and HSC (with About Me completely separated).
- [x] **6.3 Build Contact Section & Email API (`src/components/sections/ContactSection.tsx` & `src/app/api/contact/route.ts`):**
  - Left column: Direct Email copy card, GitHub card, LinkedIn card, and Location card.
  - Right column: Recruiter inquiry form validated with Zod, submitting to `/api/contact` (or Resend) with inline confirmation banner and toast notification.
- [x] **6.4 Build Footer (`src/components/layout/Footer.tsx`):**
  - Copyright notice (`© 2026 Kalidash Odekare`) and smooth `Back to top` button.

---

## Phase 7: Assets, SEO, Accessibility & Production Deployment
- [ ] **7.1 Add Real Assets:**
  - Place portrait photo at `public/images/kalidash-portrait.jpg` and resume PDF at `public/resume/Kalidash_Odekare_Resume.pdf`.
  - Update ChangeRadar's live URL in `src/data/projects.ts` and `src/data/profile.ts`.
- [ ] **7.2 SEO & OpenGraph Metadata (`src/app/layout.tsx`):**
  - Configure page title, description, OpenGraph tags, Twitter card, and favicon.
- [ ] **7.3 QA & Responsive Verification:**
  - Verify zero hydration mismatch on Light/Dark mode toggle, keyboard Escape/Tab focus on Case Study Modal, and mobile layout at `375px`, `768px`, and `1280px`.
- [ ] **7.4 Deploy to Vercel:**
  - Push repository to GitHub, connect to Vercel, configure environment variables (`RESEND_API_KEY` / `CONTACT_EMAIL`), and verify production build (`npm run build`).

---

## Phase 8: Blog & Engineering Notes (MDX)
- [x] **8.1 Configure MDX Pipeline (`next.config.ts` & `src/mdx-components.tsx`):**
  - Enable MDX `pageExtensions` with `@next/mdx`, `remark-frontmatter`, `remark-gfm`, and `rehype-slug`; map prose elements, tables, links, and copyable code blocks globally.
- [x] **8.2 Build Typed Blog Loader (`src/types/blog.ts` & `src/lib/blog.ts`):**
  - Load `content/blog/*.mdx` via `gray-matter`, validate frontmatter with Zod (`BlogPostMeta`), extract headings for TOC, and dynamically import post bodies.
- [x] **8.3 Add Homepage Blog Section (`src/components/blog/BlogSection.tsx`):**
  - Render `06 / Blog and engineering notes` between Education and Contact with 2-column story cards and `View all stories` link to `/blog`.
- [x] **8.4 Build `/blog` Archive & `/blog/[slug]` Reader (`src/app/blog/*`):**
  - Archive with client-side tag filtering; reader with reading time, publish date, desktop/mobile TOC, copyable code blocks, static params, and 404 handling.
- [x] **8.5 Seed Stories & Update Navigation (`content/blog/*.mdx`, `Navbar.tsx`):**
  - Add `changeradar-architecture.mdx` and `quantiqen-internship-handover.mdx` with no em-dashes; add `Blog` navbar link with cross-route anchor handling; renumber Contact to `07`.