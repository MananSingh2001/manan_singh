"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight } from "lucide-react";

interface PhaseHeroProps {
  isActive: boolean;
  onEnter: () => void;
}

const HERO_METRICS = [
  { value: "3 Yrs", label: "Full-Stack & AI", tone: "text-[#F59E0B]" },
  { value: "2x Promoted", label: "Under 3 Years", tone: "text-[#10B981]" },
  { value: "446 Commits", label: "#1 Core Repo Contributor", tone: "text-[#38BDF8]" },
  { value: "79k+ ★ OSS", label: "Vite & MCP Registry", tone: "text-[#F9A8D4]" },
];

const TELEMETRY_BADGES = [
  { label: "LCP 4.2s → 1.7s", tone: "border-emerald-400/30 text-emerald-300" },
  { label: "Releases -75%", tone: "border-amber-400/30 text-amber-200" },
  { label: "RAG MRR 0.94", tone: "border-pink-400/30 text-pink-200" },
  { label: "10+ Teams Enabled", tone: "border-cyan-400/30 text-cyan-200" },
];

export function PhaseHero({ isActive, onEnter }: PhaseHeroProps) {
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
      aria-label="00 // SEED"
      aria-hidden={!isActive}
      className="fixed inset-0 z-20 flex items-center pointer-events-none"
    >
      <div
        ref={stageRef}
        className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-5 opacity-0 pointer-events-none"
      >
        <div className="flex items-center gap-3 mb-3">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gradient-to-r from-[#F59E0B] to-amber-200/40 shrink-0"
          />
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-amber-300/90 uppercase">
            00 {"//"} SEED — FULL ENGINEERING SNAPSHOT
          </p>
        </div>

        <h1 className="font-sans text-5xl sm:text-6xl lg:text-[70px] font-bold tracking-[-0.03em] leading-[1.0] bg-gradient-to-r from-white via-[#FEF3C7] to-[#F59E0B] bg-clip-text text-transparent">
          MANAN SINGH
        </h1>

        <p className="mt-2.5 font-mono text-xs sm:text-sm tracking-[0.04em] text-[#38BDF8]">
          Senior Software Engineer I @ HCLSoftware
        </p>

        <p className="mt-3.5 max-w-2xl text-[14.5px] sm:text-[15.5px] leading-[1.62] text-slate-200/92 font-light">
          Software engineer building enterprise platform products end to end — a
          Module Federation micro-frontend architecture that 10+ teams ship on
          independently, secured by Keycloak/OIDC IAM and a GraphQL BFF. Also
          architecting HCLSoftware&apos;s production LangGraph &amp; MCP multi-agent
          DevOps runtime.
        </p>

        {/* 4 Core Metric Blocks */}
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {HERO_METRICS.map((m) => (
            <div key={m.value} className="py-3.5 px-3 first:pl-0 lg:px-4">
              <div className={`font-sans text-xl sm:text-2xl font-bold tracking-tight ${m.tone}`}>
                {m.value}
              </div>
              <div className="mt-0.5 font-mono text-[10px] sm:text-[11px] text-slate-400">
                {m.label}
              </div>
            </div>
          ))}
        </div>

        {/* Compact Impact Telemetry Strip */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="font-mono text-[9.5px] tracking-[0.16em] text-slate-500 uppercase mr-1">
            LIVE TELEMETRY {"//"}
          </span>
          {TELEMETRY_BADGES.map((b) => (
            <span
              key={b.label}
              className={`inline-flex items-center gap-1.5 rounded-full border bg-white/[0.025] px-2.5 py-1 font-mono text-[10px] ${b.tone}`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-current opacity-85" />
              <span>{b.label}</span>
            </span>
          ))}
        </div>

        {/* CTA Row */}
        <div className="mt-5 flex flex-wrap items-center gap-4 sm:gap-5">
          <button
            type="button"
            onClick={onEnter}
            className="group inline-flex items-center gap-2 rounded-full bg-[#F59E0B] px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-[#05070C] shadow-[0_0_26px_rgba(245,158,11,0.36)] hover:shadow-[0_0_38px_rgba(245,158,11,0.55)] hover:bg-amber-400 transition-all cursor-pointer"
          >
            <span>Watch It Grow</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <a
            href="/Manan_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2.5 font-mono text-xs text-slate-100 hover:border-amber-400/60 hover:text-amber-200 transition-colors"
          >
            <span>Resume.pdf</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
          </a>

          <a
            href="https://github.com/MananSingh2001"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-xs text-slate-300 hover:text-amber-300 border-b border-white/15 hover:border-amber-400 pb-0.5 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-amber-300" />
          </a>

          <a
            href="https://linkedin.com/in/manan-singh-sde"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-xs text-slate-300 hover:text-cyan-300 border-b border-white/15 hover:border-cyan-400 pb-0.5 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-cyan-300" />
          </a>
        </div>

        {/* Direct Contact Sub-Bar */}
        <div className="mt-5 pt-3 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10.5px] text-slate-400">
          <span>Bengaluru, IN (Remote)</span>
          <span className="text-amber-400/60">·</span>
          <a href="tel:+917511171333" className="hover:text-slate-100 transition-colors">
            +91 75111 71333
          </a>
          <span className="text-amber-400/60">·</span>
          <a
            href="mailto:singhmanan2001@gmail.com"
            className="text-slate-200 hover:text-amber-300 transition-colors"
          >
            singhmanan2001@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
