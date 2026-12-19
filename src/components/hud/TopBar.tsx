"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { CONTACT_DATA, HERO_DATA } from "@/data/portfolio";

interface TopBarProps {
  onSelectRealm: (index: number) => void;
  onOpenOracle: () => void;
}

export function TopBar({ onSelectRealm, onOpenOracle }: TopBarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-14 px-5 sm:px-8 md:px-10 flex items-center justify-between bg-gradient-to-b from-[#04060B]/70 via-[#04060B]/28 to-transparent backdrop-blur-[6px]">
      {/* Left: Minimal Wordmark + status pulse */}
      <div className="flex items-center gap-4 min-w-0">
        <button
          type="button"
          onClick={() => onSelectRealm(0)}
          className="group flex items-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded"
          aria-label="Return to Realm 00 BIFROST"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5C451] shadow-[0_0_12px_rgba(245,196,81,0.9)] group-hover:scale-125 transition-transform" />
          <span className="font-display text-xs sm:text-sm font-semibold tracking-[0.22em] text-slate-100 group-hover:text-[#F5C451] transition-colors">
            {HERO_DATA.wordmark}
          </span>
        </button>

        <span aria-hidden="true" className="hidden sm:inline-block h-3 w-px bg-white/12" />

        <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] tracking-[0.14em] text-slate-300/80">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75 animate-pulse-star" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          </span>
          <span className="truncate">{HERO_DATA.location}</span>
        </div>
      </div>

      {/* Right: Sheer actions */}
      <div className="flex items-center gap-3 sm:gap-5 shrink-0">
        <button
          type="button"
          onClick={onOpenOracle}
          className="group inline-flex items-center gap-1.5 font-mono text-[11px] sm:text-xs text-amber-100/85 hover:text-[#F5C451] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded px-1.5 py-1"
          aria-label="Open The Oracle grounded agent (Command K)"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" />
          <span className="hidden sm:inline text-slate-500">⌘K</span>
          <span>Ask Oracle</span>
        </button>

        <a
          href={CONTACT_DATA.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono text-[11px] sm:text-xs text-cyan-200/90 hover:text-[#38BDF8] border-b border-[#38BDF8]/35 hover:border-[#38BDF8] pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]/70 rounded-sm"
        >
          <span>Resume.pdf</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}
