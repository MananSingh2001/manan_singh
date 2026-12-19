"use client";

import { ArrowDown, ArrowUpRight, Terminal } from "lucide-react";
import { HERO_DATA, type AccentTone } from "@/data/portfolio";

interface PhaseInitProps {
  onEnterGraph: () => void;
  isActive: boolean;
}

const metricAccentClasses: Record<AccentTone, string> = {
  cyan: "text-cyan-300",
  gold: "text-amber-300",
  emerald: "text-emerald-300",
  dual: "text-cyan-200",
};

export function PhaseInit({ onEnterGraph }: PhaseInitProps) {
  return (
    <div className="relative flex flex-col justify-between min-h-[calc(100dvh-56px)] md:min-h-0 md:h-full py-10 md:py-8">
      {/* Non-blocking 0.4s horizontal cyan-to-gold energy beam intro */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-px overflow-hidden"
      >
        <div className="h-full w-full bg-gradient-to-r from-transparent via-cyan-400 via-55% to-amber-400 animate-energy-beam" />
      </div>

      {/* Top spacer for vertical optical centering on desktop */}
      <div className="hidden md:block h-4" />

      {/* Main Hero Stack */}
      <div className="max-w-3xl my-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.09] bg-[#0F141F]/80 px-3 py-1 mb-5">
          <Terminal className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.14em] text-slate-300 uppercase">
            {HERO_DATA.eyebrow}
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[-0.03em] leading-[1.02] text-slate-50">
          <span className="bg-gradient-to-r from-slate-50 via-slate-100 to-cyan-200 bg-clip-text text-transparent">
            {HERO_DATA.name}
          </span>
        </h1>

        <p className="mt-3 font-mono text-xs sm:text-sm text-amber-300/90 tracking-wide">
          {HERO_DATA.role}
        </p>

        <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
          {HERO_DATA.hook}
        </p>

        {/* Quick Metrics Strip */}
        <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 max-w-2xl">
          {HERO_DATA.metrics.map((metric) => (
            <div
              key={metric.label}
              className="glass-panel rounded-xl px-3.5 py-3 flex flex-col justify-between"
            >
              <span
                className={`font-mono text-lg sm:text-xl font-semibold tracking-tight ${metricAccentClasses[metric.accent]}`}
              >
                {metric.value}
              </span>
              <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-slate-400">
                {metric.label}
              </span>
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onEnterGraph}
            className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold text-[#07090E] shadow-[0_0_24px_rgba(56,189,248,0.28)] hover:shadow-[0_0_32px_rgba(56,189,248,0.45)] hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <span>Enter Graph</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          {HERO_DATA.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0F141F]/80 px-4 py-2.5 font-mono text-xs sm:text-sm text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
            >
              <span>{social.label}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>
          ))}
        </div>
      </div>

      {/* Bottom pulsing spine prompt */}
      <div className="mt-10 md:mt-0 flex items-center justify-between border-t border-white/[0.06] pt-4">
        <button
          type="button"
          onClick={onEnterGraph}
          className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] text-slate-400 hover:text-cyan-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>SCROLL TO EXECUTE</span>
          <ArrowDown className="h-3.5 w-3.5 text-cyan-400 animate-spine-pulse" />
        </button>

        <span className="hidden sm:inline font-mono text-[10px] tracking-[0.14em] text-slate-500">
          NODE_00 // INIT_READY
        </span>
      </div>
    </div>
  );
}
