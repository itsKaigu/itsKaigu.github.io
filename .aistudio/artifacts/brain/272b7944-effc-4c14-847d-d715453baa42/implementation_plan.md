# Kaigu Ann Wangari — UI/UX & Front-End Developer Portfolio

A GitHub Pages–ready personal portfolio showcasing Kaigu Ann Wangari's dual strengths in UI/UX design and front-end/full-stack engineering, blending her dark developer and light blue editorial design inspirations into a cohesive dual-theme experience with direct Behance links, centralized configuration, and instant CV download.

## User Review & Critical Decisions

> [!IMPORTANT]
> All four core direction choices from your clarifying answers are locked into this plan. Please review the design tokens, project hierarchy, and GitHub Pages deployment strategy below before approving.

- **Visual Theme (Confirmed)**: Dual-mode portfolio with an interactive Light / Dark theme switch—pairing the **light sky-blue editorial showcase** (inspired by your Behance reference) with the **dark midnight developer aesthetic** (inspired by your CodeCraft reference).
- **Behance Integration (Confirmed)**: Direct outbound links to your Behance profile and individual UI/UX case studies across the hero social strip, project cards, case-study modals, and contact footer.
- **Featured Spotlight Projects (Confirmed)**: Center-stage bento placement for your **Hosted University Internship Website & Figma UI/UX Designs** and the **GlycoSnap AI Mobile App (JHUB Africa)**, backed by supporting cards for **FIDETE (Whappay)** and the **KNBS Helpdesk System**.
- **Personal Assets & Links (Confirmed)**: Single editable configuration module with clean placeholder URLs and styled editorial visual slots you can swap before deploying, paired with a working **Download CV** button serving your attached 2026 PDF resume.
- **Recommended Default (GitHub Pages Portability)**: Configure the Vite build with relative asset paths and hash-safe navigation so the compiled static bundle deploys cleanly to `https://<username>.github.io/<repo>/` or a custom domain without broken links or images.

---

## 1. Overview & Core Concept

- **What It Does**: Presents Kaigu Ann Wangari's work across two intersecting disciplines—UI/UX Design (Figma systems, visual workflows, Behance showcases) and Front-End / Full-Stack Engineering (React, Flutter, HTML/CSS/JS, FastAPI, AI/ML pipelines)—in a fast, filterable, static portfolio website ready for GitHub Pages hosting.
- **Target Audience / Persona**: Hiring managers, design leads, engineering recruiters, and freelance clients evaluating both visual interface craft and production coding execution.
- **Key Value**: Bridges the gap between "pure designer" and "pure coder" portfolios by letting visitors filter projects by discipline, inspect full case-study modals (problem, process, architecture, outcomes, Figma/Behance/live links), copy contact details or download the CV in one click, and experience both visual aesthetics via a crisp Light/Dark mode switch.

---

## 2. User Experience & Visual Design

### Key User Flows

1. **First Impression & Theme Exploration**: Visitor lands on a balanced two-column split hero featuring Kaigu's positioning statement (*UI/UX Designer & Front-End Developer*), primary actions (**View Selected Work** and **Download CV**), direct social links (GitHub, LinkedIn, Behance), and a paired editorial visual showcase (swappable portrait + live code/design craft card). A clean theme toggle lets visitors switch seamlessly between the **Light Editorial Blue** and **Dark Midnight Developer** modes, persisted locally.
2. **Evidence & Proof Strip**: Immediately beneath the hero split, a full-width metric strip grounds her profile in real CV proof points (e.g., `500+ Weekly Portal Users at KNBS`, `5-Person Agile Team Led at JHUB`, `BSc CS (Upper Division) · JKUAT`, `2 Verified Tech Certificates`).
3. **Discipline Filtering & Case-Study Inspection**: Visitors browse a dynamic asymmetric bento showcase led by the **KNBS Hosted Staff Directory**, **Figma UI/UX Design Showcases**, and **GlycoSnap AI App**, with working filter tabs (`All Work`, `UI/UX & Figma`, `Frontend & Full-Stack`). Clicking any project opens a high-contrast lightbox case-study modal detailing role, timeline, design-to-code process, key outcomes, tech/design stack, and direct action buttons (`Open Live Site`, `View on Behance`, `Inspect in Figma`, `GitHub Repo`).
4. **Experience, Skills & Credentials**: Visitors scan a clean chronological experience timeline (**KNBS ICT Intern**, **JHUB Africa Fullstack Developer**), a structured skills matrix grouped by **UI/UX & Design**, **Frontend & Mobile**, and **Backend, Data & Cloud** (free of arbitrary vanity progress bars), plus **JKUAT Education** and **Google AI / Meta Full Stack Coursera Certifications**.
5. **Contact & Outreach**: Visitors either compose a quick validated inquiry message (generating a pre-filled `mailto:` dispatch or one-click email copy with confirmation feedback) or jump directly to Kaigu's Behance, GitHub, LinkedIn, and downloadable CV.

### Visual Identity & Theme

- **Aesthetic Direction**: Refined **Editorial Tech Monograph**—combining structured typographic clarity and airy framing in Light Mode with crisp midnight studio precision in Dark Mode. Strictly adheres to zero-pill metadata (clean text separated by `·` rather than boxed badge clutter), single-level elevation, generous whitespace, and zero decorative pseudo-code clutter.
- **Dual-Mode Color Palette (60-30-10 Discipline)**:
  - **Light Mode (Editorial Blue Showcase)**:
    - `--background` (60%): `#F4F8FD` (cool sky-tinted paper canvas)
    - `--surface` (30%): `#FFFFFF` with `#D6E3F4` hairline borders
    - `--foreground`: `#0B1F44` (deep royal navy) / `--muted`: `#475B7A`
    - `--accent` (10%): `#2563EB` (electric cobalt for primary CTAs, active filter tabs, focus rings)
  - **Dark Mode (Midnight Developer UI)**:
    - `--background` (60%): `#070914` (deep midnight obsidian)
    - `--surface` (30%): `#0F1426` with `#1E2746` hairline borders
    - `--foreground`: `#F1F5F9` (crisp cool white with subtle optical tracking) / `--muted`: `#94A3B8`
    - `--accent` (10%): `#7C5CFF` (luminous violet for primary CTAs, active filter tabs, focus rings)
- **Typography & Hierarchy**:
  - **Display & Headings**: `Bricolage Grotesque` (weights 600–700, tight tracking, `text-wrap: balance` to prevent orphan words).
  - **Body Copy**: `Plus Jakarta Sans` (weights 400–600, 15px–16px body size, 1.6 line-height, 65ch max prose measure).
  - **Technical Accents & Tabular Metrics**: `JetBrains Mono` with `font-variant-numeric: tabular-nums` strictly for dates, proof figures, and the signature developer craft snippet.
- **Component Styling & Layout**:
  - **Strict 3-Zone Top Bar**: Left wordmark (`Kaigu Ann`), center single-line navigation (`Work`, `Experience`, `Skills`, `Contact`), right single primary CTA (`Download CV`). The Light/Dark theme switch sits cleanly inside the hero utility strip and mobile menu rather than crowding the top header.
  - **Dynamic Bento Project Grid**: Two-column spotlight feature cards for the hosted internship site, Figma designs, and GlycoSnap, paired with balanced secondary project tiles.
  - **Custom High-Fidelity Visual Assets**: Generated studio-grade UI mockup compositions tailored to each project (KNBS web portal interface, GlycoSnap mobile food-scanning UI, Figma design system showcase, FIDETE RegTech interface, and an editorial creative-developer studio visual) with resilient styled fallbacks.

### Interactive Feedback & Motion

- Fast micro-interactions settling within 150–200ms using compositor-only `transform` and `opacity` transitions, respecting `prefers-reduced-motion`.
- Smooth filter transitions across project categories, keyboard-accessible (`Escape` to close, focus management) case-study modal, and clear inline validation + copy-email confirmation feedback in the contact section.

---

## 3. Key Product Decisions & Trade-Offs

- **Decision 1: True Dual-Theme CSS Token Architecture vs. Single Theme**
  - *Chosen Approach*: Configure Tailwind v4 `@custom-variant dark` backed by semantic CSS custom properties toggled on the root element and saved to `localStorage`.
  - *Why*: Faithfully honors both contrasting inspiration images (light sky-blue Behance showcase + dark midnight developer site) while guaranteeing WCAG AA contrast in both modes with zero inverted-text bugs.
  - *Alternatives Considered*: Picking only dark or only light mode would discard half of your stated visual inspiration.

- **Decision 2: Structured Competency Matrix vs. Arbitrary Skill Percentage Bars**
  - *Chosen Approach*: Organize skills from your CV into clear domain columns (**UI/UX & Product Design**, **Frontend & Cross-Platform**, **Backend, AI/ML & Cloud**) with concrete project cross-links rather than arbitrary percentages (e.g., "85% React").
  - *Why*: Senior design and engineering reviewers view arbitrary percentage bars skeptically; mapping each tool directly to real shipped work (Figma, React.js, Flutter, FastAPI, YOLOv8, HTML/CSS/JS) builds stronger hiring credibility.
  - *Alternatives Considered*: Linear percentage bars from the developer reference image.

- **Decision 3: Centralized Editable Config Module for GitHub Pages**
  - *Chosen Approach*: Consolidate all personal links (Behance, GitHub, LinkedIn, hosted internship site URL, Figma file URLs, Coursera certificate links), portrait settings, and project content into a single typed configuration module.
  - *Why*: Lets you swap in live URLs, add new Figma projects, or drop in a personal headshot in minutes without touching layout components, while keeping the site 100% static and free to host on GitHub Pages.
  - *Alternatives Considered*: Adding a backend CMS or database would break pure static GitHub Pages hosting and add unnecessary maintenance overhead.

- **Decision 4: Direct Behance & Figma Links + Rich In-App Case Study Modals**
  - *Chosen Approach*: Present full scannable case studies (challenge, UX/engineering decisions, measurable outcomes, visual previews) inside a fast modal while offering direct one-click buttons to open the full Behance project, Figma prototype, GitHub repository, or hosted internship website.
  - *Why*: Keeps GitHub Pages load times instant and prevents broken third-party iframe embeds while still driving traffic straight to your Behance profile and live internship site.
  - *Alternatives Considered*: Embedding heavy live Figma iframes directly on the landing page, which slows initial load and breaks on narrow mobile screens.

---

## 4. Technical Architecture & Data Strategy *(Technical Reference)*

### Architecture & Component Diagram

```text
┌─────────────────────────────────────────────────────────────────────────┐
│                    Centralized Portfolio Config Store                   │
│  (Profile, CV PDF Path, Behance/GitHub/LinkedIn/Figma/Live URLs,        │
│   Projects, Experience Timeline, Skills Matrix, Certifications)         │
└──────────────────────────────────┬──────────────────────────────────────┘
                                   │
                                   ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                       Portfolio Application Shell                       │
│   State: theme ('light'|'dark') │ activeDiscipline │ selectedProjectId  │
├─────────────────────────────────────────────────────────────────────────┤
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Top Navigation Bar (3-Zone: Brand │ 4 Nav Links │ Download CV)    │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Hero Split Section                                                │  │
│  │  Left: Theme Toggle + Positioning + CTAs + Behance/GitHub/LI      │  │
│  │  Right: Swappable Portrait/Studio Visual + Live Craft Card        │  │
│  │  Bottom Row: 4-Column CV Proof Metrics Strip                      │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Selected Work & Bento Showcase                                    │  │
│  │  [Discipline Filter Tabs: All │ UI/UX & Figma │ Frontend & Full]  │  │
│  │  -> Spotlight Cards (Internship Website, Figma UI/UX, GlycoSnap)  │  │
│  │  -> Supporting Cards (FIDETE RegTech, KNBS Helpdesk)              │  │
│  └───────────────────────────────┬───────────────────────────────────┘  │
│                                  │ onClick(project)                     │
│                                  ▼                                      │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Case Study Lightbox Modal (Overview, Process, Outcomes, Links)    │  │
│  └───────────────────────────────────────────────────────────────────┘  │
│  ┌──────────────────────────────┐  ┌─────────────────────────────────┐  │
│  │ Experience & Education       │  │ Skills Matrix & Certifications  │  │
│  │ (KNBS, JHUB Africa, JKUAT)   │  │ (UI/UX, Frontend, Backend/AI,   │  │
│  └──────────────────────────────┘  │  Google AI & Meta Certs)        │  │
│                                    └─────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────────────────┐  │
│  │ Contact & Footer (Validated Inquiry Form, Copy Email, Behance)    │  │
│  └───────────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

### Data Model & State

- **Profile & Links Entity**: Name (`Kaigu Ann Wangari`), role headline, bio, location (`Nairobi / Juja, Kenya`), email (`annkaigu@gmail.com`), CV download path (`/assets/aistudio/Kaigu_CV_2026_529d4a28.pdf`), optional custom portrait image path, and external profile URLs (`behance`, `github`, `linkedin`).
- **Project Entity**: `id`, `title`, `subtitle`, `discipline` (`'ui-ux' | 'frontend' | 'both'`), `featured` (boolean for spotlight bento placement), `year`, `organization`, `role`, `summary`, `challenge`, `solution`, `impactMetrics[]`, `tools[]`, `visualAsset`, and optional external links (`liveUrl`, `behanceUrl`, `figmaUrl`, `githubUrl`).
- **Experience, Education & Certification Entities**: Structured records matching the 2026 CV (KNBS, JHUB Africa, JKUAT BSc CS, Google AI & Meta Full Stack Coursera certificates).
- **UI State**:
  - `theme`: `'light' | 'dark'` synced with `document.documentElement.classList` and `localStorage`.
  - `activeDiscipline`: `'all' | 'ui-ux' | 'frontend'` driving pure deterministic project filtering.
  - `selectedProjectId`: `string | null` controlling the case study modal.
  - `contactForm`: `{ name, email, projectType, message }` with client-side validation, inline error states, mailto handoff, and email copy confirmation.

### Interactive Component & State Mapping

- **Theme Switcher**: Toggles between Light Editorial Blue and Dark Midnight Developer themes, updates the root `.dark` class, updates ARIA pressed state, and persists preference.
- **Discipline Filter Controls**: Pure filter logic filters the bento showcase cleanly across `All Work`, `UI/UX & Figma`, and `Frontend & Full-Stack` with accurate live project counts and zero layout shift.
- **Project Cards & Case Study Modal**: Clicking any project card opens the detailed modal with focus trapping, `Escape` dismissal, backdrop dismissal, previous/next project stepping, and direct external links (`Live Site`, `Behance`, `Figma`, `GitHub`).
- **Download CV & Contact Actions**: Triggers immediate download of the attached 2026 CV PDF; contact form validates required fields and email syntax before offering direct email dispatch or clipboard copy with accessible status confirmation.
- **Pure Logic Unit Verification**: Project filtering, theme resolution, and contact validation live in decoupled TypeScript utilities verified with automated Node unit tests before browser inspection.

### GitHub Pages Static Deployment Readiness

- Uses relative asset resolution and pure client-side state (no backend runtime dependency) so running a standard production build produces a self-contained static bundle ready for GitHub Pages (`gh-pages` branch or GitHub Actions Pages workflow).
