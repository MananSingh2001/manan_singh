"use client";

import { PHASES, type AccentTone } from "@/data/portfolio";

interface NodeRailProps {
  activePhase: number;
  onSelectPhase: (index: number) => void;
}

const activeColorMap: Record<AccentTone, { dot: string; text: string; ring: string }> = {
  cyan: {
    dot: "bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.85)]",
    text: "text-cyan-300",
    ring: "border-cyan-400/60",
  },
  gold: {
    dot: "bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.85)]",
    text: "text-amber-300",
    ring: "border-amber-400/60",
  },
  dual: {
    dot: "bg-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.8)]",
    text: "text-cyan-200",
    ring: "border-amber-400/50",
  },
  emerald: {
    dot: "bg-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.85)]",
    text: "text-emerald-300",
    ring: "border-emerald-400/60",
  },
};

export function NodeRail({ activePhase, onSelectPhase }: NodeRailProps) {
  const progressPct = (activePhase / (PHASES.length - 1)) * 100;

  return (
    <nav
      aria-label="Execution graph phases"
      className="hidden md:flex fixed right-5 lg:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end"
    >
      <div className="relative flex flex-col gap-5 py-1">
        {/* Vertical spine track */}
        <span
          aria-hidden="true"
          className="absolute right-[7px] top-3 bottom-3 w-px bg-white/[0.09]"
        />
        {/* Active spine progression */}
        <span
          aria-hidden="true"
          style={{ height: `${progressPct}%` }}
          className="absolute right-[7px] top-3 max-h-[calc(100%-24px)] w-px bg-gradient-to-b from-cyan-400 via-amber-400 to-emerald-400 transition-[height] duration-500 ease-out"
        />

        {PHASES.map((phase) => {
          const isActive = phase.index === activePhase;
          const isCompleted = phase.index < activePhase;
          const tone = activeColorMap[phase.accent];

          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => onSelectPhase(phase.index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Jump to ${phase.code} ${phase.label}`}
              className="group relative flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded px-1 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.14em] transition-all duration-300 ${
                  isActive
                    ? `${tone.text} font-semibold translate-x-0 opacity-100`
                    : isCompleted
                    ? "text-slate-400 opacity-75 group-hover:opacity-100 group-hover:text-slate-200"
                    : "text-slate-500 opacity-55 group-hover:opacity-100 group-hover:text-slate-300"
                }`}
              >
                <span className="mr-1.5 text-slate-600 group-hover:text-slate-400">
                  {phase.code}
                </span>
                {phase.label}
              </span>

              <span
                className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? `${tone.ring} bg-[#07090E]`
                    : isCompleted
                    ? "border-white/25 bg-[#0F141F]"
                    : "border-white/15 bg-[#07090E] group-hover:border-white/40"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? `${tone.dot} scale-110`
                      : isCompleted
                      ? "bg-slate-400"
                      : "bg-slate-600 group-hover:bg-slate-300"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
