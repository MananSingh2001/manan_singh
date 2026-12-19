"use client";

import { ArrowUpRight } from "lucide-react";
import { PHASES } from "@/data/phases";

interface GlobalHudProps {
  activePhase: number;
  goToPhase: (index: number) => void;
}

export function GlobalHud({ activePhase, goToPhase }: GlobalHudProps) {
  return (
    <>
      {/* Top Bar */}
      <header className="fixed top-0 inset-x-0 z-30 h-16 px-5 sm:px-8 md:px-10 flex items-center justify-between pointer-events-none">
        {/* Left: Wordmark + pulsing status */}
        <div className="flex items-center gap-3.5 sm:gap-4 pointer-events-auto min-w-0">
          <button
            type="button"
            onClick={() => goToPhase(0)}
            className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-slate-100 hover:text-amber-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded"
            aria-label="Return to phase 00 BIFROST"
          >
            MANAN SINGH
          </button>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-3.5 w-px bg-white/15"
          />

          <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-slate-400">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse-star" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="tracking-wider">BENGALURU, IN {"//"} REMOTE</span>
          </div>
        </div>

        {/* Right: Minimal pill buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3 pointer-events-auto shrink-0">
          <a
            href="/Manan_Singh_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.03] backdrop-blur-sm px-3.5 py-1.5 font-mono text-xs text-slate-200 hover:border-amber-400/50 hover:text-amber-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
          >
            <span>Resume.pdf</span>
            <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
          </a>

          <button
            type="button"
            onClick={() => goToPhase(5)}
            className="inline-flex items-center rounded-full border border-amber-400/35 bg-amber-400/[0.08] backdrop-blur-sm px-4 py-1.5 font-mono text-xs text-amber-200 hover:border-amber-400/70 hover:bg-amber-400/[0.16] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
          >
            Contact
          </button>
        </div>
      </header>

      {/* Right-Edge Node Rail */}
      <nav
        aria-label="Phase navigation"
        className="fixed right-6 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-end gap-4"
      >
        {PHASES.map((phase) => {
          const isActive = phase.index === activePhase;
          const shortLabel = phase.railLabel;

          return (
            <button
              key={phase.id}
              type="button"
              onClick={() => goToPhase(phase.index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Jump to ${phase.label}`}
              className="group flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 rounded px-1 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.16em] uppercase transition-all duration-300 ${
                  isActive
                    ? "text-amber-300 opacity-100 translate-x-0"
                    : "text-slate-300/80 opacity-0 translate-x-2 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              >
                {shortLabel}
              </span>

              <span
                className={`relative flex h-3.5 w-3.5 items-center justify-center rounded-full transition-all duration-300 ${
                  isActive
                    ? "border border-amber-400/70 shadow-[0_0_14px_rgba(245,158,11,0.75)]"
                    : "border border-transparent group-hover:border-white/25"
                }`}
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? "h-2 w-2 bg-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.95)]"
                      : "h-1.5 w-1.5 bg-white/30 group-hover:bg-amber-200/80"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
