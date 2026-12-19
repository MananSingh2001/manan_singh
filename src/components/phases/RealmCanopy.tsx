"use client";

import { useState } from "react";
import { CANOPY_CATEGORIES, type RealmTone } from "@/data/portfolio";

interface RealmCanopyProps {
  isActive: boolean;
}

const toneStyle: Record<
  RealmTone,
  { text: string; dot: string; hairline: string }
> = {
  gold: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451] shadow-[0_0_12px_rgba(245,196,81,0.9)]",
    hairline: "hairline-gold",
  },
  cyan: {
    text: "text-[#38BDF8]",
    dot: "bg-[#38BDF8] shadow-[0_0_12px_rgba(56,189,248,0.9)]",
    hairline: "hairline-cyan",
  },
  emerald: {
    text: "text-[#10B981]",
    dot: "bg-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.9)]",
    hairline: "hairline-emerald",
  },
  dual: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451]",
    hairline: "hairline-gold",
  },
};

export function RealmCanopy({}: RealmCanopyProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6 text-legible">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F5C451] uppercase mb-2 flex items-center gap-3">
            <span className="inline-block h-px w-7 bg-gradient-to-r from-[#F5C451] to-transparent" />
            <span>03 {"//"} THE CANOPY</span>
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.025em] text-slate-50 gold-glow-text">
            Technical Arsenal
          </h2>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          7 celestial branches · hover to focus
        </p>
      </div>

      {/* Airy Borderless Typographic Matrix (2 + 3 + 2 on desktop) */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-x-8 gap-y-7"
        onMouseLeave={() => setHoveredId(null)}
      >
        {CANOPY_CATEGORIES.map((category, idx) => {
          const isHovered = hoveredId === category.id;
          const isDimmed = hoveredId !== null && !isHovered;
          const style = toneStyle[category.tone];
          const span =
            idx < 2 || idx >= 5 ? "md:col-span-3" : "md:col-span-2";

          return (
            <div
              key={category.id}
              onMouseEnter={() => setHoveredId(category.id)}
              className={`group relative pt-4 transition-opacity duration-300 ${span} ${
                isDimmed ? "opacity-35" : "opacity-100"
              }`}
            >
              {/* Razor-thin glowing top hairline */}
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-px transition-opacity duration-300 ${
                  isHovered
                    ? `${style.hairline} opacity-100`
                    : "bg-white/[0.12] opacity-80"
                }`}
              />

              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className={`font-mono text-[10px] tracking-[0.16em] ${style.text}`}>
                  {category.code}
                </span>
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${style.dot} ${
                    isHovered ? "scale-125 opacity-100" : "opacity-55"
                  }`}
                />
              </div>

              <h3 className="text-base sm:text-lg font-semibold tracking-tight text-white mb-2.5">
                {category.title}
              </h3>

              {/* Clean typographic dot-separated list (NO pill clutter!) */}
              <p className="text-[13px] sm:text-sm leading-[1.85] text-slate-300/90 font-light">
                {category.skills.map((skill, sIdx) => (
                  <span key={skill}>
                    <span
                      className={`transition-colors ${
                        isHovered ? "text-white" : "text-slate-300/90"
                      }`}
                    >
                      {skill}
                    </span>
                    {sIdx < category.skills.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="mx-2 text-[#F5C451]/60 select-none"
                      >
                        ·
                      </span>
                    )}
                  </span>
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
