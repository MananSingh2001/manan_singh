"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { MetricBar } from "@/components/ui/MetricBar";
import { PipelineStrip } from "@/components/ui/PipelineStrip";

interface PhaseCanopyProps {
  isActive: boolean;
  activeIndex: number;
  onSelect: (index: number) => void;
  onInspect: (id: string) => void;
}

const CERTS = [
  {
    label: "Anthropic MCP (Core + Advanced Tooling & Architectures)",
    dot: "bg-[#F59E0B]",
  },
  {
    label: "Google Cloud Gen AI Academy APAC 2026 (Cohort 1 + Hackathon)",
    dot: "bg-[#38BDF8]",
  },
  {
    label: "AWS Certified Cloud Practitioner",
    dot: "bg-[#10B981]",
  },
];

export function PhaseCanopy({
  isActive,
  activeIndex,
  onSelect,
  onInspect,
}: PhaseCanopyProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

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

  return (
    <section
      aria-label="04 // CANOPY · 2026"
      aria-hidden={!isActive}
      className="fixed inset-0 z-20 flex items-center pointer-events-none"
    >
      <div
        ref={stageRef}
        className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-4 opacity-0 pointer-events-none"
      >
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-[#F9A8D4] via-[#F59E0B] to-transparent shrink-0"
            />
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-pink-200 uppercase">
              04 {"//"} CANOPY · 2026 — AGENTIC AI FRONTIER &amp; CERTS
            </p>
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
            Click card or orb for deep dive
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Card 1: Production LangGraph + MCP Backend */}
          <article
            onClick={() => onSelect(0)}
            className={`md:col-span-2 rounded-2xl border backdrop-blur-sm p-3.5 sm:p-4 space-y-2.5 transition-all duration-300 cursor-pointer ${
              activeIndex === 0
                ? "border-[#F59E0B]/70 bg-[#F59E0B]/[0.06] shadow-[0_0_24px_rgba(245,158,11,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#F59E0B] uppercase">
                  HCLSoftware · Production Multi-Agent AI
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  Production LangGraph + MCP Backend
                </h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(0);
                  onInspect("langgraph-mcp");
                }}
                className="inline-flex items-center gap-0.5 font-mono text-[10.5px] text-amber-200 hover:text-amber-300 border-b border-amber-400/40 pb-0.5 cursor-pointer"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <PipelineStrip
              steps={[
                "WebSocket / REST",
                "LangGraph Multi-Agent",
                "MCP Servers",
                "DevOps Tooling (PostgreSQL + Liquibase)",
              ]}
              accent="gold"
            />

            <p className="text-[12px] leading-[1.48] text-slate-200/90 font-light">
              Conversation/task-mode persistence, task metadata across WebSocket &amp; REST, agent resume-flow support, and strict provider-validation hardening.
            </p>
          </article>

          {/* Card 2: sourcebound */}
          <article
            onClick={() => onSelect(1)}
            className={`rounded-2xl border backdrop-blur-sm p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 transition-all duration-300 cursor-pointer ${
              activeIndex === 1
                ? "border-[#F9A8D4]/70 bg-[#F9A8D4]/[0.06] shadow-[0_0_24px_rgba(244,114,182,0.18)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#F9A8D4] uppercase">
                  Grounded RAG Assistant
                </span>
                <span className="font-mono text-[10px] text-emerald-300">LIVE</span>
              </div>

              <h3 className="text-base font-semibold text-white">sourcebound</h3>

              <MetricBar
                label="Retrieval MRR (Cohere)"
                valueText="0.73 → 0.94"
                delta="+28.8%"
                fillPct={94}
                tone="dual"
              />

              <PipelineStrip
                steps={["Docs", "Embeddings", "pgvector", "Cohere Rerank", "Refusal Guard", "Citations"]}
                accent="pink"
              />

              <p className="text-[11.5px] leading-[1.45] text-slate-300 font-light">
                CI eval harness (<span className="font-mono text-[10.5px]">hit-rate@k, MRR, LLM-as-judge</span>) · Reliability layer: threshold refusal, retry/backoff with fallback &amp; context-budget cap.
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <a
                  href="https://sourcebound-one.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-0.5 font-mono text-[10px] text-pink-200 hover:text-pink-100 border-b border-pink-400/40 pb-0.5"
                >
                  <span>Live</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://github.com/MananSingh2001/Sourcebound"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-0.5 font-mono text-[10px] text-slate-300 hover:text-white border-b border-white/20 pb-0.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(1);
                  onInspect("sourcebound");
                }}
                className="inline-flex items-center gap-0.5 font-mono text-[10px] text-amber-200 hover:text-amber-300 border-b border-amber-400/40 pb-0.5 cursor-pointer"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>

          {/* Card 3: figma-react-mcp-server */}
          <article
            onClick={() => onSelect(2)}
            className={`rounded-2xl border backdrop-blur-sm p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 transition-all duration-300 cursor-pointer ${
              activeIndex === 2
                ? "border-[#38BDF8]/70 bg-[#38BDF8]/[0.06] shadow-[0_0_24px_rgba(56,189,248,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[9.5px] tracking-[0.14em] text-[#38BDF8] uppercase">
                  npm + Official MCP Registry
                </span>
                <span className="font-mono text-[10px] text-cyan-200">3 Tools</span>
              </div>

              <h3 className="text-base font-semibold text-white">
                figma-react-mcp-server
              </h3>

              <PipelineStrip
                steps={["Figma Design", "MCP Server Pipeline", "Typed React MFE Components"]}
                accent="cyan"
              />

              <p className="text-[11.5px] leading-[1.45] text-slate-300 font-light">
                Extracts design tokens, widget registry manifests &amp; typed React micro-frontend modules consumable by any MCP-capable agent.
              </p>
            </div>

            <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <a
                  href="https://www.npmjs.com/package/@manansiingh/figma-react-mcp-server"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-0.5 font-mono text-[10px] text-cyan-200 hover:text-cyan-100 border-b border-cyan-400/40 pb-0.5"
                >
                  <span>Registry</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
                <a
                  href="https://github.com/MananSingh2001/figma-react-mcp-server"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-0.5 font-mono text-[10px] text-slate-300 hover:text-white border-b border-white/20 pb-0.5"
                >
                  <span>GitHub</span>
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(2);
                  onInspect("figma-react-mcp");
                }}
                className="inline-flex items-center gap-0.5 font-mono text-[10px] text-cyan-200 hover:text-cyan-300 border-b border-cyan-400/40 pb-0.5 cursor-pointer"
              >
                <span>Deep Dive</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>
        </div>

        {/* Bottom Certifications Strip */}
        <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
          {CERTS.map((c) => (
            <div
              key={c.label}
              className="rounded-xl border border-white/10 bg-white/[0.025] px-2.5 py-2 flex items-center gap-2"
            >
              <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${c.dot}`} />
              <span className="font-mono text-[9.5px] leading-tight text-slate-200">
                {c.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
