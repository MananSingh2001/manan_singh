"use client";

import { useEffect } from "react";
import { ArrowUpRight, ShieldCheck, Sparkles, Target, Wrench, X } from "lucide-react";
import { DEEP_DIVES } from "@/data/deepDives";
import { PipelineStrip } from "@/components/ui/PipelineStrip";
import { MetricBar } from "@/components/ui/MetricBar";

interface DeepDiveDrawerProps {
  itemId: string | null;
  onClose: () => void;
}

export function DeepDiveDrawer({ itemId, onClose }: DeepDiveDrawerProps) {
  const entry = itemId ? DEEP_DIVES[itemId] : undefined;

  useEffect(() => {
    if (!entry) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [entry, onClose]);

  if (!entry) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label={`${entry.title} deep dive`}
    >
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close deep-dive drawer"
        className="fixed inset-0 bg-[#04060B]/75 backdrop-blur-sm cursor-default"
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 h-full w-full max-w-xl bg-[#07090E]/95 border-l border-white/10 backdrop-blur-xl p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 shadow-[-24px_0_64px_rgba(0,0,0,0.65)]">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-amber-300/90 uppercase">
              {entry.eyebrow}
            </p>
            <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {entry.title}
            </h2>
            <p className="mt-1 font-mono text-xs text-slate-400">
              {entry.headlineMetric}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg border border-white/15 p-2 text-slate-300 hover:border-white/35 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Architecture Flow */}
        <div>
          <p className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase mb-2">
            Architecture Flow
          </p>
          <PipelineStrip steps={entry.pipeline} accent={entry.pipelineAccent} />
        </div>

        {/* Telemetry Metrics */}
        {entry.metrics.length > 0 && (
          <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.025] p-4">
            <p className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              Key Telemetry
            </p>
            {entry.metrics.map((m) => (
              <MetricBar key={m.label} {...m} />
            ))}
          </div>
        )}

        {/* Problem & Scale */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[#F59E0B] uppercase mb-2">
            <Target className="h-3.5 w-3.5" />
            <span>Problem &amp; Scale</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-200/92 font-light">
            {entry.problem}
          </p>
        </div>

        {/* Architecture & Implementation Details */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[#38BDF8] uppercase mb-2.5">
            <Wrench className="h-3.5 w-3.5" />
            <span>Architecture &amp; Implementation</span>
          </div>
          <ul className="space-y-2">
            {entry.architecture.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200/90 font-light"
              >
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reliability / Performance Guardrails */}
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[#10B981] uppercase mb-2.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Reliability &amp; Performance Guardrails</span>
          </div>
          <ul className="space-y-2">
            {entry.guardrails.map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-200/90 font-light"
              >
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#10B981] shrink-0" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Measurable Impact & Full Tech Stack */}
        <div className="rounded-xl border border-white/10 bg-white/[0.025] p-4 space-y-3">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[#F9A8D4] uppercase">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Measurable Impact &amp; Stack</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-100 font-light">
            {entry.impact}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
            {entry.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/12 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* External Links */}
        {entry.links && entry.links.length > 0 && (
          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-white/10">
            {entry.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/10 px-4 py-2 font-mono text-xs text-amber-200 hover:border-amber-400/70 hover:bg-amber-400/20 transition-colors"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ))}
          </div>
        )}
      </aside>
    </div>
  );
}
