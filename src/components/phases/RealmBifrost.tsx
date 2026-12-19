"use client";

import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_DATA } from "@/data/portfolio";

interface RealmBifrostProps {
  onEnterYggdrasil: () => void;
  isActive: boolean;
}

const INLINE_METRICS = [
  "3 Yrs Exp",
  "2x Promoted",
  "446 Core Commits",
  "Vite OSS",
];

export function RealmBifrost({ onEnterYggdrasil }: RealmBifrostProps) {
  return (
    <div className="relative flex flex-col justify-between min-h-[calc(100dvh-56px)] md:min-h-0 md:h-full py-12 md:py-10">
      {/* Bifrost prism horizontal light-beam reveal (non-blocking) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-[2px] overflow-hidden"
      >
        <div
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, #38BDF8 32%, #F5C451 58%, #A855F7 80%, transparent 100%)",
          }}
          className="h-full w-full animate-bifrost-beam shadow-[0_0_24px_rgba(245,196,81,0.75)]"
        />
      </div>

      <div className="hidden md:block h-6" />

      {/* Left-framed dramatic hero (tree shines freely on the right 45%) */}
      <div className="max-w-[590px] my-auto text-legible">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F5C451]/90 uppercase mb-6 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-gradient-to-r from-[#F5C451] to-transparent" />
          <span>Full-Stack Engineer // Production AI</span>
        </p>

        <h1 className="font-display text-5xl sm:text-6xl lg:text-[78px] font-bold tracking-[0.045em] leading-[1.03] gold-glow-text">
          <span className="bg-gradient-to-r from-[#FFF9E6] via-[#F5C451] to-[#38BDF8] bg-clip-text text-transparent">
            MANAN
            <br />
            SINGH
          </span>
        </h1>

        <p className="mt-5 font-mono text-xs sm:text-sm tracking-[0.06em] text-[#38BDF8]/95">
          {HERO_DATA.role}
        </p>

        <p className="mt-5 max-w-lg text-base sm:text-[17px] leading-[1.7] text-slate-200/88 font-light">
          Enterprise micro-frontend platforms, zero-trust IAM layers, and
          production LangGraph + MCP agents built to ship with measurable reliability.
        </p>

        {/* Razor-sharp inline typographic metric strip separated by glowing gold dots */}
        <div
          aria-label="Key career highlights"
          className="mt-8 flex flex-wrap items-center gap-x-3.5 gap-y-2 font-mono text-[11px] sm:text-xs tracking-[0.06em] text-amber-100/90"
        >
          {INLINE_METRICS.map((item, idx) => (
            <span key={item} className="inline-flex items-center gap-3.5">
              <span>{item}</span>
              {idx < INLINE_METRICS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#F5C451] shadow-[0_0_8px_rgba(245,196,81,0.95)]"
                />
              )}
            </span>
          ))}
        </div>

        {/* Hairline separator */}
        <div aria-hidden="true" className="mt-7 h-px w-64 hairline-gold" />

        {/* Clean, airy CTAs */}
        <div className="mt-7 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={onEnterYggdrasil}
            className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#F5C451] via-[#F59E0B] to-[#E5A935] px-6 py-3 font-mono text-xs sm:text-[13px] font-semibold tracking-wider text-[#04060B] shadow-[0_0_32px_rgba(245,196,81,0.34)] hover:shadow-[0_0_46px_rgba(245,196,81,0.58)] hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]"
          >
            <span>Enter Yggdrasil</span>
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </button>

          <div className="flex items-center gap-5">
            {HERO_DATA.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.external ? "_blank" : undefined}
                rel={social.external ? "noopener noreferrer" : undefined}
                className="group inline-flex items-center gap-1 font-mono text-xs tracking-wider text-slate-300 hover:text-[#F5C451] border-b border-white/15 hover:border-[#F5C451]/70 pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded-sm"
              >
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-500 group-hover:text-[#F5C451] transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom whisper-thin golden thread */}
      <div className="mt-12 md:mt-0 flex items-center justify-between pt-4">
        <button
          type="button"
          onClick={onEnterYggdrasil}
          className="inline-flex items-center gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.24em] text-amber-200/75 hover:text-[#F5C451] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451] shadow-[0_0_10px_rgba(245,196,81,0.95)] animate-pulse" />
          <span>SCROLL TO ASCEND</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#F5C451] animate-thread-ascend" />
        </button>

        <span className="hidden sm:inline font-mono text-[10px] tracking-[0.2em] text-slate-500/90">
          00 {"//"} BIFROST
        </span>
      </div>
    </div>
  );
}
