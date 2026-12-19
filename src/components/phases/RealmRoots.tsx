"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ROOT_BRANCHES, ROOTS_COMPANY, type RealmTone } from "@/data/portfolio";

interface RealmRootsProps {
  isActive: boolean;
  selectedBranchIndex: number;
  onSelectBranch: (index: number) => void;
}

const toneStyle: Record<
  RealmTone,
  { text: string; dot: string; hairline: string; wash: string }
> = {
  gold: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451] shadow-[0_0_16px_rgba(245,196,81,0.95)]",
    hairline: "hairline-gold",
    wash: "from-[#F5C451]/[0.09] via-transparent to-transparent",
  },
  cyan: {
    text: "text-[#38BDF8]",
    dot: "bg-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.95)]",
    hairline: "hairline-cyan",
    wash: "from-[#38BDF8]/[0.09] via-transparent to-transparent",
  },
  emerald: {
    text: "text-[#10B981]",
    dot: "bg-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.95)]",
    hairline: "hairline-emerald",
    wash: "from-[#10B981]/[0.09] via-transparent to-transparent",
  },
  dual: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451]",
    hairline: "hairline-gold",
    wash: "from-[#F5C451]/[0.08] via-transparent to-transparent",
  },
};

export function RealmRoots({
  isActive,
  selectedBranchIndex,
  onSelectBranch,
}: RealmRootsProps) {
  const detailRef = useRef<HTMLDivElement | null>(null);
  const active = ROOT_BRANCHES[selectedBranchIndex] ?? ROOT_BRANCHES[0];
  const activeTone = toneStyle[active.tone];

  useEffect(() => {
    if (!detailRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        detailRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }, detailRef);

    return () => ctx.revert();
  }, [selectedBranchIndex, isActive]);

  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6 text-legible">
      {/* Header */}
      <div className="mb-7 flex flex-col lg:flex-row lg:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#38BDF8] uppercase mb-2 flex items-center gap-3">
            <span className="inline-block h-px w-7 bg-gradient-to-r from-[#38BDF8] to-transparent" />
            <span>02 {"//"} THE ROOTS</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-[0.025em] text-slate-50">
            {ROOTS_COMPANY.name}
            <span className="mx-3 font-sans font-extralight text-slate-600">{"//"}</span>
            <span className="font-sans text-xl sm:text-2xl font-normal text-slate-200">
              {ROOTS_COMPANY.role}
            </span>
          </h2>
        </div>

        <p className="font-mono text-[11px] text-slate-400">
          <span>{ROOTS_COMPANY.period}</span>
          <span className="mx-2.5 text-[#F5C451]">•</span>
          <span className="text-[#10B981]">{ROOTS_COMPANY.tenureTag}</span>
        </p>
      </div>

      {/* Borderless Split Spatial Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* Left: Luminous vertical root branch rail (no opaque boxes!) */}
        <div
          role="tablist"
          aria-label="HCLSoftware engineering branches"
          className="relative md:col-span-4 flex flex-col md:border-l md:border-white/[0.1] md:pl-5 gap-1.5"
        >
          {ROOT_BRANCHES.map((branch, idx) => {
            const isSelected = idx === selectedBranchIndex;
            const tone = toneStyle[branch.tone];

            return (
              <button
                key={branch.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectBranch(idx)}
                className={`group relative text-left py-3.5 px-3 md:px-0 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded ${
                  isSelected ? "opacity-100" : "opacity-60 hover:opacity-100"
                }`}
              >
                {/* Glowing node pinned to vertical root spine */}
                <span
                  aria-hidden="true"
                  className={`hidden md:block absolute -left-[25px] top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                    isSelected ? `${tone.dot} scale-110` : "bg-slate-600 group-hover:bg-slate-300"
                  }`}
                />

                <span
                  className={`block font-mono text-[10px] tracking-[0.16em] ${
                    isSelected ? tone.text : "text-slate-500"
                  }`}
                >
                  {branch.nodeCode}
                </span>
                <span
                  className={`mt-1 block text-base font-semibold tracking-tight transition-colors ${
                    isSelected ? "text-white" : "text-slate-300 group-hover:text-white"
                  }`}
                >
                  {branch.title}
                </span>
                <span className="mt-0.5 block font-mono text-[10px] text-slate-400">
                  {branch.headlineMetric.value} · {branch.domain}
                </span>

                {/* Subtle hairline under active item */}
                {isSelected && (
                  <span
                    aria-hidden="true"
                    className={`mt-3 block h-px w-full ${tone.hairline}`}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Right: Open translucent spatial spotlight */}
        <div className="md:col-span-8 relative spatial-stage rounded-2xl px-6 py-7 sm:px-8 sm:py-8 overflow-hidden md:min-h-[330px] flex flex-col justify-between">
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeTone.wash}`}
          />
          <div aria-hidden="true" className={`absolute top-0 left-0 right-0 h-px ${activeTone.hairline}`} />

          <div ref={detailRef} role="tabpanel" aria-label={active.title} className="relative">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 border-b border-white/[0.08]">
              <div>
                <p className={`font-mono text-[10px] tracking-[0.18em] uppercase ${activeTone.text}`}>
                  {active.nodeCode} {"//"} {active.domain}
                </p>
                <div className={`mt-1 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[0.02em] leading-none ${activeTone.text}`}>
                  {active.headlineMetric.value}
                </div>
              </div>
              <span className="font-mono text-xs text-slate-300/90">
                {active.headlineMetric.label}
              </span>
            </div>

            <p className="mt-3 font-mono text-[11px] text-slate-400">
              {active.headlineMetric.context}
            </p>

            <ul className="mt-5 space-y-3">
              {active.bullets.map((bullet) => (
                <li
                  key={bullet}
                  className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-200/92 font-light"
                >
                  <span
                    aria-hidden="true"
                    className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${activeTone.dot}`}
                  />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Clean dot-separated inline stack */}
          <div className="relative mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-slate-300/85">
            {active.stack.map((tech, idx) => (
              <span key={tech} className="inline-flex items-center gap-2.5">
                <span>{tech}</span>
                {idx < active.stack.length - 1 && (
                  <span className="h-0.5 w-0.5 rounded-full bg-[#F5C451]/70" />
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
