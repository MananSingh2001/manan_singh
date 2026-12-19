"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Observer } from "gsap/Observer";
import { REALMS } from "@/data/portfolio";
import { YggdrasilCanvas } from "@/components/canvas/YggdrasilCanvas";
import { TopBar } from "@/components/hud/TopBar";
import { RealmRail } from "@/components/hud/RealmRail";
import { AgentPalette } from "@/components/hud/AgentPalette";
import { RealmBifrost } from "@/components/phases/RealmBifrost";
import { RealmArtifacts } from "@/components/phases/RealmArtifacts";
import { RealmRoots } from "@/components/phases/RealmRoots";
import { RealmCanopy } from "@/components/phases/RealmCanopy";
import { RealmStars } from "@/components/phases/RealmStars";
import { RealmPortal } from "@/components/phases/RealmPortal";

const TRANSITION_LOCK_MS = 750;
const DESKTOP_MEDIA = "(min-width: 768px)";

function getRealmIndexFromHash(hash: string): number {
  const clean = hash.toLowerCase();
  const match = REALMS.find((r) => r.hash === clean || `#${r.id}` === clean);
  return match ? match.index : 0;
}

export function YggdrasilShell() {
  const [activeRealm, setActiveRealm] = useState<number>(0);
  const [selectedBranchIndex, setSelectedBranchIndex] = useState<number>(0);
  const [isDesktop, setIsDesktop] = useState<boolean>(true);
  const [isOracleOpen, setIsOracleOpen] = useState<boolean>(false);

  const activeRealmRef = useRef<number>(0);
  const isTransitioningRef = useRef<boolean>(false);
  const isOracleOpenRef = useRef<boolean>(false);
  const lockTimerRef = useRef<number | null>(null);
  const desktopSectionRefs = useRef<Array<HTMLElement | null>>([]);
  const mobileSectionRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    isOracleOpenRef.current = isOracleOpen;
  }, [isOracleOpen]);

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

  const syncHash = useCallback((index: number) => {
    const realm = REALMS[index];
    if (!realm) return;
    if (window.location.hash !== realm.hash) {
      window.history.replaceState(null, "", realm.hash);
    }
  }, []);

  const goToRealm = useCallback(
    (targetIndex: number, options?: { skipLock?: boolean; branchIndex?: number }) => {
      const clamped = Math.max(0, Math.min(REALMS.length - 1, targetIndex));
      if (typeof options?.branchIndex === "number") {
        setSelectedBranchIndex(options.branchIndex);
      }

      if (!isDesktop) {
        setActiveRealm(clamped);
        activeRealmRef.current = clamped;
        syncHash(clamped);
        mobileSectionRefs.current[clamped]?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }

      const current = activeRealmRef.current;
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

      activeRealmRef.current = clamped;
      setActiveRealm(clamped);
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

      // Direction-aware cosmic depth zoom/fade along Yggdrasil
      const tl = gsap.timeline();
      tl.to(outgoingEl, {
        autoAlpha: 0,
        y: direction * -26,
        scale: direction > 0 ? 1.035 : 0.965,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(outgoingEl, { pointerEvents: "none" });
        },
      }).fromTo(
        incomingEl,
        {
          autoAlpha: 0,
          y: direction * 26,
          scale: direction > 0 ? 0.96 : 1.04,
          pointerEvents: "none",
        },
        {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.45,
          ease: "power3.out",
          onComplete: () => {
            gsap.set(incomingEl, { pointerEvents: "auto" });
          },
        },
        "-=0.08"
      );

      lockTimerRef.current = window.setTimeout(() => {
        isTransitioningRef.current = false;
      }, TRANSITION_LOCK_MS);
    },
    [isDesktop, syncHash]
  );

  // Sync initial URL hash & panel visibility
  useEffect(() => {
    const initialIndex = getRealmIndexFromHash(window.location.hash);
    const shouldSyncState = initialIndex !== activeRealmRef.current;
    activeRealmRef.current = initialIndex;

    if (!window.location.hash) {
      window.history.replaceState(null, "", REALMS[initialIndex].hash);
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
        setActiveRealm(initialIndex);
      });
      return () => window.cancelAnimationFrame(raf);
    }
  }, [isDesktop]);

  useEffect(() => {
    const handleHashChange = () => {
      const next = getRealmIndexFromHash(window.location.hash);
      if (next !== activeRealmRef.current) {
        goToRealm(next, { skipLock: true });
      }
    };
    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [goToRealm]);

  // Global ⌘K / Ctrl+K shortcut for The Oracle
  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsOracleOpen((prev) => !prev);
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
        if (isOracleOpenRef.current || isTransitioningRef.current) return;
        const next = activeRealmRef.current + 1;
        if (next < REALMS.length) {
          goToRealm(next);
        }
      },
      onUp: () => {
        if (isOracleOpenRef.current || isTransitioningRef.current) return;
        const prev = activeRealmRef.current - 1;
        if (prev >= 0) {
          goToRealm(prev);
        }
      },
      ignore: "button,a,input,textarea,select,[role='dialog']",
    });

    const handleWheelPrevent = (e: WheelEvent) => {
      if (isOracleOpenRef.current) return;
      e.preventDefault();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOracleOpenRef.current) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToRealm(activeRealmRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToRealm(activeRealmRef.current - 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        goToRealm(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goToRealm(REALMS.length - 1);
      }
    };

    window.addEventListener("wheel", handleWheelPrevent, { passive: false });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      observer.kill();
      window.removeEventListener("wheel", handleWheelPrevent);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDesktop, goToRealm]);

  // Mobile IntersectionObserver for active realm camera & hash sync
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
        const idx = Number(visible.target.getAttribute("data-realm-index"));
        if (!Number.isNaN(idx) && idx !== activeRealmRef.current) {
          activeRealmRef.current = idx;
          setActiveRealm(idx);
          syncHash(idx);
        }
      },
      { threshold: [0.35, 0.55] }
    );

    sections.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [isDesktop, syncHash]);

  const handleOracleNavigate = useCallback(
    (realmIndex: number, branchIndex?: number) => {
      goToRealm(realmIndex, { skipLock: true, branchIndex });
    },
    [goToRealm]
  );

  const renderRealm = (index: number) => {
    const isActive = activeRealm === index;
    switch (index) {
      case 0:
        return (
          <RealmBifrost
            isActive={isActive}
            onEnterYggdrasil={() => goToRealm(1)}
          />
        );
      case 1:
        return <RealmArtifacts isActive={isActive} />;
      case 2:
        return (
          <RealmRoots
            isActive={isActive}
            selectedBranchIndex={selectedBranchIndex}
            onSelectBranch={setSelectedBranchIndex}
          />
        );
      case 3:
        return <RealmCanopy isActive={isActive} />;
      case 4:
        return <RealmStars isActive={isActive} />;
      case 5:
        return (
          <RealmPortal
            isActive={isActive}
            onReturnToBifrost={() => goToRealm(0)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-dvh w-full bg-cosmic text-slate-100">
      {/* Living Cosmic Yggdrasil Canvas */}
      <YggdrasilCanvas activeRealm={activeRealm} />

      {/* Persistent Global HUD */}
      <TopBar
        onSelectRealm={(idx) => goToRealm(idx, { skipLock: true })}
        onOpenOracle={() => setIsOracleOpen(true)}
      />

      <RealmRail
        activeRealm={activeRealm}
        onSelectRealm={(idx) => goToRealm(idx, { skipLock: true })}
      />

      {/* Desktop locked 100dvh stage vs Mobile vertical scroll */}
      {isDesktop ? (
        <main className="relative z-10 h-dvh w-screen overflow-hidden pt-14 md:pr-[166px] lg:pr-[188px]">
          <div className="relative h-full w-full max-w-[1080px] mx-auto px-6 lg:px-10">
            {REALMS.map((realm) => (
              <section
                key={realm.id}
                id={realm.id}
                ref={(el) => {
                  desktopSectionRefs.current[realm.index] = el;
                }}
                aria-label={`${realm.code} ${realm.label}`}
                aria-hidden={activeRealm !== realm.index}
                className={`absolute inset-0 px-6 lg:px-10 ${
                  activeRealm === realm.index
                    ? "pointer-events-auto"
                    : "pointer-events-none opacity-0 invisible"
                }`}
              >
                {renderRealm(realm.index)}
              </section>
            ))}
          </div>
        </main>
      ) : (
        <main className="relative z-10 pt-14 pb-10 px-4 sm:px-6 space-y-6">
          {REALMS.map((realm) => (
            <section
              key={realm.id}
              id={realm.id}
              data-realm-index={realm.index}
              ref={(el) => {
                mobileSectionRefs.current[realm.index] = el;
              }}
              aria-label={`${realm.code} ${realm.label}`}
              className="scroll-mt-16 border-b border-[#F5C451]/[0.08] last:border-b-0"
            >
              {renderRealm(realm.index)}
            </section>
          ))}
        </main>
      )}

      {/* Grounded ⌘K Agent Palette ("The Oracle") */}
      <AgentPalette
        isOpen={isOracleOpen}
        onClose={() => setIsOracleOpen(false)}
        onNavigate={handleOracleNavigate}
      />
    </div>
  );
}
