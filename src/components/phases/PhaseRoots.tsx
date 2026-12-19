"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { MetricBar } from "@/components/ui/MetricBar";
import { PipelineStrip } from "@/components/ui/PipelineStrip";

interface PhaseRootsProps {
  isActive: boolean;
  activeIndex: number;
  onSelect: (index: number) => void;
  onInspect: (id: string) => void;
}

export function PhaseRoots({
  isActive,
  activeIndex,
  onSelect,
  onInspect,
}: PhaseRootsProps) {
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
      aria-label="02 // ROOTS · 2024"
      aria-hidden={!isActive}
      className="fixed inset-0 z-20 flex items-center pointer-events-none"
    >
      <div
        ref={stageRef}
        className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-5 opacity-0 pointer-events-none"
      >
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-gradient-to-r from-[#F59E0B] to-amber-200/40 shrink-0"
            />
            <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-amber-300/90 uppercase">
              02 {"//"} ROOTS · 2024 — ENTERPRISE SCALE @ HCLSOFTWARE
            </p>
          </div>
          <span className="hidden sm:inline font-mono text-[10px] text-slate-500">
            Click card or root orb to focus
          </span>
        </div>

        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white mb-4">
          Two Core Platform Pillars
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 items-stretch">
          {/* Card 1: Micro-Frontend Platform */}
          <article
            onClick={() => onSelect(0)}
            className={`rounded-2xl border backdrop-blur-sm p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all duration-300 cursor-pointer ${
              activeIndex === 0
                ? "border-[#F59E0B]/70 bg-[#F59E0B]/[0.06] shadow-[0_0_28px_rgba(245,158,11,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#F59E0B] uppercase">
                  System 01 {"//"} #1 Contributor
                </span>
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-2 py-0.5 font-mono text-[9.5px] text-amber-200">
                  446 Commits
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white">
                Micro-Frontend Platform
              </h3>

              <MetricBar
                label="Release Coordination"
                valueText="2–3 wks → 1–2 days"
                delta="-75%"
                fillPct={90}
                tone="gold"
              />

              <PipelineStrip
                steps={[
                  "Host Shell",
                  "Module Federation",
                  "Runtime Widget Registry",
                  "10+ Independent Teams",
                ]}
                accent="gold"
              />

              <ul className="space-y-1.5 text-[12.5px] leading-[1.5] text-slate-200/90 font-light">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span>#1 contributor (446 commits) on React/TypeScript Module Federation shell.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#F59E0B] shrink-0" />
                  <span>Independent deployments for 10+ teams with zero monolithic host rebuilds.</span>
                </li>
              </ul>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] text-slate-400 truncate">
                React · TypeScript · Module Federation
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(0);
                  onInspect("mfe-platform");
                }}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-amber-200 hover:text-amber-300 border-b border-amber-400/40 hover:border-amber-300 pb-0.5 shrink-0 cursor-pointer"
              >
                <span>Inspect Architecture</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>

          {/* Card 2: Enterprise IAM, BFF & Cloud Delivery */}
          <article
            onClick={() => onSelect(1)}
            className={`rounded-2xl border backdrop-blur-sm p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition-all duration-300 cursor-pointer ${
              activeIndex === 1
                ? "border-[#38BDF8]/70 bg-[#38BDF8]/[0.06] shadow-[0_0_28px_rgba(56,189,248,0.16)]"
                : "border-white/10 bg-white/[0.02] hover:border-white/25"
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#38BDF8] uppercase">
                  System 02 {"//"} 10+ Apps
                </span>
                <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 font-mono text-[9.5px] text-cyan-200">
                  Zero-Trust IAM
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-white">
                Enterprise IAM, BFF &amp; Cloud
              </h3>

              <div className="space-y-2">
                <MetricBar
                  label="API Latency (BFF)"
                  valueText="GraphQL Aggregation"
                  delta="-30%"
                  fillPct={76}
                  tone="cyan"
                />
                <MetricBar
                  label="Cross-Team Efficiency"
                  valueText="Unified Auth & Contracts"
                  delta="+30%"
                  fillPct={78}
                  tone="emerald"
                />
              </div>

              <PipelineStrip
                steps={[
                  "10+ Apps",
                  "Keycloak OIDC/SSO (Server RBAC)",
                  "Node.js/GraphQL BFF",
                ]}
                accent="cyan"
              />

              <p className="text-[12px] leading-[1.5] text-slate-200/90 font-light">
                Synchronized session management, JWT · Docker, Kubernetes, GCP Cloud Run, AWS, Jenkins CI/CD, GitHub Actions.
              </p>
            </div>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] text-slate-400 truncate">
                Keycloak · OIDC · GraphQL · K8s
              </span>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelect(1);
                  onInspect("iam-bff-devops");
                }}
                className="inline-flex items-center gap-1 font-mono text-[10.5px] text-cyan-200 hover:text-cyan-300 border-b border-cyan-400/40 hover:border-cyan-300 pb-0.5 shrink-0 cursor-pointer"
              >
                <span>Inspect Architecture</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
