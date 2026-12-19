"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { PHASES } from "@/data/portfolio";
import { ObsidianCanvas } from "@/components/canvas/ObsidianCanvas";
import { TopBar } from "@/components/hud/TopBar";
import { NodeRail } from "@/components/hud/NodeRail";
import { AgentPalette } from "@/components/hud/AgentPalette";
import { PhaseInit } from "@/components/phases/PhaseInit";
import { PhaseProof } from "@/components/phases/PhaseProof";
import { PhaseExperience } from "@/components/phases/PhaseExperience";
import { PhaseStack } from "@/components/phases/PhaseStack";
import { PhaseCredentials } from "@/components/phases/PhaseCredentials";
import { PhaseConnect } from "@/components/phases/PhaseConnect";

const TRANSITION_LOCK_MS = 700;
const DESKTOP_MEDIA = "(min-width: 768px)";

function getPhaseIndexFromHash(hash: string): number {
  const clean = hash.toLowerCase();
  const match = PHASES.find((p) => p.hash === clean || `#${p.id}` === clean);
  return match ? match.index : 0;
}

export function ExecutionGraphShell() {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [selectedSystemIndex, setSelectedSystemIndex] = useState<number>(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const [isAgentOpen, setIsAgentOpen] = useState<boolean>(false);

  const activePhaseRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const isAgentOpenRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const desktopSectionRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileSectionRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    isAgentOpenRef.current = isAgentOpen;
  }, [isAgentOpen]);

  // Clear pending lock timer on unmount
  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  // Track desktop (>= 768px) vs mobile (< 768px)
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA);
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  // Sync URL hash helper
  const syncHash = useCallback((index: number) => {
    const phase = PHASES[index];
    if (!phase) return;
    if (window.location.hash !== phase.hash) {
      window.history.replaceState(null, "", phase.hash);
    }
  }, []);

  // Navigate to a phase with direction-aware GSAP transition on desktop
  const goToPhase = useCallback(
    (targetIndex: number, options?: { skipLock?: boolean; systemIndex?: number }) => {
      const clamped = Math.max(0, Math.min(PHASES.length - 1, targetIndex));
      if (typeof options?.systemIndex === "number") {
        setSelectedSystemIndex(options.systemIndex);
      }

      if (!isDesktop) {
        setActivePhase(clamped);
        activePhaseRef.current = clamped;
        syncHash(clamped);
        const section = mobileSectionRefs.current[clamped];
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }

      const current = activePhaseRef.current;
      if (clamped === current) {
        syncHash(clamped);
        return;
      }

      if (!options?.skipLock && isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      const direction = clamped > current ? 1 : -1;
      const outgoingEl = desktopSectionRefs.current[current];
      const incomingEl = desktopSectionRefs.current[clamped];
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      activePhaseRef.current = clamped;
      setActivePhase(clamped);
      syncHash(clamped);

      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }

      if (reducedMotion || !outgoingEl || !incomingEl) {
        if (outgoingEl) {
          gsap.set(outgoingEl, { autoAlpha: 0, pointerEvents: "none" });
        }
        if (incomingEl) {
          gsap.set(incomingEl, { autoAlpha: 1, y: 0, scale: 1, pointerEvents: "auto" });
        }
        lockTimerRef.current = window.setTimeout(() => {
          isTransitioningRef.current = false;
        }, 120);
        return;
      }

      gsap.killTweensOf([outgoingEl, incomingEl]);

      const tl = gsap.timeline();
      tl.to(outgoingEl, {
        autoAlpha: 0,
        y: direction * -30,
        scale: 0.985,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(outgoingEl, { pointerEvents: "none" });
        },
      }).fromTo(
        incomingEl,
        {
          autoAlpha: 0,
          y: direction * 30,
          scale: 0.985,
          pointerEvents: "none",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.42,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(incomingEl, { pointerEvents: "auto" });
          },
        },
        "-=0.06"
      );

      lockTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false;
      }, TRANSITION_LOCK_MS);
    },
    [isDesktop, syncHash]
  );

  // Initialize desktop panel visibility & initial URL hash sync
  useEffect(() => {
    const initialIndex = getPhaseIndexFromHash(window.location.hash);
    const shouldSyncState = initialIndex !== activePhaseRef.current;
    activePhaseRef.current = initialIndex;
    if (!window.location.hash) {
      window.history.replaceState(null, "", PHASES[initialIndex].hash);
    }

    if (isDesktop) {
      desktopSectionRefs.current.forEach((el, idx) => {
        if (!el) return;
        gsap.set(el, {
          autoAlpha: idx === initialIndex ? 1 : 0,
          y: 0,
          scale: 1,
          pointerEvents: idx === initialIndex ? "auto" : "none",
        });
      });
    } else if (initialIndex > 0) {
      mobileSectionRefs.current[initialIndex]?.scrollIntoView({ behavior: "auto" });
    }

    if (shouldSyncState) {
      const raf = window.requestAnimationFrame(() => {
        setActivePhase(initialIndex);
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [isDesktop]);

  // Listen to external hashchange
  useEffect(() => {
    const handleHashChange = () => {
      const next = getPhaseIndexFromHash(window.location.hash);
      if (next !== activePhaseRef.current) {
        goToPhase(next, { skipLock: true });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [goToPhase]);

  // Global ⌘K / Ctrl+K shortcut for Grounded Agent Palette
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsAgentOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  // Desktop GSAP Observer + Keyboard Navigation
  useEffect(() => {
    if (!isDesktop) return;

    gsap.registerPlugin(Observer);

    const observer = Observer.create({
      target: window,
      type: "wheel,touch",
      wheelSpeed: 1,
      tolerance: 40,
      preventDefault: false,
      onDown: () => {
        if (isAgentOpenRef.current || isTransitioningRef.current) return;
        const next = activePhaseRef.current + 1;
        if (next < PHASES.length) {
          goToPhase(next);
        }
      },
      onUp: () => {
        if (isAgentOpenRef.current || isTransitioningRef.current) return;
        const prev = activePhaseRef.current - 1;
        if (prev >= 0) {
          goToPhase(prev);
        }
      },
      ignore: "button,a,input,textarea,select,[role='dialog']",
    });

    const handleWheelPrevent = (e: WheelEvent) => {
      if (isAgentOpenRef.current) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isAgentOpenRef.current) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToPhase(activePhaseRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToPhase(activePhaseRef.current - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToPhase(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToPhase(PHASES.length - 1);
      }
    };

    window.addEventListener("wheel", handleWheelPrevent, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      observer.kill();
      window.removeEventListener("wheel", handleWheelPrevent);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDesktop, goToPhase]);

  // Mobile IntersectionObserver so canvas parallax & hash reflect visible phase
  useEffect(() => {
    if (isDesktop) return;
    const sections = mobileSectionRefs.current.filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const idx = Number(visible.target.getAttribute("data-phase-index"));
        if (!Number.isNaN(idx) && idx !== activePhaseRef.current) {
          activePhaseRef.current = idx;
          setActivePhase(idx);
          syncHash(idx);
        }
      },
      { threshold: [0.35, 0.55] }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isDesktop, syncHash]);

  const handleAgentNavigate = useCallback(
    (phaseIndex: number, systemIndex?: number) => {
      goToPhase(phaseIndex, { skipLock: true, systemIndex });
    },
    [goToPhase]
  );

  const renderPhase = (index: number) => {
    const isActive = activePhase === index;
    switch (index) {
      case 0:
        return <PhaseInit isActive={isActive} onEnterGraph={() => goToPhase(1)} />;
      case 1:
        return <PhaseProof isActive={isActive} />;
      case 2:
        return (
          <PhaseExperience
            isActive={isActive}
            selectedSystemIndex={selectedSystemIndex}
            onSelectSystem={setSelectedSystemIndex}
          />
        );
      case 3:
        return <PhaseStack isActive={isActive} />;
      case 4:
        return <PhaseCredentials isActive={isActive} />;
      case 5:
        return <PhaseConnect isActive={isActive} onReplay={() => goToPhase(0)} />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-dvh w-full bg-obsidian text-slate-100">
      {/* Living Obsidian Canvas Background */}
      <ObsidianCanvas activePhase={activePhase} />

      {/* Persistent Global HUD */}
      <TopBar
        onSelectPhase={(idx) => goToPhase(idx, { skipLock: true })}
        onOpenAgent={() => setIsAgentOpen(true)}
      />

      <NodeRail
        activePhase={activePhase}
        onSelectPhase={(idx) => goToPhase(idx, { skipLock: true })}
      />

      {/* Main Content Stage */}
      {isDesktop ? (
        <main
          ref={stageRef}
          className="relative z-10 h-dvh w-screen overflow-hidden pt-14 md:pr-[168px] lg:pr-[190px]"
        >
          <div className="relative h-full w-full max-w-[1080px] mx-auto px-6 lg:px-10">
            {PHASES.map((phase) => (
              <section
                key={phase.id}
                id={phase.id}
                ref={(el) => {
                  desktopSectionRefs.current[phase.index] = el;
                }}
                aria-label={`${phase.code} ${phase.label}`}
                aria-hidden={activePhase !== phase.index}
                className={`absolute inset-0 px-6 lg:px-10 ${
                  activePhase === phase.index
                    ? "pointer-events-auto"
                    : "pointer-events-none opacity-0 invisible"
                }`}
              >
                {renderPhase(phase.index)}
              </section>
            ))}
          </div>
        </main>
      ) : (
        <main className="relative z-10 pt-14 pb-10 px-4 sm:px-6 space-y-6">
          {PHASES.map((phase) => (
            <section
              key={phase.id}
              id={phase.id}
              data-phase-index={phase.index}
              ref={(el) => {
                mobileSectionRefs.current[phase.index] = el;
              }}
              aria-label={`${phase.code} ${phase.label}`}
              className="scroll-mt-16 border-b border-white/[0.06] last:border-b-0"
            >
              {renderPhase(phase.index)}
            </section>
          ))}
        </main>
      )}

      {/* Grounded ⌘K Agent Palette */}
      <AgentPalette
        isOpen={isAgentOpen}
        onClose={() => setIsAgentOpen(false)}
        onNavigate={handleAgentNavigate}
      />
    </div>
  );
}
