"use client";

import { useCallback, useState } from "react";
import { ArrowUpRight, Check, Copy, FileDown, RotateCcw } from "lucide-react";
import { CONTACT_DATA, HERO_DATA } from "@/data/portfolio";

interface RealmPortalProps {
  onReturnToBifrost: () => void;
  isActive: boolean;
}

export function RealmPortal({ onReturnToBifrost }: RealmPortalProps) {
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
    <div className="relative flex flex-col justify-between min-h-[80dvh] md:min-h-0 md:h-full py-12 md:py-10 text-legible">
      <div className="hidden md:block h-6" />

      <div className="max-w-3xl my-auto">
        <div className="inline-flex items-center gap-2.5 mb-6 font-mono text-[11px] font-medium tracking-[0.2em] text-[#10B981]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#10B981] opacity-75 animate-pulse-star" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
          </span>
          <span>{CONTACT_DATA.badge}</span>
        </div>

        <h2 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[0.02em] leading-[1.06] gold-glow-text">
          <span className="bg-gradient-to-r from-[#FFF9E6] via-[#F5C451] to-[#38BDF8] bg-clip-text text-transparent">
            {CONTACT_DATA.headline}
          </span>
        </h2>

        <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200/90 font-light">
          {CONTACT_DATA.subtext}
        </p>

        <div aria-hidden="true" className="mt-8 h-px w-72 hairline-gold" />

        {/* Clean open action row */}
        <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
          <button
            type="button"
            onClick={handleCopyEmail}
            className={`group inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-mono text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451] ${
              copied
                ? "bg-[#10B981] text-[#04060B] shadow-[0_0_32px_rgba(16,185,129,0.45)]"
                : "bg-gradient-to-r from-[#F5C451] via-[#F59E0B] to-[#E5A935] text-[#04060B] shadow-[0_0_30px_rgba(245,196,81,0.32)] hover:shadow-[0_0_42px_rgba(245,196,81,0.52)]"
            }`}
            aria-live="polite"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>Copied ✓</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy {CONTACT_DATA.email}</span>
              </>
            )}
          </button>

          <a
            href={CONTACT_DATA.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-xs tracking-wider text-slate-200 hover:text-[#F5C451] border-b border-white/15 hover:border-[#F5C451] pb-0.5 transition-colors"
          >
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F5C451]" />
          </a>

          <a
            href={CONTACT_DATA.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1 font-mono text-xs tracking-wider text-slate-200 hover:text-[#38BDF8] border-b border-white/15 hover:border-[#38BDF8] pb-0.5 transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#38BDF8]" />
          </a>

          <a
            href={CONTACT_DATA.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            download="Manan_Singh_Resume.pdf"
            className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-amber-200 hover:text-[#F5C451] border-b border-[#F5C451]/35 hover:border-[#F5C451] pb-0.5 transition-colors"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>Resume.pdf</span>
          </a>
        </div>

        <div className="mt-4 h-6" aria-live="polite">
          {copied && (
            <p className="font-mono text-xs text-[#10B981]">
              &gt; clipboard.write(&quot;{CONTACT_DATA.email}&quot;) — COPIED
            </p>
          )}
        </div>
      </div>

      {/* Footer row */}
      <div className="mt-12 md:mt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-white/[0.07]">
        <span className="font-mono text-[10px] tracking-[0.18em] text-slate-500">
          {HERO_DATA.wordmark} {"//"} COSMIC YGGDRASIL
        </span>

        <button
          type="button"
          onClick={onReturnToBifrost}
          className="group self-start sm:self-auto inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-amber-200/80 hover:text-[#F5C451] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded"
        >
          <RotateCcw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-180" />
          <span>Return to Bifrost</span>
        </button>
      </div>
    </div>
  );
}
