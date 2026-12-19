# MANAN SINGH — Cosmic Yggdrasil Portfolio (Complete LLM Build Spec)

> **How to use this document:** Feed **one phase at a time** to your LLM coding assistant (Cursor, Copilot, Windsurf, Claude Code, etc.). Every phase is self-contained and includes the design rules, exact resume content, and acceptance criteria. Verify each phase on `http://localhost:3000` before moving to the next.

---

## 1. Concept & Visual System (Cosmic Yggdrasil — Mythic Sci-Fi)

Inspired by the glowing cosmic World Tree in *Thor* / *Loki*—**strictly sleek sci-fi, never cartoon wood or cheesy Viking runes.** The portfolio is a luminous, golden cosmic network floating in deep space, where each scroll travels along glowing energy branches through the realms of Manan's engineering journey.

* **Stack:** Next.js (App Router), TypeScript (strict), Tailwind CSS, GSAP (`Observer`, `Timeline`), `lucide-react`.
* **Palette:**
  * Deep Space Background: `#05070D` (Cosmic Obsidian)
  * Glass Realm Card Surface: `rgba(14, 18, 30, 0.72)` with `1px solid rgba(245, 196, 81, 0.16)` and subtle backdrop blur
  * Primary Accent (Yggdrasil Gold): `#F5C451` / `#F59E0B` (energy branches, AI/Agentic realms, active highlights)
  * Secondary Accent (Bifrost Cyan): `#38BDF8` (Platform/Frontend realms, prism highlights)
  * Tertiary Accent (Nebula Violet): `#A855F7` (subtle ambient glow only)
  * Live Status Accent (Emerald): `#10B981` (metrics & availability)
* **Typography:**
  * Display & Headings: `Cinzel` (used sparingly for Realm titles/Hero name) or `Space Grotesk` (clean modern geometric sans)
  * Body UI: `Space Grotesk`
  * Technical Metrics & Coordinates: `JetBrains Mono`
* **Viewport Rule:** Desktop (`>= 768px`) is locked to `100dvh` (`overflow-hidden`) with zero nested scrollbars—scrolling down/up transitions between the 6 Realms. Mobile (`< 768px`) gracefully falls back to native vertical scrolling.
* **Performance:** Target 95+ Lighthouse scores and sub-1.5s LCP. Keep canvas/WebGL lightweight and respect `prefers-reduced-motion`.

---

## 2. Content Map (Source of Truth)

All copy and metrics below come directly from Manan Singh's resume:

* **Identity:** Manan Singh · Full-Stack Software Engineer (Production AI & Platform Engineering) · Bengaluru, India (Remote)
* **Links:**
  * Email: `singhmanan2001@gmail.com`
  * GitHub: `https://github.com/MananSingh2001`
  * LinkedIn: `https://linkedin.com/in/manan-singh-sde`
  * Resume PDF: `/Manan_Singh_Resume.pdf` (place in `public/`)
* **Quick Metrics:** `3 Yrs Exp` · `2 Promotions (<3 Yrs)` · `446 Core Commits` · `Vite OSS Contributor`
* **Realm 01 — Artifacts (Projects & Open Source):**
  1. `sourcebound` (Gold — AI/RAG): Grounded RAG assistant (`Node.js`, `pgvector`, `embeddings`) answering only from a document corpus with inline citations and honest "no-coverage" refusals. Cohere cross-encoder reranker lifts retrieval `MRR 0.73 → 0.94`; CI eval harness (`hit-rate@k`, `MRR`, `LLM-as-judge`) + reliability layer.
  2. `figma-react-mcp-server` (Gold/Cyan — MCP): Open-sourced on `npm` + Official MCP Registry. An MCP pipeline generating typed React micro-frontend components consumable by any MCP-capable agent.
  3. `project-atlas` (Cyan — 3D/Frontend Craft): Full-stack luxury & adventure travel planner (`Next.js`, `Three.js`, `GSAP`, `Mapbox`, `Supabase`) with an animated 3D globe and real-time itinerary management.
  * **Open Source Strip:** Merged PRs into `vitejs/vite` (79k+ stars) & Model Context Protocol Registry · 20+ public repositories.
* **Realm 02 — The Roots (HCLSoftware Experience · Oct 2023 – Present):**
  * Role: Senior Software Engineer I (Promoted twice in under 3 years)
  * **Branch 01 — Agentic AI & MCP Backend (Gold):** Python/LangGraph multi-agent backend operating DevOps tooling via MCP servers; PostgreSQL/Liquibase conversation & task-mode persistence; WebSocket/REST task metadata; resume-flow & provider-validation hardening.
  * **Branch 02 — Micro-Frontend Platform (Cyan):** React, TypeScript, Module Federation with registry-driven runtime widget loading. `#1 contributor (446 commits)`, enabling `10+ teams` to deploy independently and cutting release coordination `~75%` (2–3 weeks → 1–2 days).
  * **Branch 03 — Enterprise IAM & BFF (Cyan):** Keycloak, OIDC, SSO, server-side RBAC across `10+ distributed apps`; Node.js/GraphQL BFF reducing API latency `~30%` and boosting cross-team efficiency `~30%`.
  * **Branch 04 — Performance & UI Leadership (Emerald):** Acting UI Lead (4-engineer squad, code review top contribution area in 2026 at 35%); Next.js 15 Core Web Vitals (`LCP 4.2s → 1.7s`, `~60%`); Redux Toolkit migration cutting interaction latency `~50%`; Release Management Visualization module; Jest/RTL testing standard.
* **Realm 03 — The Canopy (Technical Arsenal — 7 Branches):**
  * **AI & Agents:** LLM Tool Calling, LangGraph, MCP Server Dev, RAG & pgvector, Reranking, LLM Evals (`hit-rate@k`, `MRR`, `LLM-as-judge`), Human-in-the-Loop
  * **Frontend:** React, Next.js 15, Redux Toolkit, Tailwind CSS, Material UI, Module Federation, Core Web Vitals
  * **Backend:** Node.js, Express, Spring Boot, REST, GraphQL, WebSocket, PostgreSQL, Liquibase, Redis
  * **Cloud & DevOps:** Docker, Kubernetes, GCP (Cloud Run), AWS, Jenkins CI/CD, GitHub Actions
  * **Identity & Security:** Keycloak, OIDC, OAuth2, SSO, Server-side RBAC, JWT
  * **Languages:** TypeScript, JavaScript, Python, Java, SQL
  * **Testing:** Jest, React Testing Library, Cypress
* **Realm 04 — The Constellations (Certifications & Education):**
  * Anthropic MCP (Core Introduction + Advanced Tooling & Architectures)
  * Google Cloud Gen AI Academy APAC 2026 (Cohort 1 + Hackathon)
  * AWS Certified Cloud Practitioner
  * B.Tech., Computer Science & Engineering — Raj Kumar Goel Institute of Technology (AKTU), 2023 · `CGPA 8.58 / 10`

---

## Phase 1: Foundation, Cosmic Theme Tokens & Data Layer

**Goal:** Configure fonts, cosmic CSS utilities, metadata, and the typed data source.

**Files to Create / Edit:**

* `src/app/layout.tsx`
* `src/app/globals.css`
* `src/data/portfolio.ts`

**Requirements:**

1. Load `Space_Grotesk` and `JetBrains_Mono` via `next/font/google` in `src/app/layout.tsx` and expose them as CSS variables (`--font-space`, `--font-mono`).
2. Configure `src/app/globals.css` with deep space background (`#05070D`), golden/cyan glow utility classes, glassmorphic card borders, and smooth text rendering.
3. Create strongly typed interfaces and export all portfolio content from Section 2 in `src/data/portfolio.ts`, including `REALMS` metadata (`0` to `5` with `id`, `label`, `hash`).

**Acceptance Criteria:**

* `npm run dev` compiles with zero TypeScript errors and renders `#05070D` background with loaded fonts.

---

## Phase 2: Cosmic Yggdrasil Canvas & Persistent HUD

**Goal:** Build the living golden-branch space background and always-visible navigation HUD.

**Files to Create:**

* `src/components/canvas/YggdrasilCanvas.tsx`
* `src/components/hud/TopBar.tsx`
* `src/components/hud/RealmRail.tsx`

**Requirements:**

1. **`YggdrasilCanvas.tsx`:** Lightweight HTML5 `<canvas>` rendering a deep space starfield + luminous, slowly breathing **golden energy filaments/branches** (procedural Bézier curves + drifting gold/cyan energy particles at 60fps). Accepts `activeRealm: number` prop so the camera subtly pans/zooms along the cosmic tree on every realm change. Respects `prefers-reduced-motion`.
2. **`TopBar.tsx`:** Fixed top bar (`z-40`):
   * Left: `MANAN SINGH` wordmark + pulsing emerald dot (`BENGALURU, IN // REMOTE`).
   * Right: `[ ⌘K Ask Oracle ]` (placeholder button for V2) and `[ Resume.pdf ↗ ]` linking to `/Manan_Singh_Resume.pdf` (`target="_blank"`).
3. **`RealmRail.tsx`:** Fixed right-edge vertical constellation rail (`hidden md:flex`, `z-40`) with 6 glowing star-nodes (`00 BIFROST` · `01 ARTIFACTS` · `02 ROOTS` · `03 CANOPY` · `04 STARS` · `05 PORTAL`). Active node glows gold; clicking any node jumps directly to that realm.

**Acceptance Criteria:**

* Canvas runs smoothly at 60fps with minimal CPU usage.
* HUD stays crisp and never overlaps central content.

---

## Phase 3: Viewport-Locked GSAP `Observer` 6-Realm Engine

**Goal:** Build the desktop scene-based scroll state machine with trackpad inertia protection, keyboard support, URL hash sync, and mobile fallback.

**Files to Create / Edit:**

* `src/components/YggdrasilShell.tsx`
* `src/app/page.tsx`

**Requirements:**

1. Register `Observer` from `gsap/Observer`.
2. Manage `activeRealm` (`0` to `5`) with an `isTransitioning` ref lock (`~750ms`) and `tolerance: 40` so MacBook trackpad flicks never skip multiple realms.
3. Support all 4 navigation inputs:
   * Mouse wheel / trackpad scroll up & down
   * Keyboard `ArrowDown` / `ArrowUp` (`PageDown` / `PageUp`)
   * Direct jump via `RealmRail` click
   * URL hash sync (`#bifrost`, `#artifacts`, `#roots`, `#canopy`, `#stars`, `#portal`)
4. Desktop (`>= 768px`): Locked `h-dvh w-screen overflow-hidden` stage with direction-aware GSAP depth transitions (subtle zoom/fade along the cosmic tree).
5. Mobile (`< 768px`): Disable `Observer` lock and render all 6 realms stacked cleanly in a native vertical scrolling layout.
6. Use temporary placeholder panels for Realms `00`–`05` to verify scroll physics first.

**Acceptance Criteria:**

* One scroll down advances exactly 1 realm; one scroll up reverses 1 realm.
* Fast trackpad swipes never double-skip.
* Resizing below `768px` switches cleanly to native vertical scroll.

---

## Phase 4: Realm 00 (`BIFROST` Hero) & Realm 01 (`ARTIFACTS` Projects & OSS)

**Goal:** Build the opening Bifrost reveal and featured proof realm.

**Files to Create:**

* `src/components/phases/RealmBifrost.tsx`
* `src/components/phases/RealmArtifacts.tsx`

**Requirements:**

1. **`RealmBifrost.tsx` (Realm 00):**
   * Fast 0.45s **Bifrost prism light-beam** horizontal slice reveal (does not block text LCP).
   * Eyebrow: `FULL-STACK ENGINEER // PRODUCTION AI & PLATFORM ENGINEERING`
   * Hero Title: **MANAN SINGH** with subtle golden gradient sheen.
   * 1-line hook + Quick Metrics Strip (`3 Yrs Exp` · `2 Promotions` · `446 Core Commits` · `Vite OSS`).
   * CTAs: `[ Enter Yggdrasil ↓ ]` (advances to Realm 01), `[ GitHub ]`, `[ LinkedIn ]`.
   * Bottom pulsing golden thread: `SCROLL TO ASCEND ↓`.
2. **`RealmArtifacts.tsx` (Realm 01):**
   * 3 horizontal glassmorphic realm cards (`sourcebound` in Gold, `figma-react-mcp-server` in Gold/Cyan, `project-atlas` in Cyan) with metric badges (`MRR 0.73 → 0.94`, `npm + MCP Registry`, `3D Globe`) and Live Demo / GitHub links.
   * Glowing **Open Source Constellation Strip** beneath: Merged PRs into `vitejs/vite` (79k+ ★) & Model Context Protocol Registry.

**Acceptance Criteria:**

* Both realms fit cleanly inside `1280×720` with zero overflow.

---

## Phase 5: Realm 02 (`ROOTS` Experience) & Realm 03 (`CANOPY` Skills)

**Goal:** Build the interactive HCLSoftware roots console and the 7-branch technical canopy.

**Files to Create:**

* `src/components/phases/RealmRoots.tsx`
* `src/components/phases/RealmCanopy.tsx`

**Requirements:**

1. **`RealmRoots.tsx` (Realm 02):**
   * Header: `HCLSoftware // Senior Software Engineer I (Oct 2023 – Present · 2 Promotions in <3 Yrs)`.
   * Split layout (`35%` Left Branch Selector / `65%` Right Active Realm Panel on desktop; stacked tabs on mobile):
     * **Left:** 4 clickable glowing golden/cyan root branches (`Agentic AI & MCP Backend`, `Micro-Frontend Platform`, `Enterprise IAM & BFF`, `Performance & UI Leadership`).
     * **Right:** Smoothly cross-fading panel showing the big headline metric (`~75% faster releases`, `LCP 4.2s → 1.7s`, `~50% lower interaction latency`, `~30% lower API latency`), 2–3 crisp architecture bullets, and tech stack pills.
2. **`RealmCanopy.tsx` (Realm 03):**
   * Clean, scannable **7-Branch Bento Grid** displaying all 7 technical categories from `src/data/portfolio.ts` (avoiding cluttered tree-leaf clipart).
   * Hovering any category illuminates its golden/cyan border and subtly dims sibling cards.

**Acceptance Criteria:**

* Switching between all 4 HCLSoftware branches is smooth with zero layout shift.
* All 7 skill categories fit cleanly inside `100dvh` on `1280×720`.

---

## Phase 6: Realm 04 (`STARS` Credentials) & Realm 05 (`PORTAL` Connect)

**Goal:** Complete the final two realms of the journey.

**Files to Create:**

* `src/components/phases/RealmStars.tsx`
* `src/components/phases/RealmPortal.tsx`

**Requirements:**

1. **`RealmStars.tsx` (Realm 04):**
   * Top tier: 3 horizontal glowing certification badges (Anthropic MCP, Google Cloud Gen AI Academy APAC 2026, AWS Certified Cloud Practitioner).
   * Bottom tier: Education milestone card (`B.Tech., Computer Science & Engineering — RKGIT (AKTU), 2023 · CGPA 8.58 / 10`).
2. **`RealmPortal.tsx` (Realm 05):**
   * Pulsing emerald/gold status badge: `● PORTAL_OPEN // READY FOR NEXT CHAPTER`.
   * Headline: `Let’s build something that ships.` + role availability subtext.
   * Action row: One-click `[ Copy singhmanan2001@gmail.com ]` with `"Copied ✓"` toast, `[ GitHub ↗ ]`, `[ LinkedIn ↗ ]`, and `[ Download Resume.pdf ]`.
   * Bottom-right `[ ↺ Return to Bifrost ]` button that smoothly transitions back to Realm `00`.

**Acceptance Criteria:**

* Clipboard copy provides visual confirmation; replay button resets cleanly to Realm `00`.

---

## Phase 7: Polish, Accessibility, SEO & Deployment

**Goal:** Production hardening and deployment.

**Checklist:**

* \[ \] Add OpenGraph metadata, page title, description, and favicon in `src/app/layout.tsx`.
* \[ \] Verify keyboard navigation (`Tab`, `Enter`, `ArrowUp`, `ArrowDown`) and `prefers-reduced-motion`.
* \[ \] Test at `1280×720`, `1440×900`, `1920×1080`, and mobile `375×812`.
* \[ \] Run `npm run build` with zero ESLint/TypeScript errors.
* \[ \] Run Lighthouse audit (target 95+ across all categories).
* \[ \] Deploy to Vercel from `https://github.com/MananSingh2001/manan_singh`.

---

## Phase 8 (Optional V2): `⌘K` Grounded Mini-Agent ("The Oracle")

**Goal:** Add a `sourcebound`-inspired command palette where recruiters can ask questions about Manan's work and get grounded answers with inline citations that jump straight to the referenced Realm.