"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowUpRight, ExternalLink, GitMerge, Package, Sparkles } from "lucide-react";
import { ARTIFACTS, OSS_HIGHLIGHTS, type RealmTone } from "@/data/portfolio";

interface RealmArtifactsProps {
  isActive: boolean;
}

const toneMeta: Record<
  RealmTone,
  { text: string; dot: string; hairline: string; ring: string; glow: string }
> = {
  gold: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451] shadow-[0_0_16px_rgba(245,196,81,0.95)]",
    hairline: "hairline-gold",
    ring: "border-[#F5C451]/60",
    glow: "from-[#F5C451]/[0.12] via-transparent to-transparent",
  },
  dual: {
    text: "bg-gradient-to-r from-[#F5C451] to-[#38BDF8] bg-clip-text text-transparent",
    dot: "bg-gradient-to-br from-[#F5C451] to-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.85)]",
    hairline: "hairline-cyan",
    ring: "border-[#F5C451]/55",
    glow: "from-[#F5C451]/[0.09] via-[#38BDF8]/[0.06] to-transparent",
  },
  cyan: {
    text: "text-[#38BDF8]",
    dot: "bg-[#38BDF8] shadow-[0_0_16px_rgba(56,189,248,0.95)]",
    hairline: "hairline-cyan",
    ring: "border-[#38BDF8]/60",
    glow: "from-[#38BDF8]/[0.12] via-transparent to-transparent",
  },
  emerald: {
    text: "text-[#10B981]",
    dot: "bg-[#10B981] shadow-[0_0_16px_rgba(16,185,129,0.95)]",
    hairline: "hairline-emerald",
    ring: "border-[#10B981]/60",
    glow: "from-[#10B981]/[0.12] via-transparent to-transparent",
  },
};

function ArtifactVisual({ id }: { id: string }) {
  if (id === "sourcebound") {
    return (
      <div className="relative flex flex-col justify-center gap-5 w-full max-w-[280px] mx-auto">
        <div className="flex items-end justify-between font-mono text-[10px] tracking-[0.14em] text-slate-400">
          <span>RETRIEVAL MRR</span>
          <span className="text-[#10B981]">+28.8% LIFT</span>
        </div>

        {/* Baseline vector bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
            <span>Vector Only</span>
            <span>0.73</span>
          </div>
          <div className="h-[3px] w-full bg-white/[0.08] rounded-full overflow-hidden">
            <div className="h-full w-[73%] bg-slate-400/70 rounded-full" />
          </div>
        </div>

        {/* Cohere reranked bar */}
        <div className="space-y-2">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#F5C451]">
            <span>+ Cohere Rerank</span>
            <span className="font-semibold">0.94</span>
          </div>
          <div className="h-[4px] w-full bg-white/[0.08] rounded-full overflow-hidden">
            <div className="h-full w-[94%] bg-gradient-to-r from-[#F5C451] to-[#10B981] rounded-full shadow-[0_0_14px_rgba(245,196,81,0.75)]" />
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between font-mono text-[10px] text-slate-400 border-t border-white/[0.08]">
          <span>CI EVAL HARNESS</span>
          <span className="text-amber-200/90">hit-rate@k · judge</span>
        </div>
      </div>
    );
  }

  if (id === "figma-react-mcp-server") {
    return (
      <div className="relative flex items-center justify-center w-full max-w-[300px] mx-auto py-4">
        <div className="relative flex items-center justify-between w-full">
          {/* Glowing horizontal pipeline thread */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-[#F5C451] via-[#38BDF8] to-[#10B981] opacity-70"
          />
          {[
            { label: "FIGMA", sub: "REST AST", color: "bg-[#F5C451]", shadow: "shadow-[0_0_24px_rgba(245,196,81,0.7)]" },
            { label: "MCP", sub: "3 Tools", color: "bg-[#38BDF8]", shadow: "shadow-[0_0_28px_rgba(56,189,248,0.85)]" },
            { label: "REACT", sub: "MFE + Tokens", color: "bg-[#10B981]", shadow: "shadow-[0_0_24px_rgba(16,185,129,0.7)]" },
          ].map((node) => (
            <div key={node.label} className="relative flex flex-col items-center gap-2.5 z-10">
              <div className={`h-11 w-11 rounded-full bg-[#04060B]/90 border border-white/20 flex items-center justify-center ${node.shadow}`}>
                <span className={`h-3 w-3 rounded-full ${node.color}`} />
              </div>
              <div className="text-center">
                <div className="font-mono text-[10px] font-semibold tracking-[0.14em] text-slate-100">
                  {node.label}
                </div>
                <div className="font-mono text-[9px] text-slate-400">{node.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // project-atlas: luminous orbital globe wireframe
  return (
    <div className="relative flex items-center justify-center h-[160px] w-[160px] mx-auto">
      <div className="absolute inset-0 rounded-full border border-[#38BDF8]/30 animate-orbit-slow" />
      <div
        className="absolute inset-3 rounded-full border border-[#F5C451]/25"
        style={{ transform: "rotateX(64deg) rotateZ(18deg)" }}
      />
      <div
        className="absolute inset-3 rounded-full border border-[#38BDF8]/35"
        style={{ transform: "rotateY(62deg) rotateZ(-22deg)" }}
      />
      <div className="absolute inset-7 rounded-full bg-gradient-to-br from-[#38BDF8]/25 via-[#A855F7]/10 to-transparent blur-sm" />
      <div className="relative h-2.5 w-2.5 rounded-full bg-[#F5C451] shadow-[0_0_22px_rgba(245,196,81,0.95)]" />
      <span className="absolute -bottom-3 font-mono text-[10px] tracking-[0.16em] text-[#38BDF8]/90">
        THREE.JS · MAPBOX
      </span>
    </div>
  );
}

export function RealmArtifacts({ isActive }: RealmArtifactsProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const spotlightRef = useRef<HTMLDivElement | null>(null);

  const active = ARTIFACTS[activeIdx] ?? ARTIFACTS[0];
  const activeTone = toneMeta[active.tone];

  useEffect(() => {
    if (!spotlightRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spotlightRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.36, ease: "power2.out", clearProps: "transform,opacity" }
      );
    }, spotlightRef);

    return () => ctx.revert();
  }, [activeIdx, isActive]);

  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6 text-legible">
      {/* Header */}
      <div className="mb-6">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#F5C451] uppercase mb-2 flex items-center gap-3">
          <span className="inline-block h-px w-7 bg-gradient-to-r from-[#F5C451] to-transparent" />
          <span>01 {"//"} ARTIFACTS</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.025em] text-slate-50 gold-glow-text">
          Forged on the Mid-Branches
        </h2>
      </div>

      {/* 3 Luminous Floating Branch-Nodes (click or hover to focus) */}
      <div className="relative flex flex-wrap items-center gap-6 sm:gap-10 pb-4 mb-6 border-b border-white/[0.08]">
        {ARTIFACTS.map((item, idx) => {
          const isSelected = idx === activeIdx;
          const tone = toneMeta[item.tone];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIdx(idx)}
              onMouseEnter={() => setActiveIdx(idx)}
              aria-pressed={isSelected}
              className="group relative flex items-center gap-3 pb-2 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded"
            >
              <span
                className={`relative flex h-5 w-5 items-center justify-center rounded-full border transition-all duration-300 ${
                  isSelected
                    ? `${tone.ring} scale-110`
                    : "border-white/20 group-hover:border-white/45"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    isSelected ? tone.dot : "bg-slate-500 group-hover:bg-amber-200"
                  }`}
                />
              </span>

              <div>
                <span
                  className={`block font-mono text-[9px] tracking-[0.16em] ${
                    isSelected ? "text-amber-200/80" : "text-slate-500"
                  }`}
                >
                  {item.nodeCode}
                </span>
                <span
                  className={`block text-sm sm:text-base font-semibold tracking-tight transition-colors ${
                    isSelected ? "text-white" : "text-slate-400 group-hover:text-slate-100"
                  }`}
                >
                  {item.name}
                </span>
              </div>

              {/* Active bottom hairline */}
              {isSelected && (
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-[17px] left-0 right-0 h-[2px] ${tone.hairline}`}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Borderless Ultra-Translucent Spatial Spotlight */}
      <div
        ref={spotlightRef}
        className="relative spatial-stage rounded-2xl px-6 py-7 sm:px-8 sm:py-9 overflow-hidden"
      >
        {/* Subtle luminous wash */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${activeTone.glow}`}
        />
        {/* Delicate top 1px hairline */}
        <div aria-hidden="true" className={`absolute top-0 left-0 right-0 h-px ${activeTone.hairline}`} />

        <div className="relative grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Big Metric + Crisp 1-line summary */}
          <div className="md:col-span-7">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
                {active.name}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#10B981]" />
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#10B981]">
                {active.status}
              </span>
            </div>

            <div className={`font-display text-4xl sm:text-5xl lg:text-[56px] font-bold tracking-[0.02em] leading-none ${activeTone.text}`}>
              {active.heroMetric}
            </div>
            <p className="mt-2 font-mono text-xs text-slate-300/90">
              {active.heroMetricLabel}
            </p>

            <p className="mt-4 max-w-lg text-base sm:text-[17px] leading-relaxed text-slate-200/90 font-light">
              {active.description}
            </p>

            {/* Clean inline stack (no pill soup!) */}
            <div className="mt-5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] text-slate-400">
              {active.stack.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-2.5">
                  <span>{tech}</span>
                  {idx < active.stack.length - 1 && (
                    <span className="h-0.5 w-0.5 rounded-full bg-[#F5C451]/70" />
                  )}
                </span>
              ))}
            </div>

            {/* Clean links */}
            <div className="mt-6 flex flex-wrap items-center gap-6">
              {active.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-slate-100 hover:text-[#F5C451] border-b border-white/20 hover:border-[#F5C451] pb-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded-sm"
                >
                  {link.kind === "live" ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#F5C451]" />
                  ) : link.kind === "registry" ? (
                    <Package className="h-3.5 w-3.5 text-[#38BDF8]" />
                  ) : (
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-[#F5C451]" />
                  )}
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-70" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Minimal luminous visual schematic */}
          <div className="md:col-span-5 flex items-center justify-center">
            <ArtifactVisual id={active.id} />
          </div>
        </div>
      </div>

      {/* Whisper-clean Open Source hairline strip */}
      <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase shrink-0">
          <GitMerge className="h-3.5 w-3.5 text-[#10B981]" />
          <span>Open Source</span>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {OSS_HIGHLIGHTS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-[11px] sm:text-xs text-slate-200 hover:text-[#F5C451] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded"
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  item.tone === "gold" ? "bg-[#F5C451]" : "bg-[#38BDF8]"
                }`}
              />
              <span className="font-semibold">{item.repo}</span>
              <span className="text-slate-500">·</span>
              <span className={item.tone === "gold" ? "text-[#F5C451]/90" : "text-[#38BDF8]/90"}>
                {item.badge}
              </span>
              <ArrowUpRight className="h-3 w-3 text-slate-500 group-hover:text-[#F5C451] transition-colors" />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
