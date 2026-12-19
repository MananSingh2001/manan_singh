"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { PHASES } from "@/data/phases";
import Yggdrasil3D from "@/components/canvas/Yggdrasil3D";
import { GlobalHud } from "@/components/hud/GlobalHud";
import { PhaseHero } from "@/components/phases/PhaseHero";
import { PhaseSprout } from "@/components/phases/PhaseSprout";
import { PhaseRoots } from "@/components/phases/PhaseRoots";
import { PhaseBranches } from "@/components/phases/PhaseBranches";
import { PhaseCanopy } from "@/components/phases/PhaseCanopy";
import { PhasePortal } from "@/components/phases/PhasePortal";
import { DeepDiveDrawer } from "@/components/hud/DeepDiveDrawer";

const TRANSITION_LOCK_MS = 850;
const DESKTOP_MEDIA = "(min-width: 768px)";

function getPhaseIndexFromHash(hash: string): number {
  const normalized = hash.toLowerCase();
  const found = PHASES.find(
    (p) => p.hash === normalized || `#${p.id}` === normalized
  );
  return found ? found.index : 0;
}

export function PhaseController() {
  const [activePhase, setActivePhase] = useState<number>(0);
  const [activeRootIndex, setActiveRootIndex] = useState<number>(0);
  const [activeBranchIndex, setActiveBranchIndex] = useState<number>(0);
  const [activeCanopyIndex, setActiveCanopyIndex] = useState<number>(0);
  const [isStackOpen, setIsStackOpen] = useState<boolean>(false);
  const [deepDiveId, setDeepDiveId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);

  const activePhaseRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const isOverlayOpenRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    isOverlayOpenRef.current = isStackOpen || deepDiveId !== null;
  }, [isStackOpen, deepDiveId]);

  const syncHash = useCallback((index: number) => {
    const phase = PHASES[index];
    if (!phase) return;
    if (window.location.hash !== phase.hash) {
      window.history.replaceState(null, "", phase.hash);
    }
  }, []);

  const goToPhase = useCallback(
    (target: number, options?: { skipLock?: boolean }) => {
      const clamped = Math.max(0, Math.min(PHASES.length - 1, target));
      if (clamped === activePhaseRef.current) {
        syncHash(clamped);
        return;
      }

      if (!options?.skipLock && isTransitioningRef.current) return;

      isTransitioningRef.current = true;
      activePhaseRef.current = clamped;
      setActivePhase(clamped);
      syncHash(clamped);

      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }

      lockTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false;
      }, TRANSITION_LOCK_MS);
    },
    [syncHash]
  );

  useEffect(() => {
    return () => {
      if (lockTimerRef.current !== null) {
        window.clearTimeout(lockTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_MEDIA);
    const apply = () => setIsDesktop(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const initial = getPhaseIndexFromHash(window.location.hash);
    if (!window.location.hash) {
      window.history.replaceState(null, "", PHASES[initial].hash);
    }

    let rafId: number | null = null;
    if (initial !== activePhaseRef.current) {
      activePhaseRef.current = initial;
      rafId = window.requestAnimationFrame(() => {
        setActivePhase(initial);
      });
    }

    const handleHashChange = () => {
      const next = getPhaseIndexFromHash(window.location.hash);
      if (next !== activePhaseRef.current) {
        goToPhase(next, { skipLock: true });
      }
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [goToPhase]);

  useEffect(() => {
    if (!isDesktop) return;

    gsap.registerPlugin(Observer);

    const observer = Observer.create({
      target: window,
      type: "wheel,touch",
      wheelSpeed: 1,
      tolerance: 45,
      preventDefault: false,
      onDown: () => {
        if (isOverlayOpenRef.current || isTransitioningRef.current) return;
        goToPhase(activePhaseRef.current + 1);
      },
      onUp: () => {
        if (isOverlayOpenRef.current || isTransitioningRef.current) return;
        goToPhase(activePhaseRef.current - 1);
      },
      ignore: "button,a,input,textarea,select,[role='dialog']",
    });

    const preventWheelScroll = (e: WheelEvent) => {
      if (isOverlayOpenRef.current) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOverlayOpenRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToPhase(activePhaseRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToPhase(activePhaseRef.current - 1);
      }
    };

    window.addEventListener("wheel", preventWheelScroll, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      observer.kill();
      window.removeEventListener("wheel", preventWheelScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDesktop, goToPhase]);

  return (
    <main className="relative h-[100dvh] w-screen overflow-hidden bg-[#05070C]">
      {/* Chronological Growing 3D Yggdrasil Tree */}
      <Yggdrasil3D
        activePhase={activePhase}
        activeRootIndex={activeRootIndex}
        onSelectRoot={setActiveRootIndex}
        activeBranchIndex={activeBranchIndex}
        onSelectBranch={setActiveBranchIndex}
        activeCanopyIndex={activeCanopyIndex}
        onSelectCanopy={setActiveCanopyIndex}
      />

      {/* Smooth left-side dark gradient backdrop keeping dense left 64% data razor-sharp */}
      <div
        aria-hidden="true"
        className="fixed inset-y-0 left-0 w-full md:w-[68%] z-10 bg-gradient-to-r from-[#05070C] via-[#05070C]/90 to-transparent pointer-events-none"
      />

      {/* Persistent Global HUD */}
      <GlobalHud activePhase={activePhase} goToPhase={goToPhase} />

      {/* 6 Chronological Growth Phases */}
      <PhaseHero isActive={activePhase === 0} onEnter={() => goToPhase(1)} />
      <PhaseSprout isActive={activePhase === 1} />
      <PhaseRoots
        isActive={activePhase === 2}
        activeIndex={activeRootIndex}
        onSelect={setActiveRootIndex}
        onInspect={setDeepDiveId}
      />
      <PhaseBranches
        isActive={activePhase === 3}
        activeIndex={activeBranchIndex}
        onSelect={setActiveBranchIndex}
        onInspect={setDeepDiveId}
      />
      <PhaseCanopy
        isActive={activePhase === 4}
        activeIndex={activeCanopyIndex}
        onSelect={setActiveCanopyIndex}
        onInspect={setDeepDiveId}
      />
      <PhasePortal
        isActive={activePhase === 5}
        onReplay={() => goToPhase(0, { skipLock: true })}
        isStackOpen={isStackOpen}
        onToggleStack={setIsStackOpen}
      />

      {/* Slide-over Deep-Dive Drawer (pauses GSAP Observer while open) */}
      <DeepDiveDrawer
        itemId={deepDiveId}
        onClose={() => setDeepDiveId(null)}
      />
    </main>
  );
}
