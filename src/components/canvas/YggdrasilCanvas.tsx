"use client";

import { useEffect, useRef } from "react";

interface YggdrasilCanvasProps {
  activeRealm: number;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  depth: number;
  tint: "white" | "gold" | "cyan" | "violet";
}

interface TreeBranch {
  x0: number;
  y0: number;
  cx1: number;
  cy1: number;
  cx2: number;
  cy2: number;
  x1: number;
  y1: number;
  thickness: number;
  level: number;
  tone: "gold" | "cyan" | "violet";
  isRoot: boolean;
  phase: number;
  strands: number;
}

interface SapParticle {
  branchIdx: number;
  t: number;
  speed: number;
  size: number;
  tone: "gold" | "cyan" | "white";
  alpha: number;
}

interface BlossomNode {
  x: number;
  y: number;
  radius: number;
  tone: "gold" | "cyan" | "violet";
  phase: number;
  alpha: number;
}

interface CameraPreset {
  anchorX: number; // fraction of viewport width where tree origin sits
  anchorY: number; // fraction of viewport height where tree heart sits
  scale: number;
  goldIntensity: number;
  cyanIntensity: number;
  violetIntensity: number;
}

// Camera choreography per realm
const CAMERA_PRESETS: CameraPreset[] = [
  // 00 BIFROST: Complete tree framed cleanly on RIGHT 45% (zero clash with left-aligned hero text)
  { anchorX: 0.72, anchorY: 0.56, scale: 0.90, goldIntensity: 1.0, cyanIntensity: 0.9, violetIntensity: 0.7 },
  // 01 ARTIFACTS: Zoom into glowing mid-branches
  { anchorX: 0.54, anchorY: 0.50, scale: 1.48, goldIntensity: 1.15, cyanIntensity: 1.1, violetIntensity: 0.65 },
  // 02 ROOTS: Pan down into intertwined glowing root network
  { anchorX: 0.52, anchorY: 0.22, scale: 1.40, goldIntensity: 1.05, cyanIntensity: 0.95, violetIntensity: 1.05 },
  // 03 CANOPY: Pan up into star-lit blossom canopy
  { anchorX: 0.52, anchorY: 0.86, scale: 1.42, goldIntensity: 1.1, cyanIntensity: 1.2, violetIntensity: 0.8 },
  // 04 STARS: Pull back to the celestial crown
  { anchorX: 0.50, anchorY: 0.96, scale: 1.04, goldIntensity: 0.9, cyanIntensity: 1.15, violetIntensity: 0.95 },
  // 05 PORTAL: Center the glowing heart of Yggdrasil behind finale
  { anchorX: 0.50, anchorY: 0.55, scale: 1.22, goldIntensity: 1.15, cyanIntensity: 1.0, violetIntensity: 0.85 },
];

/** Deterministic pseudo-random helper so the tree looks sculpted & organic every load */
function seeded(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** Generate a sculpted, organic Yggdrasil World Tree in tree-local space (unit ~ 1px scale where height ≈ 760) */
function buildTree(): { branches: TreeBranch[]; blossoms: BlossomNode[] } {
  const branches: TreeBranch[] = [];
  const blossoms: BlossomNode[] = [];

  const growBranch = (
    x: number,
    y: number,
    angle: number,
    length: number,
    thickness: number,
    level: number,
    isRoot: boolean,
    seed: number,
    forcedTone?: "gold" | "cyan" | "violet"
  ) => {
    const curve = (seeded(seed + 1.3) - 0.5) * (isRoot ? 0.65 : 0.52);
    const curve2 = (seeded(seed + 2.7) - 0.5) * (isRoot ? 0.55 : 0.45);
    const endX = x + Math.cos(angle + curve * 0.45) * length;
    const endY = y + Math.sin(angle + curve * 0.45) * length;

    const c1Len = length * (0.32 + seeded(seed + 3.1) * 0.12);
    const c2Len = length * (0.66 + seeded(seed + 4.4) * 0.12);

    const cx1 = x + Math.cos(angle + curve) * c1Len;
    const cy1 = y + Math.sin(angle + curve) * c1Len;
    const cx2 = x + Math.cos(angle + curve2) * c2Len;
    const cy2 = y + Math.sin(angle + curve2) * c2Len;

    const tone: "gold" | "cyan" | "violet" =
      forcedTone ??
      (isRoot
        ? seeded(seed + 5.9) > 0.62
          ? "violet"
          : seeded(seed + 5.9) > 0.36
          ? "cyan"
          : "gold"
        : seeded(seed + 6.7) > 0.56
        ? "cyan"
        : "gold");

    branches.push({
      x0: x,
      y0: y,
      cx1,
      cy1,
      cx2,
      cy2,
      x1: endX,
      y1: endY,
      thickness,
      level,
      tone,
      isRoot,
      phase: seeded(seed + 8.2) * Math.PI * 2,
      strands: level === 0 ? 5 : level === 1 ? 3 : level === 2 ? 2 : 1,
    });

    const maxLevel = isRoot ? 3 : 4;
    if (level >= maxLevel) {
      blossoms.push({
        x: endX,
        y: endY,
        radius: 1.6 + seeded(seed + 9.4) * 2.8,
        tone,
        phase: seeded(seed + 10.1) * Math.PI * 2,
        alpha: 0.4 + seeded(seed + 11.7) * 0.48,
      });
      return;
    }

    // Add a soft tip bloom at mid-high branching points too
    if (level >= 2 && seeded(seed + 12.2) > 0.35) {
      blossoms.push({
        x: endX,
        y: endY,
        radius: 1.1 + seeded(seed + 13.5) * 1.6,
        tone: seeded(seed + 14.1) > 0.5 ? "gold" : "cyan",
        phase: seeded(seed + 15.0) * Math.PI * 2,
        alpha: 0.25 + seeded(seed + 16.3) * 0.3,
      });
    }

    const children = level === 0 ? 3 : level === 1 ? 2 : seeded(seed + 17.7) > 0.42 ? 2 : 1;
    const spreadBase = isRoot ? 0.52 : 0.48;

    for (let i = 0; i < children; i++) {
      const spreadOffset =
        children === 1
          ? (seeded(seed + i * 7.1) - 0.5) * 0.42
          : ((i / (children - 1)) - 0.5) * 2 * (spreadBase + (seeded(seed + i * 5.3) - 0.5) * 0.28);

      const childLen = length * (0.64 + seeded(seed + i * 3.9 + 20) * 0.16);
      const childThick = Math.max(0.6, thickness * 0.6);
      const childTone =
        level === 0 && i === 1 ? "gold" : forcedTone && level < 2 ? forcedTone : undefined;

      growBranch(
        endX,
        endY,
        angle + curve * 0.35 + spreadOffset,
        childLen,
        childThick,
        level + 1,
        isRoot,
        seed * 1.7 + i * 19.3 + 7,
        childTone
      );
    }
  };

  // --- TRUNK: Graceful multi-strand central energy spire rising slightly curved ---
  const trunkTopY = -62;
  const trunkBottomY = 148;

  // Primary sculpted trunk spine
  branches.push({
    x0: 0,
    y0: trunkBottomY,
    cx1: -34,
    cy1: 72,
    cx2: 36,
    cy2: 8,
    x1: 0,
    y1: trunkTopY,
    thickness: 8.5,
    level: 0,
    tone: "gold",
    isRoot: false,
    phase: 0,
    strands: 6,
  });

  // Counter-twisted trunk ribbon (Loki-style golden helix energy)
  branches.push({
    x0: -12,
    y0: trunkBottomY + 12,
    cx1: 42,
    cy1: 78,
    cx2: -38,
    cy2: 2,
    x1: 4,
    y1: trunkTopY - 8,
    thickness: 5.5,
    level: 0,
    tone: "cyan",
    isRoot: false,
    phase: 2.1,
    strands: 3,
  });

  // --- CANOPY BOUGHS: Wide organic sweeping crown ---
  const canopyConfigs: Array<{ x: number; y: number; angle: number; len: number; thick: number; seed: number; tone?: "gold" | "cyan" | "violet" }> = [
    { x: 0, y: trunkTopY, angle: -Math.PI / 2, len: 122, thick: 4.8, seed: 101, tone: "gold" },
    { x: -4, y: trunkTopY + 18, angle: -Math.PI / 2 - 0.56, len: 132, thick: 4.4, seed: 207, tone: "gold" },
    { x: 6, y: trunkTopY + 14, angle: -Math.PI / 2 + 0.54, len: 136, thick: 4.5, seed: 311, tone: "cyan" },
    { x: -12, y: trunkTopY + 52, angle: -Math.PI / 2 - 1.02, len: 138, thick: 3.6, seed: 419, tone: "cyan" },
    { x: 14, y: trunkTopY + 46, angle: -Math.PI / 2 + 1.0, len: 142, thick: 3.8, seed: 523, tone: "gold" },
    { x: -8, y: trunkTopY + 86, angle: -Math.PI / 2 - 1.24, len: 108, thick: 2.6, seed: 631, tone: "violet" },
    { x: 12, y: trunkTopY + 82, angle: -Math.PI / 2 + 1.22, len: 112, thick: 2.6, seed: 739, tone: "violet" },
  ];

  for (const cfg of canopyConfigs) {
    growBranch(cfg.x, cfg.y, cfg.angle, cfg.len, cfg.thick, 1, false, cfg.seed, cfg.tone);
  }

  // --- ROOT NETWORK: Wide glowing subterranean/cosmic tendrils ---
  const rootConfigs: Array<{ x: number; y: number; angle: number; len: number; thick: number; seed: number; tone?: "gold" | "cyan" | "violet" }> = [
    { x: 0, y: trunkBottomY, angle: Math.PI / 2, len: 115, thick: 4.2, seed: 811, tone: "gold" },
    { x: -10, y: trunkBottomY - 10, angle: Math.PI / 2 + 0.58, len: 128, thick: 4.0, seed: 919, tone: "gold" },
    { x: 10, y: trunkBottomY - 8, angle: Math.PI / 2 - 0.56, len: 132, thick: 4.0, seed: 1021, tone: "cyan" },
    { x: -16, y: trunkBottomY - 28, angle: Math.PI / 2 + 1.08, len: 138, thick: 3.2, seed: 1129, tone: "violet" },
    { x: 18, y: trunkBottomY - 24, angle: Math.PI / 2 - 1.06, len: 140, thick: 3.3, seed: 1237, tone: "gold" },
  ];

  for (const cfg of rootConfigs) {
    growBranch(cfg.x, cfg.y, cfg.angle, cfg.len, cfg.thick, 1, true, cfg.seed, cfg.tone);
  }

  return { branches, blossoms };
}

function evalCubic(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

export function YggdrasilCanvas({ activeRealm }: YggdrasilCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const realmRef = useRef<number>(activeRealm);

  useEffect(() => {
    realmRef.current = activeRealm;
  }, [activeRealm]);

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
    let time = 0;
    let isHidden = document.hidden;

    // Camera state (smoothly lerped between realm presets)
    const initial = CAMERA_PRESETS[realmRef.current] ?? CAMERA_PRESETS[0];
    let camAnchorX = initial.anchorX;
    let camAnchorY = initial.anchorY;
    let camScale = initial.scale;
    let goldInt = initial.goldIntensity;
    let cyanInt = initial.cyanIntensity;
    let violetInt = initial.violetIntensity;

    // Mouse parallax (normalized -1..1)
    let targetMouseX = 0;
    let targetMouseY = 0;
    let mouseX = 0;
    let mouseY = 0;

    const { branches, blossoms } = buildTree();
    let stars: Star[] = [];
    let particles: SapParticle[] = [];

    const initParticlesAndStars = (w: number, h: number) => {
      const starCount = w < 768 ? 85 : 190;
      const tints: Array<"white" | "gold" | "cyan" | "violet"> = [
        "white",
        "white",
        "white",
        "white",
        "gold",
        "cyan",
        "violet",
      ];
      stars = Array.from({ length: starCount }, (_, i) => {
        const r1 = seeded(i * 3.1 + 1);
        const r2 = seeded(i * 5.7 + 2);
        const r3 = seeded(i * 7.3 + 3);
        return {
          x: r1 * w,
          y: r2 * h,
          radius: r3 > 0.9 ? 1.8 : r3 > 0.58 ? 1.15 : 0.65,
          baseAlpha: 0.16 + r3 * 0.58,
          phase: r1 * Math.PI * 2,
          speed: 0.5 + r2 * 1.4,
          depth: 0.25 + (i % 5) * 0.22,
          tint: tints[i % tints.length],
        };
      });

      const pCount = w < 768 ? 30 : 72;
      particles = Array.from({ length: pCount }, (_, i) => {
        const toneRoll = i % 5;
        return {
          branchIdx: Math.floor(seeded(i * 9.1 + 4) * branches.length),
          t: seeded(i * 4.3 + 5),
          speed: 0.0011 + seeded(i * 6.2 + 6) * 0.0024,
          size: toneRoll === 0 ? 2.2 : 1.1 + seeded(i * 2.1 + 7) * 0.9,
          tone: toneRoll === 0 ? "white" : toneRoll % 2 === 0 ? "cyan" : "gold",
          alpha: 0.4 + seeded(i * 8.4 + 8) * 0.5,
        };
      });
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticlesAndStars(width, height);
    };

    const rgbFor = (tone: "gold" | "cyan" | "violet" | "white") => {
      if (tone === "gold") return "245, 196, 81";
      if (tone === "cyan") return "56, 189, 248";
      if (tone === "violet") return "168, 85, 247";
      return "255, 247, 224";
    };

    const drawFrame = () => {
      if (!reducedMotion) {
        time += 0.014;
      }

      const target = CAMERA_PRESETS[realmRef.current] ?? CAMERA_PRESETS[0];
      // Mobile: gently center the tree behind scrolled content
      const targetAnchorX = width < 768 ? 0.5 : target.anchorX;
      const targetAnchorY = width < 768 ? 0.48 : target.anchorY;
      const baseScale = Math.min(width, height) / 760;
      const targetScale = target.scale * Math.max(0.68, Math.min(1.38, baseScale));

      camAnchorX += (targetAnchorX - camAnchorX) * 0.045;
      camAnchorY += (targetAnchorY - camAnchorY) * 0.045;
      camScale += (targetScale - camScale) * 0.045;
      goldInt += (target.goldIntensity - goldInt) * 0.04;
      cyanInt += (target.cyanIntensity - cyanInt) * 0.04;
      violetInt += (target.violetIntensity - violetInt) * 0.04;

      mouseX += (targetMouseX - mouseX) * 0.06;
      mouseY += (targetMouseY - mouseY) * 0.06;

      // --- 1. Deep Cosmic Space Base ---
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#04060B";
      ctx.fillRect(0, 0, width, height);

      const treeOriginX = width * camAnchorX - mouseX * 26;
      const treeOriginY = height * camAnchorY - mouseY * 18;

      // --- 2. Volumetric Soft Nebula Clouds (Additive) ---
      ctx.globalCompositeOperation = "lighter";

      const coreGlow = ctx.createRadialGradient(
        treeOriginX,
        treeOriginY,
        10,
        treeOriginX,
        treeOriginY,
        Math.max(width, height) * 0.48
      );
      coreGlow.addColorStop(0, `rgba(245, 196, 81, ${0.14 * goldInt})`);
      coreGlow.addColorStop(0.32, `rgba(245, 158, 11, ${0.065 * goldInt})`);
      coreGlow.addColorStop(0.65, `rgba(56, 189, 248, ${0.025 * cyanInt})`);
      coreGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      const crownGlow = ctx.createRadialGradient(
        treeOriginX - mouseX * 14,
        treeOriginY - 190 * camScale,
        15,
        treeOriginX,
        treeOriginY - 190 * camScale,
        Math.max(width, height) * 0.42
      );
      crownGlow.addColorStop(0, `rgba(56, 189, 248, ${0.11 * cyanInt})`);
      crownGlow.addColorStop(0.55, `rgba(245, 196, 81, ${0.04 * goldInt})`);
      crownGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = crownGlow;
      ctx.fillRect(0, 0, width, height);

      const rootGlow = ctx.createRadialGradient(
        treeOriginX + mouseX * 10,
        treeOriginY + 210 * camScale,
        12,
        treeOriginX,
        treeOriginY + 210 * camScale,
        Math.max(width, height) * 0.36
      );
      rootGlow.addColorStop(0, `rgba(168, 85, 247, ${0.1 * violetInt})`);
      rootGlow.addColorStop(0.5, `rgba(245, 196, 81, ${0.03 * goldInt})`);
      rootGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = rootGlow;
      ctx.fillRect(0, 0, width, height);

      // --- 3. Deep 3D Parallax Starfield ---
      for (const s of stars) {
        const twinkle = reducedMotion
          ? 0.85
          : 0.62 + 0.38 * Math.sin(time * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const px = ((s.x - mouseX * 18 * s.depth) % width + width) % width;
        const py = ((s.y - mouseY * 14 * s.depth) % height + height) % height;
        ctx.fillStyle = `rgba(${rgbFor(s.tint)}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- 4. Organic Glowing Multi-Strand Yggdrasil Tree ---
      ctx.save();
      ctx.translate(treeOriginX, treeOriginY);
      ctx.scale(camScale, camScale);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      for (const b of branches) {
        const sway = reducedMotion ? 0 : Math.sin(time * 0.65 + b.phase) * (b.level * 2.2 + 2.5);
        const rgb = rgbFor(b.tone);
        const intensity =
          b.tone === "gold" ? goldInt : b.tone === "cyan" ? cyanInt : violetInt;

        // Layer 1: Wide soft bloom aura
        ctx.strokeStyle = `rgba(${rgb}, ${Math.min(0.22, (0.095 - b.level * 0.015) * intensity)})`;
        ctx.lineWidth = b.thickness * 4.2;
        ctx.beginPath();
        ctx.moveTo(b.x0, b.y0);
        ctx.bezierCurveTo(
          b.cx1 + sway * 0.45,
          b.cy1,
          b.cx2 - sway * 0.55,
          b.cy2,
          b.x1 + sway * 0.75,
          b.y1
        );
        ctx.stroke();

        // Layer 2: Intertwined luminous braided filaments
        for (let s = 0; s < b.strands; s++) {
          const offsetScale = b.strands === 1 ? 0 : (s - (b.strands - 1) / 2) * (b.thickness * 0.88);
          const wave = reducedMotion
            ? offsetScale
            : offsetScale + Math.sin(time * 0.9 + b.phase + s * 1.4) * (b.level === 0 ? 5.5 : 1.8);

          ctx.strokeStyle = `rgba(${rgb}, ${Math.min(0.62, (0.34 - b.level * 0.04) * intensity)})`;
          ctx.lineWidth = Math.max(0.55, b.thickness * (b.strands > 1 ? 0.34 : 0.75));
          ctx.beginPath();
          ctx.moveTo(b.x0 + offsetScale * 0.45, b.y0);
          ctx.bezierCurveTo(
            b.cx1 + wave + sway * 0.45,
            b.cy1,
            b.cx2 - wave * 0.85 - sway * 0.55,
            b.cy2,
            b.x1 + offsetScale * 0.25 + sway * 0.75,
            b.y1
          );
          ctx.stroke();
        }

        // Layer 3: Crisp incandescent white-gold/cyan core spine (trunk & primary boughs)
        if (b.level <= 2) {
          ctx.strokeStyle = `rgba(255, 248, 225, ${(b.level === 0 ? 0.55 : b.level === 1 ? 0.32 : 0.18) * intensity})`;
          ctx.lineWidth = Math.max(0.5, b.thickness * 0.18);
          ctx.beginPath();
          ctx.moveTo(b.x0, b.y0);
          ctx.bezierCurveTo(
            b.cx1 + sway * 0.45,
            b.cy1,
            b.cx2 - sway * 0.55,
            b.cy2,
            b.x1 + sway * 0.75,
            b.y1
          );
          ctx.stroke();
        }
      }

      // --- 5. Luminous Blossom Nodes at Branch & Root Tips ---
      for (const node of blossoms) {
        const pulse = reducedMotion
          ? 0.9
          : 0.7 + 0.3 * Math.sin(time * 1.4 + node.phase);
        const a = node.alpha * pulse;
        const rgb = rgbFor(node.tone);
        const grad = ctx.createRadialGradient(
          node.x,
          node.y,
          0.2,
          node.x,
          node.y,
          node.radius * 5.2
        );
        grad.addColorStop(0, `rgba(255, 250, 232, ${Math.min(0.9, a * 1.15)})`);
        grad.addColorStop(0.28, `rgba(${rgb}, ${a * 0.65})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius * 5.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- 6. Ascending Stardust & Energy Pulses Flowing Along Branches ---
      for (const p of particles) {
        if (!reducedMotion) {
          p.t += p.speed;
          if (p.t > 1) p.t -= 1;
        }
        const b = branches[p.branchIdx];
        const sway = reducedMotion ? 0 : Math.sin(time * 0.65 + b.phase) * (b.level * 2.2 + 2.5);
        const px = evalCubic(
          b.x0,
          b.cx1 + sway * 0.45,
          b.cx2 - sway * 0.55,
          b.x1 + sway * 0.75,
          p.t
        );
        const py = evalCubic(b.y0, b.cy1, b.cy2, b.y1, p.t);
        const fade = Math.sin(p.t * Math.PI);
        const a = p.alpha * fade;
        const rgb = rgbFor(p.tone);

        ctx.fillStyle = `rgba(${rgb}, ${a * 0.3})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(255, 252, 240, ${Math.min(1, a * 1.25)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // --- 7. Subtle Luminous Heart Orb at Trunk Center ---
      const heartPulse = reducedMotion ? 1 : 0.88 + 0.12 * Math.sin(time * 1.1);
      const heartGrad = ctx.createRadialGradient(0, 42, 2, 0, 42, 68 * heartPulse);
      heartGrad.addColorStop(0, `rgba(255, 246, 206, ${0.32 * goldInt})`);
      heartGrad.addColorStop(0.35, `rgba(245, 196, 81, ${0.14 * goldInt})`);
      heartGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = heartGrad;
      ctx.beginPath();
      ctx.arc(0, 42, 68 * heartPulse, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // --- 8. Soft edge vignette for high text legibility on left side ---
      ctx.globalCompositeOperation = "source-over";
      if (width >= 768 && realmRef.current === 0) {
        const leftShade = ctx.createLinearGradient(0, 0, width * 0.56, 0);
        leftShade.addColorStop(0, "rgba(4, 6, 11, 0.72)");
        leftShade.addColorStop(0.65, "rgba(4, 6, 11, 0.28)");
        leftShade.addColorStop(1, "rgba(4, 6, 11, 0)");
        ctx.fillStyle = leftShade;
        ctx.fillRect(0, 0, width * 0.56, height);
      } else {
        // Gentle universal scrim so borderless translucent text stays razor-sharp
        ctx.fillStyle = "rgba(4, 6, 11, 0.26)";
        ctx.fillRect(0, 0, width, height);
      }
    };

    const tick = () => {
      if (isHidden) return;
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetMouseX = (e.clientX / Math.max(1, width) - 0.5) * 2;
      targetMouseY = (e.clientY / Math.max(1, height) - 0.5) * 2;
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

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibility);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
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
