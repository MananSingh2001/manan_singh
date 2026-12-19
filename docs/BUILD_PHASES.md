# MANAN.SYS — Phase-by-Phase LLM Build Plan

How to use this document: Feed one phase at a time to your LLM coding assistant, along with `docs/ARCHITECTURE.md` and `docs/CONTENT_MAP.md`. Verify each phase locally on `http://localhost:3000` before moving to the next.

## Global Rules

- **Stack**: Next.js (App Router), TypeScript (strict), Tailwind CSS, GSAP (Observer, Timeline), `lucide-react`.
- **Palette**:
  - Background: `#07090E` (Deep Obsidian)
  - Card Surface: `#0F141F` with `1px solid rgba(255, 255, 255, 0.08)`
  - Cyan Accent (Platform/Frontend): `#38BDF8`
  - Gold Accent (AI/Agents): `#F59E0B`
  - Emerald Accent (Live Status/Metrics): `#10B981`
- **Typography**: Space Grotesk (headings/UI) + JetBrains Mono (code, node IDs, metrics).
- **Viewport Rule**: Desktop (`>= 768px`) is locked to `100dvh` (`overflow-hidden`) with zero nested scrollbars. Mobile (`< 768px`) falls back to clean native vertical scrolling.
- **Performance**: Keep bundle lean, avoid heavy blocking animations on initial paint, and target 95+ Lighthouse scores.

## Phases

1. **Foundation, Design Tokens & Data Layer** — `src/app/layout.tsx`, `src/app/globals.css`, `src/data/portfolio.ts`
2. **Background Canvas & Persistent Global HUD** — `ObsidianCanvas.tsx`, `TopBar.tsx`, `NodeRail.tsx`
3. **Core GSAP Observer 6-Phase State Machine** — `ExecutionGraphShell.tsx`, `src/app/page.tsx`
4. **Phase 00 (INIT Hero) & Phase 01 (TOOL_CALLS Projects & OSS)** — `PhaseInit.tsx`, `PhaseProof.tsx`
5. **Phase 02 (EXECUTION_LOG) & Phase 03 (DEPENDENCIES)** — `PhaseExperience.tsx`, `PhaseStack.tsx`
6. **Phase 04 (CREDENTIALS) & Phase 05 (CONNECT Finale)** — `PhaseCredentials.tsx`, `PhaseConnect.tsx`
7. **Polish, Accessibility, SEO & Deployment**
8. **Optional V2: ⌘K Grounded Mini-Agent** — `AgentPalette.tsx`, `src/lib/grounded-agent.ts`
