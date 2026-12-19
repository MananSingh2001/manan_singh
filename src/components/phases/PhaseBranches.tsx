"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { MetricBar } from "@/components/ui/MetricBar";
import { PipelineStrip } from "@/components/ui/PipelineStrip";

interface PhaseBranchesProps {
  isActive: boolean;
  activeIndex: number;
  onSelect: (index: number) => void;
  onInspect: (id: string) => void;
}

export function PhaseBranches({
  isActive,
  activeIndex,
  onSelect,
  onInspect,
}: PhaseBranchesProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(el);

    if (isActive) {
      if (reduced) {
        gsap.set(el, { autoAlpha: 1, y: 0, pointerEvents: "auto" });
        return;
      }
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 20, pointerEvents: "none" },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(el, { pointerEvents: "auto" });
          },
        }
      );
    } else {
      if (reduced) {
        gsap.set(el, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }
      gsap.to(el, {
        autoAlpha: 0,
        y: -14,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(el, { pointerEvents: "none" });
        },
      });
    }
  }, [isActive]);

  return (
    <section
      aria-label="03 // BRANCHES · 2025"
      aria-hidden={!isActive}
      className="fixed inset-0 z-20 flex items-center pointer-events-none"
    >
      <div
        ref={stageRef}
        className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-5 opacity-0 pointer-events-none"
      >
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-[#38BDF8] to-cyan-200/40 shrink-0"
            />
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-cyan-300/90 uppercase">
              03 {"//"} BRANCHES · 2025 — LEADERSHIP, PERF &amp; OSS
            </p>
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
            Click card or orb to inspect
          </span>
        </div>

        {/* 2+1 Bento Grid showing ALL 3 simultaneously */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {/* Card 1: Acting UI Lead & Performance Overhaul (full width top) */}
          <article
            onClick={() => onSelect(0)}
            className={`md:col-span-2 rounded-2xl border backdrop-blur-sm p-4 sm:p-5 transition-all duration-300 cursor-pointer ${
              activeIndex === 0
                ? "border-[#10B981]/70 bg-[#10B981]/[0.06] shadow-[0_0_26px_rgba(16,185,129,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#10B981] uppercase">
                  HCLSoftware · 2x Promoted (&lt;3 Yrs) · 4-Engineer Squad
                </span>
                <h3 className="mt-0.5 text-lg sm:text-xl font-semibold text-white">
                  Acting UI Lead &amp; Performance Overhaul
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(0);
                  onInspect("ui-lead-perf");
                }}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-emerald-300 hover:text-emerald-200 border-b border-emerald-400/40 pb-0.5 cursor-pointer shrink-0"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            {/* Two side-by-side Before -> After MetricBars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-3">
              <MetricBar
                label="Next.js 15 LCP"
                valueText="4.2s → 1.7s"
                delta="-60%"
                fillPct={90}
                tone="emerald"
              />
              <MetricBar
                label="Interaction Latency (RTK)"
                valueText="10+ apps migrated"
                delta="-50%"
                fillPct={80}
                tone="cyan"
              />
            </div>

            <p className="text-[12.5px] leading-[1.56] text-slate-200/90 font-light">
              Code review top contribution area in 2026 (<span className="text-emerald-300 font-mono text-[11px]">35%</span>) · Code splitting, lazy loading &amp; route-level optimization · Established Jest + React Testing Library standard · Shipped <strong className="font-medium text-white">Release Management Visualization</strong> module for real-time CI/CD pipeline visibility &amp; engineering-metrics tracking.
            </p>
          </article>

          {/* Card 2: project-atlas */}
          <article
            onClick={() => onSelect(1)}
            className={`rounded-2xl border backdrop-blur-sm p-4 flex flex-col justify-between gap-3 transition-all duration-300 cursor-pointer ${
              activeIndex === 1
                ? "border-[#38BDF8]/70 bg-[#38BDF8]/[0.06] shadow-[0_0_26px_rgba(56,189,248,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#38BDF8] uppercase">
                  3D &amp; Full-Stack Craft
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#38BDF8]">
                  3D Globe
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                project-atlas
              </h3>
              <PipelineStrip
                steps={["Next.js", "Three.js 3D Globe + GSAP", "Mapbox", "Supabase Real-Time"]}
                accent="cyan"
              />
              <p className="text-[12px] leading-[1.5] text-slate-300 font-light">
                Full-stack luxury &amp; adventure travel planner with animated 3D globe, wishlists, reviews &amp; real-time itineraries.
              </p>
            </div>

            <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <a
                href="https://github.com/MananSingh2001/project-atlas"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-slate-200 hover:text-cyan-300 border-b border-white/20 pb-0.5"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(1);
                  onInspect("project-atlas");
                }}
                className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-cyan-200 hover:text-cyan-300 border-b border-cyan-400/40 pb-0.5 cursor-pointer"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>

          {/* Card 3: Open Source Ecosystem */}
          <article
            onClick={() => onSelect(2)}
            className={`rounded-2xl border backdrop-blur-sm p-4 flex flex-col justify-between gap-3 transition-all duration-300 cursor-pointer ${
              activeIndex === 2
                ? "border-[#F59E0B]/70 bg-[#F59E0B]/[0.06] shadow-[0_0_26px_rgba(245,158,11,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#F59E0B] uppercase">
                  Open Source Ecosystem
                </span>
                <span className="font-mono text-[11px] font-semibold text-[#F59E0B]">
                  79k+ ★
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-white">
                Upstream &amp; Registry Contributions
              </h3>
              <ul className="space-y-1.5 text-[12px] leading-[1.5] text-slate-200/90 font-light">
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span><strong className="text-white font-medium">vitejs/vite (79k+ ★)</strong> — PR #21917</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                  <span><strong className="text-white font-medium">Official MCP Registry</strong> — Published Server</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" />
                  <span><strong className="text-white font-medium">20+ Public Repositories</strong></span>
                </li>
              </ul>
            </div>

            <div className="pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <a
                href="https://github.com/MananSingh2001"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-slate-200 hover:text-amber-300 border-b border-white/20 pb-0.5"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(2);
                  onInspect("open-source");
                }}
                className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-amber-200 hover:text-amber-300 border-b border-amber-400/40 pb-0.5 cursor-pointer"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
