"use client";

import { BadgeCheck, GraduationCap } from "lucide-react";
import { CERTIFICATIONS, EDUCATION, type RealmTone } from "@/data/portfolio";

interface RealmStarsProps {
  isActive: boolean;
}

const starTone: Record<
  RealmTone,
  { text: string; dot: string; hairline: string }
> = {
  gold: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451] shadow-[0_0_18px_rgba(245,196,81,0.95)]",
    hairline: "hairline-gold",
  },
  cyan: {
    text: "text-[#38BDF8]",
    dot: "bg-[#38BDF8] shadow-[0_0_18px_rgba(56,189,248,0.95)]",
    hairline: "hairline-cyan",
  },
  emerald: {
    text: "text-[#10B981]",
    dot: "bg-[#10B981] shadow-[0_0_18px_rgba(16,185,129,0.95)]",
    hairline: "hairline-emerald",
  },
  dual: {
    text: "text-[#F5C451]",
    dot: "bg-[#F5C451]",
    hairline: "hairline-gold",
  },
};

export function RealmStars({}: RealmStarsProps) {
  return (
    <div className="flex flex-col justify-center md:h-full py-10 md:py-6 text-legible">
      {/* Header */}
      <div className="mb-10">
        <p className="font-mono text-[10px] sm:text-[11px] tracking-[0.22em] text-[#38BDF8] uppercase mb-2 flex items-center gap-3">
          <span className="inline-block h-px w-7 bg-gradient-to-r from-[#38BDF8] to-transparent" />
          <span>04 {"//"} THE CONSTELLATIONS</span>
        </p>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[0.025em] text-slate-50 cyan-glow-text">
          Certifications &amp; Education
        </h2>
      </div>

      {/* Top Tier: 3 Luminous Constellation Milestones (borderless, floating!) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
        {CERTIFICATIONS.map((cert) => {
          const style = starTone[cert.tone];
          return (
            <article key={cert.id} className="group relative pt-5">
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-px ${style.hairline} opacity-80 group-hover:opacity-100 transition-opacity`}
              />

              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className={`h-2.5 w-2.5 rounded-full ${style.dot}`} />
                  <span className={`font-mono text-[10px] tracking-[0.16em] uppercase ${style.text}`}>
                    {cert.issuer}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                  <BadgeCheck className={`h-3.5 w-3.5 ${style.text}`} />
                  <span>{cert.year}</span>
                </span>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white leading-snug">
                {cert.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-300/88 font-light">
                {cert.detail}
              </p>
            </article>
          );
        })}
      </div>

      {/* Bottom Tier: Clean Horizontal Education Baseline */}
      <div className="mt-12 pt-7 border-t border-white/[0.1] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <GraduationCap className="h-6 w-6 text-[#F5C451] shrink-0 mt-1" />
          <div>
            <p className="font-mono text-[10px] tracking-[0.18em] text-[#F5C451] uppercase">
              Undergraduate Milestone
            </p>
            <h3 className="mt-1 text-xl sm:text-2xl font-semibold tracking-tight text-white">
              {EDUCATION.degree}
            </h3>
            <p className="mt-1 font-mono text-xs text-slate-300/85">
              {EDUCATION.institution}
              <span className="mx-2 text-[#F5C451]/70">·</span>
              Class of {EDUCATION.year}
              <span className="mx-2 text-[#F5C451]/70">·</span>
              {EDUCATION.location}
            </p>
          </div>
        </div>

        <div className="md:text-right shrink-0">
          <div className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
            Academic Score
          </div>
          <div className="mt-0.5 font-display text-2xl sm:text-3xl font-bold text-[#10B981]">
            {EDUCATION.score}
          </div>
        </div>
      </div>
    </div>
  );
}
