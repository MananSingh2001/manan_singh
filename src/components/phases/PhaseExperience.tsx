"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Building2, CheckCircle2, Cpu, Layers, ShieldCheck, Gauge } from "lucide-react";
import {
  EXPERIENCE_COMPANY,
  EXPERIENCE_SYSTEMS,
  type AccentTone,
} from "@/data/portfolio";

interface PhaseExperienceProps {
  isActive: boolean;
  selectedSystemIndex: number;
  onSelectSystem: (index: number) => void;
}

const nodeIcons = [Cpu, Layers, ShieldCheck, Gauge];

const toneClasses: Record<
  AccentTone,
  { border: string; text: string; bg: string; dot: string; pill: string }
> = {
  gold: {
    border: "border-amber-400/50",
    text: "text-amber-300",
    bg: "bg-amber-400/[0.08]",
    dot: "bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.7)]",
    pill: "border-amber-400/25 bg-amber-400/[0.07] text-amber-200",
  },
  cyan: {
    border: "border-cyan-400/50",
    text: "text-cyan-300",
    bg: "bg-cyan-400/[0.08]",
    dot: "bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.7)]",
    pill: "border-cyan-400/25 bg-cyan-400/[0.07] text-cyan-200",
  },
  emerald: {
    border: "border-emerald-400/50",
    text: "text-emerald-300",
    bg: "bg-emerald-400/[0.08]",
    dot: "bg-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.7)]",
    pill: "border-emerald-400/25 bg-emerald-400/[0.07] text-emerald-200",
  },
  dual: {
    border: "border-cyan-400/45",
    text: "text-cyan-200",
    bg: "bg-gradient-to-br from-cyan-400/[0.08] to-amber-400/[0.07]",
    dot: "bg-cyan-400 shadow-[0_0_10px_rgba(56,189,248,0.65)]",
    pill: "border-white/15 bg-white/[0.05] text-slate-200",
  },
};

export function PhaseExperience({
  isActive,
  selectedSystemIndex,
  onSelectSystem,
}: PhaseExperienceProps) {
  const detailRef = useRef<HTMLDivElement | null>(null);
  const activeSystem = EXPERIENCE_SYSTEMS[selectedSystemIndex] ?? EXPERIENCE_SYSTEMS[0];
  const activeTone = toneClasses[activeSystem.accent];

  useEffect(() => {
    if (!detailRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }, detailRef);

    return () => ctx.revert();
  }, [selectedSystemIndex, isActive]);

  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-cyan-400 uppercase mb-1.5">
            02 // EXECUTION_LOG
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-50 flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span>{EXPERIENCE_COMPANY.name}</span>
            <span className="text-slate-600 font-light">{"//"}</span>
            <span className="text-xl sm:text-2xl lg:text-[28px] font-semibold text-slate-200">
              {EXPERIENCE_COMPANY.role}
            </span>
          </h2>
          <p className="mt-1.5 font-mono text-[11px] sm:text-xs text-slate-400">
            {EXPERIENCE_COMPANY.period}
            <span className="mx-2 text-slate-600">·</span>
            <span className="text-emerald-400">{EXPERIENCE_COMPANY.tenureTag}</span>
          </p>
        </div>

        <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-lg border border-white/[0.08] bg-[#0F141F]/80 px-3 py-1.5 font-mono text-[11px] text-slate-300">
          <Building2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
          <span>{EXPERIENCE_COMPANY.orgMetrics}</span>
        </div>
      </div>

      {/* Split Console: 35% Left / 65% Right on desktop */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 lg:gap-4 items-stretch">
        {/* Left: 4 clickable System Nodes */}
        <div
          role="tablist"
          aria-label="HCLSoftware engineering systems"
          className="md:col-span-4 grid grid-cols-2 md:grid-cols-1 gap-2.5"
        >
          {EXPERIENCE_SYSTEMS.map((sys, idx) => {
            const Icon = nodeIcons[idx] ?? Cpu;
            const isSelected = idx === selectedSystemIndex;
            const tone = toneClasses[sys.accent];

            return (
              <button
                key={sys.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectSystem(idx)}
                className={`group text-left rounded-xl border p-3 sm:p-3.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  isSelected
                    ? `${tone.border} ${tone.bg} shadow-[0_0_24px_rgba(7,9,14,0.65)]`
                    : "border-white/[0.08] bg-[#0F141F]/65 hover:border-white/20 hover:bg-[#141B29]/75"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`font-mono text-[10px] tracking-[0.14em] ${
                      isSelected ? tone.text : "text-slate-500"
                    }`}
                  >
                    {sys.nodeCode}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-all ${
                      isSelected ? tone.dot : "bg-slate-600 group-hover:bg-slate-400"
                    }`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? tone.text : "text-slate-500 group-hover:text-slate-300"
                    }`}
                  />
                  <span
                    className={`text-xs sm:text-sm font-semibold leading-snug ${
                      isSelected ? "text-slate-50" : "text-slate-300 group-hover:text-slate-100"
                    }`}
                  >
                    <span className="hidden md:inline">{sys.title}</span>
                    <span className="md:hidden">{sys.shortTitle}</span>
                  </span>
                </div>
                <p className="hidden md:block mt-1 pl-6 font-mono text-[10px] text-slate-500 truncate">
                  {sys.domain}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right: Active System Detail Panel (fixed min-h on desktop prevents layout shift) */}
        <div className="md:col-span-8 glass-panel rounded-2xl p-5 lg:p-6 flex flex-col justify-between md:min-h-[340px]">
          <div ref={detailRef} role="tabpanel" aria-label={activeSystem.title}>
            {/* Panel header + Headline Metric Callout */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-4 border-b border-white/[0.08]">
              <div>
                <p className={`font-mono text-[10px] tracking-[0.16em] uppercase ${activeTone.text}`}>
                  {activeSystem.nodeCode} {"//"} {activeSystem.domain}
                </p>
                <h3 className="mt-1 text-xl lg:text-2xl font-bold tracking-tight text-slate-50">
                  {activeSystem.title}
                </h3>
              </div>

              <div className={`shrink-0 rounded-xl border px-3.5 py-2.5 ${activeTone.border} ${activeTone.bg}`}>
                <div className={`font-mono text-lg font-bold leading-none ${activeTone.text}`}>
                  {activeSystem.headlineMetric.value}
                </div>
                <div className="mt-1 font-mono text-[10px] text-slate-300">
                  {activeSystem.headlineMetric.label}
                </div>
              </div>
            </div>

            <p className="mt-3.5 text-xs font-mono text-slate-400">
              {activeSystem.headlineMetric.context}
            </p>

            {/* Architecture bullets */}
            <ul className="mt-4 space-y-3">
              {activeSystem.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-2.5 text-[13px] sm:text-sm leading-relaxed text-slate-200/95"
                >
                  <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${activeTone.text}`} />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack pills */}
          <div className="mt-5 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
            {activeSystem.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-md border px-2.5 py-1 font-mono text-[10px] sm:text-[11px] ${activeTone.pill}`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
