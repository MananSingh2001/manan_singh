"use client";

import { useEffect, useRef } from "react";

interface ObsidianCanvasProps {
  activePhase: number;
}

interface GraphNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  tone: "cyan" | "gold" | "emerald";
  depth: number;
}

const NODE_COUNT_DESKTOP = 42;
const NODE_COUNT_MOBILE = 20;
const LINK_DISTANCE = 155;

export function ObsidianCanvas({ activePhase }: ObsidianCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const phaseRef = useRef<number>(activePhase);

  useEffect(() => {
    phaseRef.current = activePhase;
  }, [activePhase]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = mediaQuery.matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let currentOffsetY = phaseRef.current * 44;
    let currentOffsetX = 0;
    let isHidden = document.hidden;

    const createNodes = (w: number, h: number): GraphNode[] => {
      const count = w < 768 ? NODE_COUNT_MOBILE : NODE_COUNT_DESKTOP;
      const tones: Array<"cyan" | "gold" | "emerald"> = ["cyan", "cyan", "gold", "emerald"];
      return Array.from({ length: count }, (_, idx) => {
        const seed = (idx * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((idx * 4271 + 17291) % 233280) / 233280;
        const r3 = ((idx * 2971 + 7919) % 233280) / 233280;
        return {
          x: r1 * w,
          y: r2 * h,
          vx: (r3 - 0.5) * 0.28,
          vy: ((idx % 2 === 0 ? 1 : -1) * (0.1 + r3 * 0.14)),
          radius: idx % 5 === 0 ? 2.2 : 1.35,
          tone: tones[idx % tones.length],
          depth: 0.45 + (idx % 4) * 0.25,
        };
      });
    };

    let nodes: GraphNode[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes = createNodes(width, height);
    };

    const drawFrame = () => {
      const targetY = phaseRef.current * 44;
      const targetX = (phaseRef.current % 2 === 0 ? -1 : 1) * phaseRef.current * 14;
      currentOffsetY += (targetY - currentOffsetY) * 0.06;
      currentOffsetX += (targetX - currentOffsetX) * 0.06;

      // Deep Obsidian base
      ctx.fillStyle = "#07090E";
      ctx.fillRect(0, 0, width, height);

      // Ambient radial glows shifted subtly by phase
      const cyanGlowX = width * 0.18 + currentOffsetX * 0.9;
      const cyanGlowY = height * 0.22 - (phaseRef.current * height * 0.04);
      const cyanGrad = ctx.createRadialGradient(cyanGlowX, cyanGlowY, 10, cyanGlowX, cyanGlowY, Math.max(width, height) * 0.52);
      cyanGrad.addColorStop(0, "rgba(56, 189, 248, 0.07)");
      cyanGrad.addColorStop(1, "rgba(7, 9, 14, 0)");
      ctx.fillStyle = cyanGrad;
      ctx.fillRect(0, 0, width, height);

      const goldGlowX = width * 0.82 - currentOffsetX * 0.8;
      const goldGlowY = height * 0.72 - ((phaseRef.current - 2) * height * 0.035);
      const goldGrad = ctx.createRadialGradient(goldGlowX, goldGlowY, 10, goldGlowX, goldGlowY, Math.max(width, height) * 0.45);
      goldGrad.addColorStop(0, "rgba(245, 158, 11, 0.055)");
      goldGrad.addColorStop(1, "rgba(7, 9, 14, 0)");
      ctx.fillStyle = goldGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle coordinate grid with parallax offset
      const gridSize = 64;
      const gridX = ((-currentOffsetX * 0.35) % gridSize + gridSize) % gridSize;
      const gridY = ((-currentOffsetY * 0.4) % gridSize + gridSize) % gridSize;

      ctx.strokeStyle = "rgba(255, 255, 255, 0.028)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = gridX; x < width; x += gridSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = gridY; y < height; y += gridSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Tiny grid intersections (subtle architectural ticks)
      ctx.fillStyle = "rgba(148, 163, 184, 0.09)";
      for (let x = gridX; x < width; x += gridSize * 2) {
        for (let y = gridY; y < height; y += gridSize * 2) {
          ctx.fillRect(x, y, 2, 2);
        }
      }

      // Compute shifted positions for nodes
      const projected = nodes.map((n) => {
        if (!reducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -20) n.x = width + 20;
          if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          if (n.y > height + 20) n.y = -20;
        }
        const px = ((n.x - currentOffsetX * n.depth) % width + width) % width;
        const py = ((n.y - currentOffsetY * n.depth) % height + height) % height;
        return { px, py, node: n };
      });

      // Connected circuit edges
      ctx.lineWidth = 0.85;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.px - b.px;
          const dy = a.py - b.py;
          const distSq = dx * dx + dy * dy;
          if (distSq < LINK_DISTANCE * LINK_DISTANCE) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / LINK_DISTANCE) * 0.13;
            const isGoldEdge = a.node.tone === "gold" || b.node.tone === "gold";
            ctx.strokeStyle = isGoldEdge
              ? `rgba(245, 158, 11, ${alpha * 0.85})`
              : `rgba(56, 189, 248, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.px, a.py);
            ctx.lineTo(b.px, b.py);
            ctx.stroke();
          }
        }
      }

      // Circuit nodes
      for (const { px, py, node } of projected) {
        if (node.tone === "gold") {
          ctx.fillStyle = "rgba(245, 158, 11, 0.42)";
        } else if (node.tone === "emerald") {
          ctx.fillStyle = "rgba(16, 185, 129, 0.36)";
        } else {
          ctx.fillStyle = "rgba(56, 189, 248, 0.42)";
        }
        ctx.beginPath();
        ctx.arc(px, py, node.radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = () => {
      if (isHidden) return;
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      isHidden = document.hidden;
      if (!isHidden && !reducedMotion) {
        cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      cancelAnimationFrame(rafId);
      drawFrame();
      if (!reducedMotion && !isHidden) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleResize = () => {
      resize();
      drawFrame();
    };

    resize();
    drawFrame();
    if (!reducedMotion && !isHidden) {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", handleVisibility);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
