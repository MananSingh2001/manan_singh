"use client";

import { ArrowUpRight, Sparkles } from "lucide-react";
import { CONTACT_DATA, HERO_DATA } from "@/data/portfolio";

interface TopBarProps {
  onSelectPhase: (index: number) => void;
  onOpenAgent: () => void;
}

export function TopBar({ onSelectPhase, onOpenAgent }: TopBarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 h-14 px-4 sm:px-6 md:px-8 flex items-center justify-between border-b border-white/[0.07] bg-[#07090E]/75 backdrop-blur-md">
      {/* Left: Brand + live status */}
      <div className="flex items-center gap-3 sm:gap-4 min-w-0">
        <button
          type="button"
          onClick={() => onSelectPhase(0)}
          className="group flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-slate-100 hover:text-cyan-300 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 rounded"
          aria-label="Return to phase 00 INIT"
        >
          <span className="inline-block h-2 w-2 rounded-[2px] bg-gradient-to-br from-cyan-400 to-amber-400 group-hover:scale-110 transition-transform" />
          <span>{HERO_DATA.systemName}</span>
        </button>

        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-3.5 w-px bg-white/10"
        />

        <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse-ring" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-emerald-400/95">{HERO_DATA.statusText}</span>
          <span className="text-slate-600">{"//"}</span>
          <span className="truncate">{HERO_DATA.location}</span>
        </div>
      </div>

      {/* Right: Command palette + Resume */}
      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenAgent}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#0F141F]/90 px-2.5 sm:px-3 py-1.5 font-mono text-[11px] sm:text-xs text-slate-300 hover:border-amber-400/40 hover:text-amber-200 hover:bg-amber-400/[0.06] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60"
          aria-label="Open grounded portfolio agent (Command K)"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-400" />
          <kbd className="hidden sm:inline font-mono text-[10px] px-1 py-0.5 rounded bg-white/[0.06] text-slate-400 border border-white/[0.08]">
            ⌘K
          </kbd>
          <span>Ask Agent</span>
        </button>

        <a
          href={CONTACT_DATA.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg border border-cyan-400/25 bg-cyan-400/[0.07] px-2.5 sm:px-3 py-1.5 font-mono text-[11px] sm:text-xs text-cyan-300 hover:border-cyan-400/55 hover:bg-cyan-400/[0.14] hover:text-cyan-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <span>Resume.pdf</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </header>
  );
}
