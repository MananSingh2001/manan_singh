"use client";

import { REALMS } from "@/data/portfolio";

interface RealmRailProps {
  activeRealm: number;
  onSelectRealm: (index: number) => void;
}

export function RealmRail({ activeRealm, onSelectRealm }: RealmRailProps) {
  const progressPct = (activeRealm / (REALMS.length - 1)) * 100;

  return (
    <nav
      aria-label="Cosmic Yggdrasil realms"
      className="hidden md:flex fixed right-5 lg:right-7 top-1/2 -translate-y-1/2 z-40 flex-col items-end"
    >
      <div className="relative flex flex-col gap-5 py-1">
        {/* Constellation spine track */}
        <span
          aria-hidden="true"
          className="absolute right-[7px] top-3 bottom-3 w-px bg-white/[0.1]"
        />
        {/* Active golden-to-cyan progression thread */}
        <span
          aria-hidden="true"
          style={{ height: `${progressPct}%` }}
          className="absolute right-[7px] top-3 max-h-[calc(100%-24px)] w-px bg-gradient-to-b from-[#F5C451] via-[#38BDF8] to-[#10B981] shadow-[0_0_8px_rgba(245,196,81,0.5)] transition-[height] duration-500 ease-out"
        />

        {REALMS.map((realm) => {
          const isActive = realm.index === activeRealm;
          const isPassed = realm.index < activeRealm;

          return (
            <button
              key={realm.id}
              type="button"
              onClick={() => onSelectRealm(realm.index)}
              aria-current={isActive ? "step" : undefined}
              aria-label={`Jump to Realm ${realm.code} ${realm.label}`}
              className="group relative flex items-center gap-3 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C451]/70 rounded px-1 py-0.5"
            >
              <span
                className={`font-mono text-[10px] tracking-[0.15em] transition-all duration-300 ${
                  isActive
                    ? "text-[#F5C451] font-semibold opacity-100 gold-glow-text"
                    : isPassed
                    ? "text-slate-400 opacity-75 group-hover:opacity-100 group-hover:text-amber-200"
                    : "text-slate-500 opacity-55 group-hover:opacity-100 group-hover:text-slate-200"
                }`}
              >
                <span className={isActive ? "mr-1.5 text-amber-200/70" : "mr-1.5 text-slate-600"}>
                  {realm.code}
                </span>
                {realm.label}
              </span>

              <span
                className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                  isActive
                    ? "border-[#F5C451]/80 bg-[#05070D] shadow-[0_0_16px_rgba(245,196,81,0.65)]"
                    : isPassed
                    ? "border-[#F5C451]/35 bg-[#0E121E]"
                    : "border-white/15 bg-[#05070D] group-hover:border-[#F5C451]/50"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-[#F5C451] scale-125 shadow-[0_0_10px_rgba(245,196,81,0.95)]"
                      : isPassed
                      ? "bg-amber-300/75"
                      : "bg-slate-600 group-hover:bg-amber-200"
                  }`}
                />
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
