"use client";

import { useState, useCallback } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileDown,
  RotateCcw,
} from "lucide-react";
import { CONTACT_DATA, HERO_DATA } from "@/data/portfolio";

interface PhaseConnectProps {
  onReplay: () => void;
  isActive: boolean;
}

export function PhaseConnect({ onReplay }: PhaseConnectProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = CONTACT_DATA.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
    }

    window.setTimeout(() => {
      setCopied(false);
    }, 2400);
  }, []);

  return (
    <div className="relative flex flex-col justify-between min-h-[calc(80dvh)] md:min-h-0 md:h-full py-10 md:py-8">
      {/* Spacer */}
      <div className="hidden md:block h-4" />

      {/* Center Finale */}
      <div className="max-w-3xl my-auto">
        {/* Pulsing Emerald Badge */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-1.5 mb-6">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse-ring" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-emerald-300">
            {CONTACT_DATA.badge}
          </span>
        </div>

        <p className="font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase mb-2">
          05 // CONNECT
        </p>

        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.03em] leading-[1.05] text-slate-50">
          {CONTACT_DATA.headline}
        </h2>

        <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-300/90">
          {CONTACT_DATA.subtext}
        </p>

        {/* Action Row */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`group inline-flex items-center gap-2.5 rounded-xl border px-4 py-3 font-mono text-xs sm:text-sm font-medium transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 ${
              copied
                ? "border-emerald-400/60 bg-emerald-400/15 text-emerald-200 shadow-[0_0_24px_rgba(16,185,129,0.22)]"
                : "border-cyan-400/35 bg-cyan-400/10 text-cyan-100 hover:border-cyan-400/65 hover:bg-cyan-400/15"
            }`}
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-300" />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4 text-cyan-300" />
                <span>Copy {CONTACT_DATA.email}</span>
              </>
            )}
          </button>

          <a
            href={CONTACT_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0F141F]/80 px-4 py-3 font-mono text-xs sm:text-sm text-slate-200 hover:border-white/30 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>

          <a
            href={CONTACT_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0F141F]/80 px-4 py-3 font-mono text-xs sm:text-sm text-slate-200 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </a>

          <a
            href={CONTACT_DATA.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="Manan_Singh_Resume.pdf"
            className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/35 bg-amber-400/10 px-4 py-3 font-mono text-xs sm:text-sm text-amber-200 hover:border-amber-400/60 hover:bg-amber-400/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70"
          >
            <FileDown className="h-4 w-4" />
            <span>Download Resume.pdf</span>
          </a>
        </div>

        {/* Inline toast confirmation */}
        <div className="mt-4 h-6" aria-live="polite">
          {copied && (
            <p className="font-mono text-xs text-emerald-300/95">
              &gt; clipboard.write(&quot;{CONTACT_DATA.email}&quot;) — OK
            </p>
          )}
        </div>
      </div>

      {/* Footer row with Replay Execution */}
      <div className="mt-10 md:mt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/[0.06] pt-4">
        <span className="font-mono text-[10px] sm:text-[11px] tracking-[0.12em] text-slate-500">
          {HERO_DATA.systemName} {"//"} BUILT WITH NEXT.JS, TYPESCRIPT, TAILWIND &amp; GSAP
        </span>

        <button
          type="button"
          onClick={onReplay}
          className="group self-start sm:self-auto inline-flex items-center gap-2 rounded-lg border border-white/[0.1] bg-[#0F141F]/80 px-3 py-1.5 font-mono text-[11px] text-slate-300 hover:border-cyan-400/45 hover:text-cyan-200 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70"
        >
          <RotateCcw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-180" />
          <span>Replay Execution</span>
        </button>
      </div>
    </div>
  );
}
