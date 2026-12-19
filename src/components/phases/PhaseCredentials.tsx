"use client";

import { Award, BadgeCheck, GraduationCap, MapPin } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, type AccentTone } from "@/data/portfolio";

interface PhaseCredentialsProps {
  isActive: boolean;
}

const certAccent: Record<
  AccentTone,
  { border: string; text: string; badge: string; iconBg: string; glow: string }
> = {
  gold: {
    border: "border-amber-400/25 hover:border-amber-400/50",
    text: "text-amber-300",
    badge: "border-amber-400/30 bg-amber-400/10 text-amber-300",
    iconBg: "bg-amber-400/10 border-amber-400/25 text-amber-300",
    glow: "from-amber-400/[0.08] via-transparent to-transparent",
  },
  cyan: {
    border: "border-cyan-400/25 hover:border-cyan-400/50",
    text: "text-cyan-300",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-300",
    iconBg: "bg-cyan-400/10 border-cyan-400/25 text-cyan-300",
    glow: "from-cyan-400/[0.08] via-transparent to-transparent",
  },
  emerald: {
    border: "border-emerald-400/25 hover:border-emerald-400/50",
    text: "text-emerald-300",
    badge: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
    iconBg: "bg-emerald-400/10 border-emerald-400/25 text-emerald-300",
    glow: "from-emerald-400/[0.08] via-transparent to-transparent",
  },
  dual: {
    border: "border-cyan-400/25 hover:border-cyan-400/50",
    text: "text-cyan-200",
    badge: "border-cyan-400/30 bg-cyan-400/10 text-cyan-200",
    iconBg: "bg-cyan-400/10 border-cyan-400/25 text-cyan-200",
    glow: "from-cyan-400/[0.08] via-transparent to-transparent",
  },
};

export function PhaseCredentials({}: PhaseCredentialsProps) {
  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-emerald-400 uppercase mb-1.5">
            04 // CREDENTIALS
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-50">
            Verified Certifications &amp; Education
          </h2>
        </div>
        <p className="font-mono text-[11px] text-slate-400">
          3 certifications · B.Tech CSE
        </p>
      </div>

      {/* Top Tier: 3 Horizontal Certification Badges */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 lg:gap-4">
        {CERTIFICATIONS.map((cert) => {
          const style = certAccent[cert.accent];
          return (
            <article
              key={cert.id}
              className={`relative glass-panel rounded-2xl p-5 flex flex-col justify-between transition-all duration-300 ${style.border}`}
            >
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br ${style.glow}`}
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div
                    className={`h-10 w-10 rounded-xl border flex items-center justify-center ${style.iconBg}`}
                  >
                    <Award className="h-5 w-5" />
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-wide ${style.badge}`}
                  >
                    <BadgeCheck className="h-3 w-3" />
                    <span>VERIFIED · {cert.year}</span>
                  </span>
                </div>

                <p className={`font-mono text-[10px] tracking-[0.14em] uppercase ${style.text}`}>
                  {cert.code} {"//"} {cert.issuer}
                </p>
                <h3 className="mt-1.5 text-lg font-bold tracking-tight text-slate-50 leading-snug">
                  {cert.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-slate-300/90">
                  {cert.focus}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Bottom Tier: Education Node */}
      <div className="mt-4 lg:mt-5 relative glass-panel rounded-2xl p-5 lg:p-6 border-white/[0.1] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-400/[0.06] via-transparent to-emerald-400/[0.06]"
        />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 shrink-0 rounded-xl border border-cyan-400/25 bg-cyan-400/10 flex items-center justify-center text-cyan-300">
              <GraduationCap className="h-6 w-6" />
            </div>

            <div>
              <p className="font-mono text-[10px] tracking-[0.16em] text-cyan-300 uppercase">
                EDU_NODE // UNDERGRADUATE
              </p>
              <h3 className="mt-1 text-lg sm:text-xl font-bold tracking-tight text-slate-50">
                {EDUCATION.degree}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {EDUCATION.institution}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3 font-mono text-[11px] text-slate-400">
                <span>{EDUCATION.period}</span>
                <span className="text-slate-600">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-slate-500" />
                  {EDUCATION.location}
                </span>
              </div>
            </div>
          </div>

          <div className="shrink-0 self-start md:self-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-left md:text-right">
            <div className="font-mono text-[10px] tracking-[0.14em] text-emerald-300/80 uppercase">
              Academic Score
            </div>
            <div className="mt-0.5 font-mono text-xl font-bold text-emerald-300">
              {EDUCATION.score}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
