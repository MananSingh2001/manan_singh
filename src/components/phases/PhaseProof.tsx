"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, ExternalLink, GitMerge, Package, Sparkles } from "lucide-react";
import { OSS_HIGHLIGHTS, PROJECTS, type AccentTone } from "@/data/portfolio";

interface PhaseProofProps {
  isActive: boolean;
}

const cardStyles: Record<
  AccentTone,
  { border: string; badge: string; call: string; dot: string; glow: string }
> = {
  gold: {
    border: "border-amber-400/25 hover:border-amber-400/55",
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    call: "text-amber-300/90",
    dot: "bg-amber-400",
    glow: "from-amber-400/[0.08] via-transparent to-transparent",
  },
  dual: {
    border: "border-cyan-400/25 hover:border-amber-400/50",
    badge: "border-amber-400/30 bg-gradient-to-r from-amber-400/10 to-cyan-400/10 text-cyan-200",
    call: "bg-gradient-to-r from-amber-300 to-cyan-300 bg-clip-text text-transparent",
    dot: "bg-gradient-to-r from-amber-400 to-cyan-400",
    glow: "from-amber-400/[0.07] via-cyan-400/[0.04] to-transparent",
  },
  cyan: {
    border: "border-cyan-400/25 hover:border-cyan-400/55",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    call: "text-cyan-300/90",
    dot: "bg-cyan-400",
    glow: "from-cyan-400/[0.08] via-transparent to-transparent",
  },
  emerald: {
    border: "border-emerald-400/25 hover:border-emerald-400/55",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    call: "text-emerald-300/90",
    dot: "bg-emerald-400",
    glow: "from-emerald-400/[0.08] via-transparent to-transparent",
  },
};

export function PhaseProof({ isActive }: PhaseProofProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isActive || !containerRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".proof-stagger",
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          clearProps: "transform,opacity",
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [isActive]);

  return (
    <div
      ref={containerRef}
      className="flex flex-col justify-center md:h-full py-10 md:py-6"
    >
      {/* Section Header */}
      <div className="proof-stagger flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-amber-400 uppercase mb-1.5">
            01 // TOOL_CALLS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-50">
            Featured Systems &amp; Open Source
          </h2>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          3 shipped builds · 2 ecosystem highlights
        </p>
      </div>

      {/* 3 Horizontal Tool Call Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-4">
        {PROJECTS.map((project) => {
          const style = cardStyles[project.accent];
          return (
            <article
              key={project.id}
              className={`proof-stagger relative glass-panel rounded-2xl p-4 lg:p-5 flex flex-col justify-between transition-all duration-300 ${style.border}`}
            >
              {/* Top corner accent gradient */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${style.glow}`}
              />

              <div className="relative">
                {/* Call ID & status */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${style.dot}`} />
                    <span className={`font-mono text-[11px] truncate ${style.call}`}>
                      {project.callId}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[9px] tracking-[0.1em] ${style.badge}`}
                  >
                    {project.status}
                  </span>
                </div>

                {/* Title + description */}
                <h3 className="text-lg lg:text-xl font-bold tracking-tight text-slate-50">
                  {project.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                  {project.tagline}
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-slate-300/90">
                  {project.description}
                </p>

                {/* Metric badges */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-emerald-300/95"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stack + Links */}
              <div className="relative mt-4 pt-3.5 border-t border-white/[0.07]">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {project.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                        link.kind === "live"
                          ? "border-amber-400/35 bg-amber-400/10 text-amber-200 hover:bg-amber-400/20"
                          : link.kind === "registry"
                          ? "border-cyan-400/35 bg-cyan-400/10 text-cyan-200 hover:bg-cyan-400/20"
                          : "border-white/[0.1] bg-white/[0.03] text-slate-200 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {link.kind === "live" ? (
                        <Sparkles className="h-3 w-3" />
                      ) : link.kind === "registry" ? (
                        <Package className="h-3 w-3" />
                      ) : (
                        <ExternalLink className="h-3 w-3" />
                      )}
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-70" />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dedicated Open Source Strip */}
      <div className="proof-stagger mt-3.5 lg:mt-4 rounded-2xl border border-white/[0.08] bg-[#0B101A]/85 backdrop-blur-md p-3.5 lg:px-5">
        <div className="flex items-center gap-2 mb-2.5 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
          <GitMerge className="h-3.5 w-3.5 text-emerald-400" />
          <span>Open Source &amp; Registry Highlights</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 lg:gap-4">
          {OSS_HIGHLIGHTS.map((item) => {
            const isGold = item.accent === "gold";
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex items-start justify-between gap-3 rounded-xl border p-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 ${
                  isGold
                    ? "border-amber-400/20 bg-amber-400/[0.03] hover:border-amber-400/45"
                    : "border-cyan-400/20 bg-cyan-400/[0.03] hover:border-cyan-400/45"
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-semibold text-slate-100">
                      {item.repo}
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[9px] border ${
                        isGold
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : "border-cyan-400/30 bg-cyan-400/10 text-cyan-300"
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300 truncate">
                    {item.summary}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-500 hidden sm:block">
                    {item.detail}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 group-hover:text-slate-200 transition-colors mt-0.5" />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
