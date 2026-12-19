"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, Check, Copy, Layers, Phone, RotateCcw, X } from "lucide-react";
import { PORTAL_CONTACT, SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";

interface PhasePortalProps {
  isActive: boolean;
  onReplay: () => void;
  isStackOpen: boolean;
  onToggleStack: (open: boolean) => void;
}

const QUICK_SHEET = [
  { label: "Experience", value: "3 Yrs (2x Promoted)", tone: "text-[#F59E0B]" },
  { label: "Current", value: "SSE I @ HCLSoftware", tone: "text-[#38BDF8]" },
  { label: "Location", value: "Bengaluru (Remote)", tone: "text-[#10B981]" },
  { label: "Focus", value: "Full-Stack · Platform · AI", tone: "text-[#F9A8D4]" },
];

const catColor: Record<SkillCategory["tone"], string> = {
  gold: "text-[#F59E0B]",
  dual: "text-[#F59E0B]",
  cyan: "text-[#38BDF8]",
  emerald: "text-[#10B981]",
  neutral: "text-amber-200/85",
};

const catDot: Record<SkillCategory["tone"], string> = {
  gold: "bg-[#F59E0B]",
  dual: "bg-[#F59E0B]",
  cyan: "bg-[#38BDF8]",
  emerald: "bg-[#10B981]",
  neutral: "bg-slate-400",
};

export function PhasePortal({
  isActive,
  onReplay,
  isStackOpen,
  onToggleStack,
}: PhasePortalProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isStackOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onToggleStack(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isStackOpen, onToggleStack]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(el);

    if (isActive) {
      if (reduced) {
        gsap.set(el, { autoAlpha: 1, y: 0, pointerEvents: "auto" });
        return;
      }
      gsap.fromTo(
        el,
        { autoAlpha: 0, y: 20, pointerEvents: "none" },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(el, { pointerEvents: "auto" });
          },
        }
      );
    } else {
      if (reduced) {
        gsap.set(el, { autoAlpha: 0, pointerEvents: "none" });
        return;
      }
      gsap.to(el, {
        autoAlpha: 0,
        y: -14,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(el, { pointerEvents: "none" });
        },
      });
    }
  }, [isActive]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTAL_CONTACT.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = PORTAL_CONTACT.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }

    setCopied(true);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopied(false), 2000);
  }, []);

  return (
    <>
      <section
        aria-label="05 // BLOOM · NOW"
        aria-hidden={!isActive}
        className="fixed inset-0 z-20 flex items-center pointer-events-none"
      >
        <div
          ref={stageRef}
          className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-6 opacity-0 pointer-events-none"
        >
          <div className="inline-flex items-center gap-2.5 mb-4 font-mono text-xs tracking-[0.2em] text-emerald-300">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-pulse-star" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span>05 {"//"} BLOOM · NOW — READY_FOR_NEXT_NODE</span>
          </div>

          <h2 className="font-sans text-4xl sm:text-5xl lg:text-[62px] font-bold tracking-[-0.03em] leading-[1.06] bg-gradient-to-r from-white via-[#FEF3C7] to-[#F9A8D4] bg-clip-text text-transparent">
            Let&apos;s build something that ships.
          </h2>

          {/* Compact 4-Column Recruiter Quick-Sheet */}
          <div className="mt-7 grid grid-cols-2 lg:grid-cols-4 border-y border-white/10 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {QUICK_SHEET.map((item) => (
              <div key={item.label} className="py-4 px-3 first:pl-0 lg:px-4">
                <div className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                  {item.label}
                </div>
                <div className={`mt-1 text-sm sm:text-[15px] font-semibold ${item.tone}`}>
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Primary Action Row */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <button
              type="button"
              onClick={handleCopy}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs sm:text-sm font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 ${
                copied
                  ? "bg-emerald-500 text-[#05070C] shadow-[0_0_28px_rgba(16,185,129,0.45)]"
                  : "bg-[#F59E0B] text-[#05070C] shadow-[0_0_28px_rgba(245,158,11,0.38)] hover:bg-amber-400"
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
                  <span>Copy {PORTAL_CONTACT.email}</span>
                </>
              )}
            </button>

            <a
              href="tel:+917511171333"
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-4 py-2.5 font-mono text-xs text-emerald-200 hover:border-emerald-400/70 hover:bg-emerald-400/18 transition-colors"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call +91 75111 71333</span>
            </a>

            <button
              type="button"
              onClick={() => onToggleStack(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/18 bg-white/[0.04] px-4 py-2.5 font-mono text-xs text-slate-100 hover:border-pink-300/60 hover:text-pink-100 transition-colors cursor-pointer"
            >
              <Layers className="h-3.5 w-3.5 text-[#F9A8D4]" />
              <span>Full Tech Stack</span>
            </button>
          </div>

          {/* Secondary Links */}
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <a
              href={PORTAL_CONTACT.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-slate-200 hover:text-amber-300 border-b border-white/20 hover:border-amber-400 pb-0.5 transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-amber-300" />
            </a>

            <a
              href={PORTAL_CONTACT.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-slate-200 hover:text-cyan-300 border-b border-white/20 hover:border-cyan-400 pb-0.5 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-cyan-300" />
            </a>

            <a
              href={PORTAL_CONTACT.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 font-mono text-xs sm:text-sm text-amber-200 hover:text-amber-300 border-b border-amber-400/35 hover:border-amber-300 pb-0.5 transition-colors"
            >
              <span>Resume.pdf</span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-80" />
            </a>

            <button
              type="button"
              onClick={onReplay}
              className="group inline-flex items-center gap-1.5 font-mono text-xs sm:text-sm text-slate-400 hover:text-pink-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-rotate-180" />
              <span>Replay Growth</span>
            </button>
          </div>
        </div>
      </section>

      {/* Full Tech Stack Drawer */}
      {isStackOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Full Tech Stack"
        >
          <button
            type="button"
            onClick={() => onToggleStack(false)}
            aria-label="Close tech stack"
            className="fixed inset-0 bg-[#04060B]/75 backdrop-blur-sm cursor-default"
          />

          <div className="relative z-10 h-full w-full max-w-lg bg-[#070A12]/95 border-l border-white/10 backdrop-blur-xl p-6 sm:p-8 overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between pb-5 border-b border-white/10">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-pink-300 uppercase">
                  Complete Arsenal
                </p>
                <h3 className="mt-1 text-2xl font-bold text-white">
                  Full Tech Stack (7 Domains)
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onToggleStack(false)}
                aria-label="Close"
                className="rounded-lg border border-white/15 p-2 text-slate-300 hover:border-white/35 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id} className="pb-5 border-b border-white/8 last:border-b-0">
                  <div className="flex items-center gap-2 mb-2.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${catDot[cat.tone]}`} />
                    <h4
                      className={`font-mono text-[11px] tracking-[0.16em] uppercase ${catColor[cat.tone]}`}
                    >
                      {cat.title} ({cat.skills.length})
                    </h4>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
