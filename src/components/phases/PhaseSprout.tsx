"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

interface PhaseSproutProps {
  isActive: boolean;
}

const ARSENAL = [
  {
    label: "Languages",
    tone: "text-[#F59E0B]",
    dot: "bg-[#F59E0B]",
    items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
    span: "",
  },
  {
    label: "Frontend",
    tone: "text-[#38BDF8]",
    dot: "bg-[#38BDF8]",
    items: ["React", "Next.js 15", "Redux Toolkit", "Tailwind CSS", "Material UI", "Module Federation", "Core Web Vitals"],
    span: "",
  },
  {
    label: "Backend",
    tone: "text-amber-200",
    dot: "bg-amber-200",
    items: ["Node.js", "Express", "Spring Boot", "REST", "GraphQL", "WebSocket", "PostgreSQL", "Liquibase", "Redis"],
    span: "",
  },
  {
    label: "AI & Agents",
    tone: "text-[#F9A8D4]",
    dot: "bg-[#F9A8D4]",
    items: [
      "LangGraph",
      "MCP Servers",
      "LLM Tool Calling",
      "RAG & pgvector",
      "Cohere Reranking",
      "LLM Evals (hit-rate@k, MRR, LLM-as-judge)",
      "Human-in-the-Loop",
    ],
    span: "sm:col-span-2 lg:col-span-2",
  },
  {
    label: "Cloud & DevOps",
    tone: "text-[#38BDF8]",
    dot: "bg-[#38BDF8]",
    items: ["Docker", "Kubernetes", "GCP (Cloud Run)", "AWS", "Jenkins CI/CD", "GitHub Actions"],
    span: "",
  },
  {
    label: "Identity & Security",
    tone: "text-amber-200",
    dot: "bg-amber-200",
    items: ["Keycloak", "OIDC", "OAuth2", "SSO", "Server-side RBAC", "JWT"],
    span: "sm:col-span-1 lg:col-span-2",
  },
  {
    label: "Testing",
    tone: "text-[#10B981]",
    dot: "bg-[#10B981]",
    items: ["Jest", "React Testing Library", "Cypress"],
    span: "",
  },
];

export function PhaseSprout({ isActive }: PhaseSproutProps) {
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
      aria-label="01 // SPROUT · 2023"
      aria-hidden={!isActive}
      className="fixed inset-0 z-20 flex items-center pointer-events-none"
    >
      <div
        ref={stageRef}
        className="w-full md:w-[64%] max-w-4xl px-6 sm:px-10 md:pl-12 lg:pl-16 pt-14 pb-5 opacity-0 pointer-events-none"
      >
        <div className="flex items-center gap-3 mb-2.5">
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gradient-to-r from-[#F59E0B] to-amber-200/40 shrink-0"
          />
          <p className="font-mono text-[10px] sm:text-xs tracking-[0.2em] text-amber-300/90 uppercase">
            01 {"//"} SPROUT · 2023 — FOUNDATION &amp; COMPLETE 7-CATEGORY ARSENAL
          </p>
        </div>

        <h2 className="font-sans text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-white mb-4">
          Where the Roots Caught
        </h2>

        {/* Top Row: Education + Career Start */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
          <div className="rounded-xl border border-amber-400/20 bg-white/[0.025] backdrop-blur-sm p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-[9.5px] tracking-[0.16em] text-[#F59E0B] uppercase">
                Education
              </span>
              <span className="rounded-full border border-emerald-400/35 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9.5px] font-medium text-emerald-300">
                8.58 / 10 CGPA
              </span>
            </div>
            <h3 className="text-[15px] font-semibold text-white leading-snug">
              B.Tech., Computer Science &amp; Engineering
            </h3>
            <p className="mt-0.5 text-[11.5px] text-slate-300/85 font-light">
              Raj Kumar Goel Institute of Technology, AKTU · 2023
            </p>
          </div>

          <div className="rounded-xl border border-cyan-400/20 bg-white/[0.025] backdrop-blur-sm p-3.5">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="font-mono text-[9.5px] tracking-[0.16em] text-[#38BDF8] uppercase">
                Career Start
              </span>
              <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-2 py-0.5 font-mono text-[9.5px] font-medium text-cyan-200">
                OCT 2023 – PRESENT
              </span>
            </div>
            <h3 className="text-[15px] font-semibold text-white leading-snug">
              HCLSoftware
            </h3>
            <p className="mt-0.5 text-[11.5px] text-slate-300/85 font-light">
              Senior Software Engineer I — Promoted twice in under 3 years.
            </p>
          </div>
        </div>

        {/* Bottom Section: ALL 7 Technical Skill Categories with exact counts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {ARSENAL.map((cat) => (
            <div
              key={cat.label}
              className={`rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-3 ${cat.span}`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-1.5">
                  <span className={`h-1.5 w-1.5 rounded-full ${cat.dot}`} />
                  <h4 className={`font-mono text-[10px] tracking-[0.12em] uppercase ${cat.tone}`}>
                    {cat.label} ({cat.items.length})
                  </h4>
                </div>
              </div>
              <p className="text-[11.5px] leading-[1.52] text-slate-200/90 font-light">
                {cat.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
