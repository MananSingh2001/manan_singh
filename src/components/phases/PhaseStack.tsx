"use client";

import { useState } from "react";
import { TECH_CATEGORIES, type AccentTone } from "@/data/portfolio";

interface PhaseStackProps {
  isActive: boolean;
}

const bentoSpans = [
  "md:col-span-3",
  "md:col-span-3",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-3",
  "md:col-span-3",
];

const accentHover: Record<
  AccentTone,
  { border: string; label: string; dot: string; glow: string }
> = {
  gold: {
    border: "border-amber-400/55 shadow-[0_0_24px_rgba(245,158,11,0.12)]",
    label: "text-amber-300",
    dot: "bg-amber-400",
    glow: "from-amber-400/[0.09] via-transparent to-transparent",
  },
  cyan: {
    border: "border-cyan-400/55 shadow-[0_0_24px_rgba(56,189,248,0.12)]",
    label: "text-cyan-300",
    dot: "bg-cyan-400",
    glow: "from-cyan-400/[0.09] via-transparent to-transparent",
  },
  emerald: {
    border: "border-emerald-400/55 shadow-[0_0_24px_rgba(16,185,129,0.12)]",
    label: "text-emerald-300",
    dot: "bg-emerald-400",
    glow: "from-emerald-400/[0.09] via-transparent to-transparent",
  },
  dual: {
    border: "border-cyan-400/55 shadow-[0_0_24px_rgba(56,189,248,0.12)]",
    label: "text-cyan-200",
    dot: "bg-cyan-400",
    glow: "from-cyan-400/[0.08] via-amber-400/[0.05] to-transparent",
  },
};

export function PhaseStack({}: PhaseStackProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-amber-400 uppercase mb-1.5">
            03 // DEPENDENCIES
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-50">
            Technical Arsenal
          </h2>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          7 domains · hover a node to isolate
        </p>
      </div>

      {/* Symmetrical 7-card Bento Matrix: 2 + 3 + 2 on desktop */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3"
        onMouseLeave={() => setHoveredId(null)}
      >
        {TECH_CATEGORIES.map((category, idx) => {
          const isHovered = hoveredId === category.id;
          const isDimmed = hoveredId !== null && !isHovered;
          const style = accentHover[category.accent];

          return (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredId(category.id)}
              className={`relative glass-panel rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 ${
                bentoSpans[idx] ?? "md:col-span-2"
              } ${
                isHovered
                  ? `${style.border} opacity-100 scale-[1.01]`
                  : isDimmed
                  ? "border-white/[0.05] opacity-45"
                  : "border-white/[0.08] opacity-100"
              }`}
            >
              {/* Soft glow gradient when illuminated */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br transition-opacity duration-300 ${style.glow} ${
                  isHovered ? "opacity-100" : "opacity-0"
                }`}
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`font-mono text-[10px] tracking-[0.14em] ${style.label}`}>
                    {category.code}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-opacity ${style.dot} ${
                      isHovered ? "opacity-100" : "opacity-55"
                    }`}
                  />
                </div>
                <h3 className="text-sm sm:text-[15px] font-bold tracking-tight text-slate-100 mb-3">
                  {category.title}
                </h3>

                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className={`rounded-md border px-2 py-1 font-mono text-[10px] sm:text-[11px] transition-colors ${
                        isHovered
                          ? "border-white/20 bg-white/[0.07] text-slate-100"
                          : "border-white/[0.07] bg-white/[0.025] text-slate-300"
                      }`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
