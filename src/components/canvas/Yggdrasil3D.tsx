"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { Bloom, EffectComposer } from "@react-three/postprocessing";
import gsap from "gsap";
import * as THREE from "three";
import {
  BRANCHES_ITEMS,
  CANOPY_ITEMS,
  ROOTS_ITEMS,
} from "@/data/portfolio";

export interface Yggdrasil3DProps {
  activePhase?: number;
  activeRootIndex?: number;
  onSelectRoot?: (index: number) => void;
  activeBranchIndex?: number;
  onSelectBranch?: (index: number) => void;
  activeCanopyIndex?: number;
  onSelectCanopy?: (index: number) => void;
}

const TREE_PARTICLE_COUNT = 18000;
const BLOSSOM_PARTICLE_COUNT = 12000;
const FALLING_PETAL_COUNT = 520;

interface CameraShot {
  radius: number;
  height: number;
  lookAt: [number, number, number];
  baseAngle: number;
  treeX: number;
}

// Tree shifted right (x = +2.85 to +3.2) and camera pulled back to frame cleanly in right 35%
const CAMERA_SHOTS: CameraShot[] = [
  { radius: 8.6, height: -0.45, lookAt: [0.35, -0.65, 0], baseAngle: 0, treeX: 2.95 },
  { radius: 9.2, height: -0.25, lookAt: [0.38, -0.42, 0], baseAngle: 0.05, treeX: 3.05 },
  { radius: 9.8, height: -0.45, lookAt: [0.4, -0.45, 0], baseAngle: 0, treeX: 3.1 },
  { radius: 10.6, height: 0.18, lookAt: [0.42, 0.0, 0], baseAngle: 0, treeX: 3.15 },
  { radius: 11.4, height: 0.56, lookAt: [0.44, 0.24, 0], baseAngle: 0, treeX: 3.2 },
  { radius: 11.8, height: 0.42, lookAt: [0.42, 0.05, 0], baseAngle: -0.06, treeX: 3.15 },
];

const ROOT_ORBITS = [-0.24, 0.24];
const BRANCH_ORBITS = [-0.22, 0.04, 0.24];
const CANOPY_ORBITS = [-0.24, 0.0, 0.24];

// Wide-spread coordinates so NO <Html> labels ever stack or overlap
const ROOT_COORDS: Array<[number, number, number]> = [
  [-1.78, -1.78, 0.82],
  [1.78, -1.76, 0.82],
];
const ROOT_COLORS = ["#F59E0B", "#38BDF8"];

const BRANCH_COORDS: Array<[number, number, number]> = [
  [-2.02, 0.88, 0.72],
  [0.02, 1.72, 0.86],
  [2.02, 0.84, 0.72],
];
const BRANCH_COLORS = ["#10B981", "#F59E0B", "#F9A8D4"];

// Widely spread across left, elevated top-center, and right blossom clusters
const CANOPY_COORDS: Array<[number, number, number]> = [
  [-2.38, 1.56, 0.55], // LangGraph + MCP
  [0.0, 2.78, 0.72],   // sourcebound
  [2.38, 1.52, 0.55],  // figma-react-mcp
];
const CANOPY_COLORS = ["#F59E0B", "#FFF1F2", "#F472B6"];

// Blossom opacity/scale progression so Stage 0/1 buds stay sharp & delicate
const BLOSSOM_SCALE_PER_STAGE = [0.44, 0.62, 0.80, 0.96, 1.08];
const BLOSSOM_ALPHA_PER_STAGE = [0.58, 0.72, 0.84, 0.95, 1.0];

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function gaussian(rng: () => number): number {
  const u1 = Math.max(1e-6, rng());
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

interface StageBuffer {
  positions: Float32Array;
  colors: Float32Array;
}

function createWriter(rng: () => number, capacity: number, hdrMul = 0.86) {
  const positions = new Float32Array(capacity * 3);
  const colors = new Float32Array(capacity * 3);
  let cursor = 0;

  const push = (
    x: number,
    y: number,
    z: number,
    c: THREE.Color,
    hdr = 1.0
  ) => {
    if (cursor >= capacity) return;
    const i3 = cursor * 3;
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;
    const h = hdr * hdrMul;
    colors[i3] = c.r * h;
    colors[i3 + 1] = c.g * h;
    colors[i3 + 2] = c.b * h;
    cursor++;
  };

  const sampleCurve = (
    curve: THREE.CatmullRomCurve3,
    count: number,
    rStart: number,
    rEnd: number,
    cStart: THREE.Color,
    cEnd: THREE.Color,
    opts?: {
      strands?: number;
      twists?: number;
      hdr?: number;
      sparkColor?: THREE.Color;
      sparkChance?: number;
    }
  ) => {
    const strands = opts?.strands ?? 1;
    const twists = opts?.twists ?? 0;
    const hdr = opts?.hdr ?? 1.0;
    const sparkColor = opts?.sparkColor;
    const sparkChance = opts?.sparkChance ?? 0.08;

    const up = new THREE.Vector3(0, 1, 0);
    const alt = new THREE.Vector3(1, 0, 0);
    const pt = new THREE.Vector3();
    const tan = new THREE.Vector3();
    const norm = new THREE.Vector3();
    const binorm = new THREE.Vector3();
    const col = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const t = rng();
      curve.getPoint(t, pt);
      curve.getTangent(t, tan).normalize();
      const basis = Math.abs(tan.dot(up)) > 0.92 ? alt : up;
      norm.crossVectors(tan, basis).normalize();
      binorm.crossVectors(tan, norm).normalize();

      const baseR = THREE.MathUtils.lerp(rStart, rEnd, t);
      let angle: number;
      let radial: number;
      if (strands > 1 && rng() < 0.72) {
        const idx = Math.floor(rng() * strands);
        angle = (idx / strands) * Math.PI * 2 + t * twists * Math.PI * 2 + gaussian(rng) * 0.2;
        radial = baseR * (0.72 + rng() * 0.34);
      } else {
        angle = rng() * Math.PI * 2;
        radial = baseR * Math.pow(rng(), 0.56);
      }

      pt.addScaledVector(norm, Math.cos(angle) * radial + gaussian(rng) * baseR * 0.07);
      pt.addScaledVector(binorm, Math.sin(angle) * radial + gaussian(rng) * baseR * 0.07);

      col.copy(cStart).lerp(cEnd, t);
      const isSpark = sparkColor !== undefined && rng() < sparkChance;
      if (isSpark && sparkColor) col.lerp(sparkColor, 0.55);

      push(pt.x, pt.y, pt.z, col, hdr * (isSpark ? 1.24 : 0.8 + rng() * 0.3));
    }
  };

  const sampleLeaf = (
    base: THREE.Vector3,
    azimuth: number,
    elevation: number,
    length: number,
    width: number,
    count: number,
    cBase: THREE.Color,
    cTip: THREE.Color,
    hdr = 1.05
  ) => {
    const dir = new THREE.Vector3(
      Math.cos(azimuth) * Math.cos(elevation),
      Math.sin(elevation),
      Math.sin(azimuth) * Math.cos(elevation)
    ).normalize();
    const side = new THREE.Vector3(-Math.sin(azimuth), 0, Math.cos(azimuth)).normalize();
    const up = new THREE.Vector3().crossVectors(side, dir).normalize();
    const p = new THREE.Vector3();
    const col = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const u = Math.pow(rng(), 0.82);
      const profile = Math.sin(u * Math.PI) * Math.pow(1 - u * 0.22, 0.65);
      const edgePick = rng();
      let v: number;
      if (edgePick < 0.22) v = gaussian(rng) * 0.04;
      else if (edgePick < 0.58) v = (rng() > 0.5 ? 1 : -1) * (0.78 + rng() * 0.22);
      else v = (rng() * 2 - 1) * 0.85;

      const arch = Math.sin(u * Math.PI * 0.92) * length * 0.16 - u * u * length * 0.22;
      const cup = Math.abs(v) * profile * width * 0.2;

      p.copy(base)
        .addScaledVector(dir, u * length)
        .addScaledVector(side, v * profile * width)
        .addScaledVector(up, arch + cup)
        .add(new THREE.Vector3(gaussian(rng) * 0.015, gaussian(rng) * 0.015, gaussian(rng) * 0.015));

      col.copy(cBase).lerp(cTip, u);
      const isVein = edgePick < 0.58;
      push(p.x, p.y, p.z, col, hdr * (isVein ? 1.12 : 0.85));
    }
  };

  /** Pack a soft, billowing spherical sakura blossom cluster around a branch center */
  const sampleBlossomCluster = (
    center: THREE.Vector3,
    radiusX: number,
    radiusY: number,
    radiusZ: number,
    count: number,
    cPink: THREE.Color,
    cRose: THREE.Color,
    cBlush: THREE.Color,
    hdr = 1.0
  ) => {
    const col = new THREE.Color();
    for (let i = 0; i < count; i++) {
      // Soft spherical cloud with richer core & airy feathered rim
      const theta = rng() * Math.PI * 2;
      const phi = Math.acos(2 * rng() - 1);
      const r = Math.pow(rng(), 0.52);
      const lump = 0.88 + 0.22 * Math.sin(theta * 3 + phi * 2);
      const px = center.x + Math.sin(phi) * Math.cos(theta) * r * radiusX * lump;
      const py = center.y + Math.cos(phi) * r * radiusY * lump;
      const pz = center.z + Math.sin(phi) * Math.sin(theta) * r * radiusZ * lump;

      const mix = rng();
      if (mix < 0.44) col.copy(cPink);
      else if (mix < 0.78) col.copy(cRose).lerp(cPink, rng() * 0.45);
      else col.copy(cBlush).lerp(cPink, rng() * 0.25);

      // Subtle brighter blush core near upper sunlit surface of each cloud
      const sunLift = THREE.MathUtils.clamp((py - (center.y - radiusY)) / (radiusY * 2), 0, 1);
      push(px, py, pz, col, hdr * (0.76 + sunLift * 0.34));
    }
  };

  const finalize = (fillFn: () => void): StageBuffer => {
    while (cursor < capacity) fillFn();
    return { positions, colors };
  };

  return { push, sampleCurve, sampleLeaf, sampleBlossomCluster, finalize, remaining: () => capacity - cursor };
}

interface BlossomAnchor {
  pos: THREE.Vector3;
  rx: number;
  ry: number;
  rz: number;
}

/** Generate BOTH the 18,000-pt golden tree skeleton AND the 12,000-pt lush sakura blossom layer */
function buildSakuraYggdrasil() {
  const rng = createRng(202607);

  // Golden trunk & roots palette
  const colRootDeep = new THREE.Color("#B45309");
  const colGold = new THREE.Color("#F59E0B");
  const colGoldBright = new THREE.Color("#FDE68A");
  const colEmerald = new THREE.Color("#10B981");

  // Dreamy Sakura palette
  const colSakuraPink = new THREE.Color("#F9A8D4");
  const colSakuraRose = new THREE.Color("#F472B6");
  const colBlushWhite = new THREE.Color("#FFF1F2");
  const colRoseGold = new THREE.Color("#FBCFE8");
  const tmp = new THREE.Color();

  // Record blossom anchors per stage so the 12,000-pt foliage layer hugs EVERY branch curve!
  const anchors2: BlossomAnchor[] = [];
  const anchors3: BlossomAnchor[] = [];
  const anchors4: BlossomAnchor[] = [];

  // =========================================================================
  // STAGE 0 — 00 // SEED: Golden teardrop seed bulb + stem + single leaf
  // =========================================================================
  const tree0 = (() => {
    const w = createWriter(rng, TREE_PARTICLE_COUNT, 0.85);
    for (let i = 0; i < 10800; i++) {
      const u = rng();
      const rMax = 0.62 * Math.sin(Math.pow(u, 0.7) * Math.PI * 0.96) * (1 - u * 0.16);
      const isShell = rng() < 0.62;
      const radial = isShell ? rMax * (0.82 + rng() * 0.2) : rMax * Math.pow(rng(), 0.55);
      const theta = rng() * Math.PI * 2;
      const groove = 1 + Math.sin(theta * 5 + u * 6) * 0.05;
      tmp.copy(u < 0.35 ? colRootDeep : colGold).lerp(colGoldBright, Math.pow(u, 0.85));
      if (!isShell && rng() > 0.78) tmp.lerp(colBlushWhite, 0.45);
      w.push(
        Math.cos(theta) * radial * groove,
        -1.68 + u * 1.18,
        Math.sin(theta) * radial * groove,
        tmp,
        isShell ? 1.0 + rng() * 0.3 : 0.84 + rng() * 0.24
      );
    }
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -0.56, 0.0),
      new THREE.Vector3(-0.08, -0.18, 0.04),
      new THREE.Vector3(0.04, 0.22, -0.02),
      new THREE.Vector3(0.22, 0.54, 0.02),
    ]);
    w.sampleCurve(stemCurve, 1800, 0.075, 0.028, colGoldBright, colEmerald, {
      strands: 2,
      twists: 0.6,
      hdr: 1.06,
    });
    w.sampleLeaf(new THREE.Vector3(0.18, 0.48, 0.02), 0.18, 0.28, 1.18, 0.42, 2700, colGoldBright, colSakuraPink, 1.1);
    return w.finalize(() => {
      const r = 0.75 + Math.pow(rng(), 0.75) * 1.65;
      const th = rng() * Math.PI * 2;
      const ph = Math.acos(2 * rng() - 1);
      w.push(
        r * Math.sin(ph) * Math.cos(th),
        -1.05 + r * Math.cos(ph) * 0.88,
        r * Math.sin(ph) * Math.sin(th),
        rng() > 0.65 ? colGoldBright : colGold,
        0.52 + rng() * 0.42
      );
    });
  })();

  // =========================================================================
  // STAGE 1 — 01 // SPROUT: Slender young plant + 5 shoots + early roots
  // =========================================================================
  const sproutBuds: THREE.Vector3[] = [];
  const tree1 = (() => {
    const w = createWriter(rng, TREE_PARTICLE_COUNT, 0.85);
    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -1.65, 0.0),
      new THREE.Vector3(-0.12, -0.95, 0.06),
      new THREE.Vector3(0.08, -0.18, -0.05),
      new THREE.Vector3(-0.04, 0.55, 0.04),
      new THREE.Vector3(0.02, 1.05, 0.0),
    ]);
    w.sampleCurve(stemCurve, 4400, 0.11, 0.032, colGold, colGoldBright, {
      strands: 2,
      twists: 0.9,
      hdr: 1.05,
    });
    const leaves = [
      { pt: new THREE.Vector3(0.02, 1.02, 0.0), az: 0.15, el: 0.55, len: 0.92, wid: 0.28 },
      { pt: new THREE.Vector3(0.0, 0.96, 0.02), az: Math.PI - 0.25, el: 0.48, len: 0.96, wid: 0.3 },
      { pt: new THREE.Vector3(-0.03, 0.62, 0.03), az: 0.85, el: 0.32, len: 0.82, wid: 0.25 },
      { pt: new THREE.Vector3(0.02, 0.52, -0.02), az: -1.15, el: 0.34, len: 0.78, wid: 0.24 },
      { pt: new THREE.Vector3(0.04, 0.34, -0.01), az: 2.35, el: 0.28, len: 0.72, wid: 0.22 },
    ];
    for (const lf of leaves) {
      w.sampleLeaf(lf.pt, lf.az, lf.el, lf.len, lf.wid, 1700, colGoldBright, colSakuraPink, 1.06);
      const tip = lf.pt.clone().add(
        new THREE.Vector3(
          Math.cos(lf.az) * Math.cos(lf.el) * lf.len * 0.92,
          Math.sin(lf.el) * lf.len * 0.92 + 0.05,
          Math.sin(lf.az) * Math.cos(lf.el) * lf.len * 0.92
        )
      );
      sproutBuds.push(tip);
    }
    for (let i = 0; i < 6; i++) {
      const az = (i / 6) * Math.PI * 2 + (rng() - 0.5) * 0.35;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const reach = 0.72 + rng() * 0.45;
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.04, -1.56, dz * 0.04),
        new THREE.Vector3(dx * reach * 0.5, -1.86 - rng() * 0.14, dz * reach * 0.5),
        new THREE.Vector3(dx * reach, -2.14 - rng() * 0.26, dz * reach),
      ]);
      w.sampleCurve(rCurve, 620, 0.045, 0.01, colGold, colRootDeep, { hdr: 0.94 });
    }
    return w.finalize(() => {
      const r = 0.45 + Math.pow(rng(), 0.72) * 1.85;
      const th = rng() * Math.PI * 2;
      const py = -1.6 + rng() * 3.0;
      w.push(Math.cos(th) * r, py, Math.sin(th) * r, py > 0.35 ? colRoseGold : colGoldBright, 0.46 + rng() * 0.36);
    });
  })();

  // =========================================================================
  // STAGE 2 — 02 // ROOTS: Thick golden trunk + deep roots + early buds
  // =========================================================================
  const tree2 = (() => {
    const w = createWriter(rng, TREE_PARTICLE_COUNT, 0.85);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -1.72, 0.0),
      new THREE.Vector3(-0.14, -1.08, 0.1),
      new THREE.Vector3(0.11, -0.35, -0.07),
      new THREE.Vector3(-0.06, 0.25, 0.05),
      new THREE.Vector3(0.0, 0.72, 0.0),
    ]);
    w.sampleCurve(trunkCurve, 4400, 0.34, 0.16, colGold, colGoldBright, {
      strands: 5,
      twists: 1.5,
      hdr: 1.05,
      sparkColor: colBlushWhite,
    });
    w.sampleCurve(trunkCurve, 800, 0.14, 0.07, colGoldBright, colBlushWhite, {
      strands: 2,
      twists: 2.4,
      hdr: 1.2,
    });

    for (let i = 0; i < 8; i++) {
      const az = (i / 8) * Math.PI * 2 + (rng() - 0.5) * 0.26;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const px = -dz;
      const pz = dx;
      const bend = (rng() - 0.5) * 0.65;
      const reach = 1.5 + rng() * 0.85;
      const drop = 0.88 + rng() * 0.52;
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.12, -1.5, dz * 0.12),
        new THREE.Vector3(dx * reach * 0.4 + px * bend * 0.4, -1.92 - drop * 0.34, dz * reach * 0.4 + pz * bend * 0.4),
        new THREE.Vector3(dx * reach * 0.75 - px * bend * 0.3, -2.2 - drop * 0.68, dz * reach * 0.75 - pz * bend * 0.3),
        new THREE.Vector3(dx * reach + px * bend * 0.2, -2.1 - drop * 0.9, dz * reach + pz * bend * 0.2),
      ]);
      w.sampleCurve(rCurve, 710, 0.135, 0.024, colGoldBright, colRootDeep, {
        strands: 2,
        twists: 1.1,
        hdr: 1.04,
      });
      for (let s = 0; s < 2; s++) {
        const start = rCurve.getPoint(0.36 + s * 0.32);
        const sAz = az + (s === 0 ? 1 : -1) * (0.4 + rng() * 0.38);
        const sLen = 0.55 + rng() * 0.42;
        w.sampleCurve(
          new THREE.CatmullRomCurve3([
            start.clone(),
            new THREE.Vector3(start.x + Math.cos(sAz) * sLen * 0.5, start.y - 0.18, start.z + Math.sin(sAz) * sLen * 0.5),
            new THREE.Vector3(start.x + Math.cos(sAz) * sLen, start.y - 0.34 - rng() * 0.22, start.z + Math.sin(sAz) * sLen),
          ]),
          120,
          0.055,
          0.015,
          colGold,
          colRootDeep,
          { hdr: 0.92 }
        );
      }
    }

    for (let i = 0; i < 6; i++) {
      const az = (i / 6) * Math.PI * 2 + 0.2;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const reach = 1.08 + rng() * 0.4;
      const rise = 1.05 + rng() * 0.45;
      const bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.06, 0.54, dz * 0.06),
        new THREE.Vector3(dx * reach * 0.45, 0.54 + rise * 0.52, dz * reach * 0.45),
        new THREE.Vector3(dx * reach, 0.54 + rise, dz * reach),
      ]);
      w.sampleCurve(bCurve, 780, 0.105, 0.026, colGoldBright, colRoseGold, {
        strands: 2,
        twists: 0.9,
        hdr: 1.0,
      });
      anchors2.push({ pos: bCurve.getPoint(1), rx: 0.42, ry: 0.28, rz: 0.42 });
      anchors2.push({ pos: bCurve.getPoint(0.72), rx: 0.28, ry: 0.2, rz: 0.28 });
    }

    return w.finalize(() => {
      const r = 0.6 + rng() * 1.85;
      const th = rng() * Math.PI * 2;
      w.push(Math.cos(th) * r, -2.4 + rng() * 3.8, Math.sin(th) * r, colGoldBright, 0.42 + rng() * 0.28);
    });
  })();

  // =========================================================================
  // STAGE 3 — 03 // BRANCHES: Maturing golden tree + wide mid-branches
  // =========================================================================
  const tree3 = (() => {
    const w = createWriter(rng, TREE_PARTICLE_COUNT, 0.85);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -1.72, 0.0),
      new THREE.Vector3(-0.14, -1.12, 0.12),
      new THREE.Vector3(0.11, -0.45, -0.08),
      new THREE.Vector3(-0.07, 0.16, 0.06),
      new THREE.Vector3(0.0, 0.68, 0.0),
    ]);
    w.sampleCurve(trunkCurve, 4100, 0.42, 0.22, colGold, colGoldBright, {
      strands: 6,
      twists: 1.8,
      hdr: 1.04,
      sparkColor: colBlushWhite,
    });

    for (let i = 0; i < 8; i++) {
      const az = (i / 8) * Math.PI * 2 + (rng() - 0.5) * 0.26;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const px = -dz;
      const pz = dx;
      const bend = (rng() - 0.5) * 0.68;
      const reach = 1.48 + rng() * 0.8;
      const drop = 0.84 + rng() * 0.5;
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.14, -1.5, dz * 0.14),
        new THREE.Vector3(dx * reach * 0.38 + px * bend * 0.4, -1.88 - drop * 0.32, dz * reach * 0.38 + pz * bend * 0.4),
        new THREE.Vector3(dx * reach * 0.72 - px * bend * 0.3, -2.16 - drop * 0.66, dz * reach * 0.72 - pz * bend * 0.3),
        new THREE.Vector3(dx * reach + px * bend * 0.2, -2.06 - drop * 0.86, dz * reach + pz * bend * 0.2),
      ]);
      w.sampleCurve(rCurve, 480, 0.14, 0.025, colGoldBright, colRootDeep, {
        strands: 2,
        twists: 1.1,
        hdr: 0.96,
      });
    }

    for (let i = 0; i < 8; i++) {
      const az = (i / 8) * Math.PI * 2 + (rng() - 0.5) * 0.24;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const reach = 1.58 + rng() * 0.55;
      const rise = 1.05 + rng() * 0.52;
      const bCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.08, 0.36 + rng() * 0.18, dz * 0.08),
        new THREE.Vector3(dx * reach * 0.38, 0.5 + rise * 0.42, dz * reach * 0.38),
        new THREE.Vector3(dx * reach * 0.72, 0.5 + rise * 0.78, dz * reach * 0.72),
        new THREE.Vector3(dx * reach, 0.48 + rise, dz * reach),
      ]);
      w.sampleCurve(bCurve, 620, 0.14, 0.036, colGoldBright, colRoseGold, {
        strands: 3,
        twists: 1.35,
        hdr: 1.04,
      });
      anchors3.push({ pos: bCurve.getPoint(0.68), rx: 0.45, ry: 0.3, rz: 0.45 });
      anchors3.push({ pos: bCurve.getPoint(1), rx: 0.62, ry: 0.38, rz: 0.62 });

      for (let s = 0; s < 3; s++) {
        const sStart = bCurve.getPoint(0.36 + s * 0.26);
        const sAz = az + (s - 1) * 0.52;
        const sLen = 0.64 + rng() * 0.44;
        const sRise = 0.38 + rng() * 0.38;
        const sEnd = new THREE.Vector3(
          sStart.x + Math.cos(sAz) * sLen,
          sStart.y + sRise,
          sStart.z + Math.sin(sAz) * sLen
        );
        const sCurve = new THREE.CatmullRomCurve3([
          sStart.clone(),
          sStart.clone().lerp(sEnd, 0.5).add(new THREE.Vector3(0, 0.14, 0)),
          sEnd.clone(),
        ]);
        w.sampleCurve(sCurve, 210, 0.055, 0.015, colGoldBright, colSakuraPink, { hdr: 1.0 });
        anchors3.push({ pos: sEnd, rx: 0.48, ry: 0.32, rz: 0.48 });
      }
    }

    return w.finalize(() => {
      const th = rng() * Math.PI * 2;
      const r = 0.9 + rng() * 1.8;
      w.push(Math.cos(th) * r, -1.8 + rng() * 3.8, Math.sin(th) * r, colRoseGold, 0.42);
    });
  })();

  // =========================================================================
  // STAGE 4 — 04 // CANOPY & 05 // BLOOM: Full Majestic Golden Sakura Trunk
  // =========================================================================
  const tree4 = (() => {
    const w = createWriter(rng, TREE_PARTICLE_COUNT, 0.85);
    const trunkCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.0, -1.72, 0.0),
      new THREE.Vector3(-0.14, -1.12, 0.12),
      new THREE.Vector3(0.11, -0.45, -0.08),
      new THREE.Vector3(-0.07, 0.16, 0.06),
      new THREE.Vector3(0.0, 0.68, 0.0),
    ]);
    w.sampleCurve(trunkCurve, 4400, 0.44, 0.24, colGold, colGoldBright, {
      strands: 6,
      twists: 1.85,
      hdr: 1.06,
      sparkColor: colBlushWhite,
    });
    w.sampleCurve(trunkCurve, 950, 0.18, 0.1, colGoldBright, colBlushWhite, {
      strands: 3,
      twists: 3.1,
      hdr: 1.24,
    });

    for (let i = 0; i < 8; i++) {
      const az = (i / 8) * Math.PI * 2 + (rng() - 0.5) * 0.28;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const px = -dz;
      const pz = dx;
      const bend = (rng() - 0.5) * 0.72;
      const reach = 1.52 + rng() * 0.82;
      const drop = 0.86 + rng() * 0.52;
      const rCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(dx * 0.14, -1.5, dz * 0.14),
        new THREE.Vector3(dx * reach * 0.38 + px * bend * 0.4, -1.88 - drop * 0.32, dz * reach * 0.38 + pz * bend * 0.4),
        new THREE.Vector3(dx * reach * 0.72 - px * bend * 0.3, -2.16 - drop * 0.68, dz * reach * 0.72 - pz * bend * 0.3),
        new THREE.Vector3(dx * reach + px * bend * 0.2, -2.06 - drop * 0.88, dz * reach + pz * bend * 0.2),
      ]);
      w.sampleCurve(rCurve, 380, 0.14, 0.025, colGoldBright, colRootDeep, {
        strands: 2,
        twists: 1.2,
        hdr: 1.0,
      });
      for (let s = 0; s < 2; s++) {
        const start = rCurve.getPoint(0.36 + s * 0.3);
        const sAz = az + (s === 0 ? 1 : -1) * (0.4 + rng() * 0.4);
        const sLen = 0.55 + rng() * 0.46;
        w.sampleCurve(
          new THREE.CatmullRomCurve3([
            start.clone(),
            new THREE.Vector3(start.x + Math.cos(sAz) * sLen * 0.5, start.y - 0.18, start.z + Math.sin(sAz) * sLen * 0.5),
            new THREE.Vector3(start.x + Math.cos(sAz) * sLen, start.y - 0.32 - rng() * 0.24, start.z + Math.sin(sAz) * sLen),
          ]),
          95,
          0.055,
          0.015,
          colGold,
          colRootDeep,
          { hdr: 0.88 }
        );
      }
    }

    for (let i = 0; i < 9; i++) {
      const az = (i / 9) * Math.PI * 2 + (rng() - 0.5) * 0.26;
      const isInner = i % 3 === 0;
      const dx = Math.cos(az);
      const dz = Math.sin(az);
      const px = -dz;
      const pz = dx;
      const reach = isInner ? 1.18 + rng() * 0.52 : 1.92 + rng() * 0.62;
      const rise = isInner ? 1.72 + rng() * 0.42 : 1.12 + rng() * 0.52;
      const swirl = (rng() - 0.5) * 0.58;

      const b0 = new THREE.Vector3(dx * 0.08, 0.34 + (isInner ? 0.2 : rng() * 0.16), dz * 0.08);
      const bCurve = new THREE.CatmullRomCurve3([
        b0,
        new THREE.Vector3(dx * reach * 0.34 + px * swirl * 0.42, b0.y + rise * 0.38, dz * reach * 0.34 + pz * swirl * 0.42),
        new THREE.Vector3(dx * reach * 0.72 - px * swirl * 0.3, b0.y + rise * 0.78, dz * reach * 0.72 - pz * swirl * 0.3),
        new THREE.Vector3(dx * reach, b0.y + rise * (isInner ? 1.08 : 0.96), dz * reach),
      ]);
      w.sampleCurve(bCurve, 420, 0.145, 0.04, colGoldBright, colRoseGold, {
        strands: 3,
        twists: 1.4,
        hdr: 1.04,
      });

      anchors4.push({ pos: bCurve.getPoint(0.62), rx: 0.58, ry: 0.38, rz: 0.58 });
      anchors4.push({ pos: bCurve.getPoint(1), rx: 0.85, ry: 0.52, rz: 0.85 });

      for (let s = 0; s < 3; s++) {
        const sStart = bCurve.getPoint(0.34 + (s / 2) * 0.52);
        const sAz = az + (s - 1) * (0.48 + rng() * 0.22);
        const sLen = 0.68 + rng() * 0.5;
        const sRise = 0.42 + rng() * 0.44;
        const sEnd = new THREE.Vector3(
          sStart.x + Math.cos(sAz) * sLen,
          sStart.y + sRise,
          sStart.z + Math.sin(sAz) * sLen
        );
        const sCurve = new THREE.CatmullRomCurve3([
          sStart.clone(),
          sStart.clone().lerp(sEnd, 0.5).add(new THREE.Vector3(0, 0.12, 0)),
          sEnd.clone(),
        ]);
        w.sampleCurve(sCurve, 120, 0.055, 0.015, colGoldBright, colSakuraPink, { hdr: 0.96 });
        anchors4.push({ pos: sEnd, rx: 0.68, ry: 0.44, rz: 0.68 });

        for (let k = 0; k < 2; k++) {
          const kStart = sCurve.getPoint(0.58 + k * 0.32);
          const kAz = sAz + (k === 0 ? 0.5 : -0.5);
          const kLen = 0.32 + rng() * 0.3;
          const kTip = new THREE.Vector3(
            kStart.x + Math.cos(kAz) * kLen,
            kStart.y + 0.12 + rng() * 0.26,
            kStart.z + Math.sin(kAz) * kLen
          );
          w.sampleCurve(new THREE.CatmullRomCurve3([kStart.clone(), kTip.clone()]), 36, 0.025, 0.008, colRoseGold, colSakuraPink, { hdr: 1.0 });
          anchors4.push({ pos: kTip, rx: 0.52, ry: 0.34, rz: 0.52 });
        }
      }
    }

    // Add lush crown umbrella puffs right across the top dome so there's zero bald spot
    anchors4.push({ pos: new THREE.Vector3(0, 2.38, 0), rx: 1.15, ry: 0.58, rz: 1.15 });
    anchors4.push({ pos: new THREE.Vector3(-0.95, 2.15, 0.4), rx: 0.88, ry: 0.48, rz: 0.88 });
    anchors4.push({ pos: new THREE.Vector3(0.95, 2.12, 0.42), rx: 0.88, ry: 0.48, rz: 0.88 });
    anchors4.push({ pos: new THREE.Vector3(0.0, 2.05, -0.85), rx: 0.92, ry: 0.48, rz: 0.92 });

    return w.finalize(() => {
      const th = rng() * Math.PI * 2;
      const r = 0.8 + rng() * 1.9;
      w.push(Math.cos(th) * r, -1.6 + rng() * 3.8, Math.sin(th) * r, colGoldBright, 0.38 + rng() * 0.28);
    });
  })();

  // =========================================================================
  // DEDICATED 12,000-PARTICLE SAKURA BLOSSOM FOLIAGE LAYER (5 morph stages)
  // =========================================================================
  const blossomRng = createRng(777331);

  const blossom0 = (() => {
    const w = createWriter(blossomRng, BLOSSOM_PARTICLE_COUNT, 0.82);
    // Tiny glowing pink blossom bud unfurling right at the tip of the single leaf
    w.sampleBlossomCluster(
      new THREE.Vector3(0.32, 0.58, 0.04),
      0.24,
      0.22,
      0.24,
      5400,
      colSakuraPink,
      colSakuraRose,
      colBlushWhite,
      0.95
    );
    // Second delicate side petal swirl
    w.sampleBlossomCluster(
      new THREE.Vector3(0.95, 0.68, 0.14),
      0.18,
      0.12,
      0.16,
      2400,
      colBlushWhite,
      colSakuraPink,
      colBlushWhite,
      0.88
    );
    // Airy floating rose-blush halo mist around the seed
    return w.finalize(() => {
      const r = 0.8 + Math.pow(blossomRng(), 0.7) * 1.7;
      const th = blossomRng() * Math.PI * 2;
      const ph = Math.acos(2 * blossomRng() - 1);
      w.push(
        r * Math.sin(ph) * Math.cos(th),
        -0.4 + r * Math.cos(ph) * 0.9,
        r * Math.sin(ph) * Math.sin(th),
        blossomRng() > 0.5 ? colSakuraPink : colBlushWhite,
        0.34 + blossomRng() * 0.28
      );
    });
  })();

  const blossom1 = (() => {
    const w = createWriter(blossomRng, BLOSSOM_PARTICLE_COUNT, 0.82);
    // Delicate pink-and-white blossom buds dotting each of the 5 young shoots
    const perBud = Math.floor(8200 / Math.max(1, sproutBuds.length));
    for (const bud of sproutBuds) {
      w.sampleBlossomCluster(
        bud,
        0.26,
        0.22,
        0.26,
        perBud,
        colSakuraPink,
        colSakuraRose,
        colBlushWhite,
        0.96
      );
    }
    return w.finalize(() => {
      const r = 0.55 + Math.pow(blossomRng(), 0.7) * 1.85;
      const th = blossomRng() * Math.PI * 2;
      const py = 0.1 + blossomRng() * 1.7;
      w.push(Math.cos(th) * r, py, Math.sin(th) * r, colSakuraPink, 0.36 + blossomRng() * 0.28);
    });
  })();

  const blossom2 = (() => {
    const w = createWriter(blossomRng, BLOSSOM_PARTICLE_COUNT, 0.82);
    // Early sakura buds opening along the primary branch tips
    const perAnchor = Math.floor(10400 / Math.max(1, anchors2.length));
    for (const a of anchors2) {
      w.sampleBlossomCluster(
        a.pos,
        a.rx,
        a.ry,
        a.rz,
        perAnchor,
        colSakuraPink,
        colSakuraRose,
        colBlushWhite,
        0.95
      );
    }
    return w.finalize(() => {
      const th = blossomRng() * Math.PI * 2;
      const r = 0.7 + blossomRng() * 1.8;
      w.push(Math.cos(th) * r, 0.8 + blossomRng() * 1.4, Math.sin(th) * r, colBlushWhite, 0.4);
    });
  })();

  const blossom3 = (() => {
    const w = createWriter(blossomRng, BLOSSOM_PARTICLE_COUNT, 0.84);
    // Rich medium-density pink blossom clouds filling out the mid-branches
    const perAnchor = Math.floor(11400 / Math.max(1, anchors3.length));
    for (const a of anchors3) {
      w.sampleBlossomCluster(
        a.pos,
        a.rx,
        a.ry,
        a.rz,
        perAnchor,
        colSakuraPink,
        colSakuraRose,
        colBlushWhite,
        0.96
      );
    }
    return w.finalize(() => {
      const th = blossomRng() * Math.PI * 2;
      const r = 0.8 + blossomRng() * 2.1;
      w.push(Math.cos(th) * r, 0.7 + blossomRng() * 1.9, Math.sin(th) * r, colSakuraPink, 0.45);
    });
  })();

  const blossom4 = (() => {
    const w = createWriter(blossomRng, BLOSSOM_PARTICLE_COUNT, 0.88);
    // FULL, LUSH billowing Japanese Sakura canopy across every branch & crown puff!
    const perAnchor = Math.floor((BLOSSOM_PARTICLE_COUNT - 300) / Math.max(1, anchors4.length));
    for (const a of anchors4) {
      w.sampleBlossomCluster(
        a.pos,
        a.rx,
        a.ry,
        a.rz,
        perAnchor,
        colSakuraPink,
        colSakuraRose,
        colBlushWhite,
        0.98
      );
    }
    return w.finalize(() => {
      const r = Math.pow(blossomRng(), 0.65) * 2.55;
      const th = blossomRng() * Math.PI * 2;
      const py = 1.05 + blossomRng() * 1.7;
      w.push(
        Math.cos(th) * r,
        py,
        Math.sin(th) * r,
        blossomRng() > 0.4 ? colSakuraPink : colBlushWhite,
        0.65 + blossomRng() * 0.3
      );
    });
  })();

  const makeProps = (count: number, seed: number, baseMin: number, baseMax: number, sparkChance: number) => {
    const r = createRng(seed);
    const sizes = new Float32Array(count);
    const phases = new Float32Array(count);
    const delays = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const isSpark = r() < sparkChance;
      sizes[i] = isSpark ? baseMax * (1.25 + r() * 0.38) : baseMin + r() * (baseMax - baseMin);
      phases[i] = r() * Math.PI * 2;
      delays[i] = r();
    }
    return { sizes, phases, delays };
  };

  return {
    treeStages: [tree0, tree1, tree2, tree3, tree4],
    treeProps: makeProps(TREE_PARTICLE_COUNT, 12345, 11, 26, 0.08),
    blossomStages: [blossom0, blossom1, blossom2, blossom3, blossom4],
    blossomProps: makeProps(BLOSSOM_PARTICLE_COUNT, 54321, 18, 38, 0.14),
  };
}

function buildDeepStars(count: number) {
  const rng = createRng(99173);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);

  const white = new THREE.Color("#FFF1F2");
  const gold = new THREE.Color("#FDE68A");
  const pink = new THREE.Color("#F9A8D4");
  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (rng() - 0.5) * 28;
    positions[i3 + 1] = (rng() - 0.5) * 15;
    positions[i3 + 2] = -14 + rng() * 14;
    const p = rng();
    tmp.copy(p < 0.65 ? white : p < 0.85 ? gold : pink);
    const b = 0.24 + rng() * 0.5;
    colors[i3] = tmp.r * b;
    colors[i3 + 1] = tmp.g * b;
    colors[i3 + 2] = tmp.b * b;
    sizes[i] = 8 + rng() * 13;
    phases[i] = rng() * Math.PI * 2;
  }

  return { positions, colors, sizes, phases };
}

function buildFallingPetals(count: number) {
  const rng = createRng(314159);
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const phases = new Float32Array(count);
  const speeds = new Float32Array(count);

  const pink = new THREE.Color("#F9A8D4");
  const rose = new THREE.Color("#F472B6");
  const blush = new THREE.Color("#FFF1F2");
  const tmp = new THREE.Color();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    positions[i3] = (rng() - 0.5) * 12;
    positions[i3 + 1] = -3.8 + rng() * 7.8;
    positions[i3 + 2] = (rng() - 0.5) * 7.5;

    const p = rng();
    tmp.copy(p < 0.45 ? pink : p < 0.78 ? rose : blush);
    const b = 0.62 + rng() * 0.36;
    colors[i3] = tmp.r * b;
    colors[i3 + 1] = tmp.g * b;
    colors[i3 + 2] = tmp.b * b;

    sizes[i] = 36 + rng() * 44;
    phases[i] = rng() * Math.PI * 2;
    speeds[i] = 0.22 + rng() * 0.36;
  }

  return { positions, colors, sizes, phases, speeds };
}

// Shared GPU 1-to-1 particle morph vertex shader with subtle swirl arc
const MORPH_VERT = /* glsl */ `
  attribute vec3 aPosFrom;
  attribute vec3 aPosTo;
  attribute vec3 aColFrom;
  attribute vec3 aColTo;
  attribute float aSize;
  attribute float aPhase;
  attribute float aDelay;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uMorphProgress;
  uniform float uSizeScale;
  uniform float uAlphaScale;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    float localT = smoothstep(0.0, 1.0, clamp((uMorphProgress - aDelay * 0.22) / 0.78, 0.0, 1.0));
    vec3 pos = mix(aPosFrom, aPosTo, localT);

    float arc = sin(localT * 3.14159265);
    float swirl = arc * (0.52 + sin(aPhase) * 0.38);
    float cs = cos(swirl);
    float sn = sin(swirl);
    pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;
    pos.y += arc * sin(aPhase * 2.1) * 0.22;

    vColor = mix(aColFrom, aColTo, localT) * (1.0 + arc * 0.2);

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float pulse = 1.0 + 0.14 * sin(uTime * 1.4 + aPhase) + arc * 0.12;
    vAlpha = (0.76 + 0.24 * sin(uTime * 1.05 + aPhase * 1.37)) * uAlphaScale;

    gl_PointSize = aSize * uSizeScale * uPixelRatio * pulse * (1.0 / max(1.2, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// Soft drifting sakura petal vertex shader (loops seamlessly downward with breeze sway)
const FALLING_PETAL_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute float aSpeed;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vRot;

  void main() {
    vec3 p = position;
    // Seamless vertical fall loop across height 7.8 (from +3.9 down to -3.9)
    float span = 7.8;
    float fall = mod(p.y - uTime * aSpeed + 3.9, span) - 3.9;
    p.y = fall;

    // Gentle side-to-side breeze sway
    p.x += sin(uTime * 0.55 + aPhase) * 0.55 + cos(uTime * 0.28 + aPhase * 1.7) * 0.24;
    p.z += cos(uTime * 0.48 + aPhase * 1.3) * 0.32;

    // Soft fade near top spawn and bottom ground
    float edgeFade = smoothstep(-3.9, -2.8, fall) * smoothstep(3.9, 2.7, fall);
    vColor = aColor;
    vAlpha = edgeFade * 0.85;
    vRot = uTime * (0.6 + aSpeed * 1.4) + aPhase;

    vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = aSize * uPixelRatio * (1.0 / max(1.4, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

// Delicate rotated cherry-blossom petal shape (not a square or harsh circle!)
const FALLING_PETAL_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vRot;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float c = cos(vRot);
    float s = sin(vRot);
    uv = mat2(c, -s, s, c) * uv;
    // Slightly elongated soft oval petal
    vec2 p = vec2(uv.x * 1.45, uv.y * 0.92);
    float d = length(p);
    if (d > 0.46) discard;
    float soft = smoothstep(0.46, 0.08, d);
    float alpha = soft * vAlpha;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;

const STAR_VERT = /* glsl */ `
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vColor = aColor;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float pulse = 1.0 + 0.22 * sin(uTime * 1.2 + aPhase);
    vAlpha = 0.72 + 0.28 * sin(uTime * 0.95 + aPhase * 1.37);
    gl_PointSize = aSize * uPixelRatio * pulse * (1.0 / max(1.2, -mvPosition.z));
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const SOFT_DISC_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = pow(smoothstep(0.5, 0.0, d), 2.1);
    float alpha = glow * vAlpha;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;

// Dreamy sakura petal cloud fragment shader (fuller, softer centers)
const BLOSSOM_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float petal = pow(smoothstep(0.5, 0.0, d), 1.65);
    float alpha = petal * vAlpha * 0.72;
    gl_FragColor = vec4(vColor * alpha, alpha);
  }
`;

interface InteractiveOrbProps {
  position: [number, number, number];
  color: string;
  label: string;
  isSelected: boolean;
  isVisible: boolean;
  onSelect: () => void;
  reducedMotion: boolean;
}

function InteractiveOrb({
  position,
  color,
  label,
  isSelected,
  isVisible,
  onSelect,
  reducedMotion,
}: InteractiveOrbProps) {
  const orbGroupRef = useRef<THREE.Group | null>(null);
  const ringRef = useRef<THREE.Mesh | null>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (!hovered || !isVisible) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "auto";
    };
  }, [hovered, isVisible]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const grp = orbGroupRef.current;
    if (grp) {
      const targetScale = !isVisible ? 0.001 : isSelected ? 1.28 : hovered ? 1.15 : 1.0;
      const next = THREE.MathUtils.lerp(grp.scale.x, targetScale, Math.min(1, delta * 8));
      grp.scale.setScalar(next);
    }

    const ring = ringRef.current;
    if (ring && isVisible) {
      if (!reducedMotion) {
        const pulse = 1 + Math.sin(state.clock.elapsedTime * 2.2 + position[0]) * 0.14;
        ring.scale.setScalar(isSelected ? pulse * 1.15 : pulse);
      }
      ring.lookAt(state.camera.position);
    }
  });

  const threeColor = useMemo(() => new THREE.Color(color), [color]);

  return (
    <group ref={orbGroupRef} position={position} scale={0.001}>
      <mesh
        onClick={(e) => {
          if (!isVisible) return;
          e.stopPropagation();
          onSelect();
        }}
        onPointerOver={(e) => {
          if (!isVisible) return;
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <sphereGeometry args={[0.058, 24, 24]} />
        <meshBasicMaterial
          color={[
            threeColor.r * (isSelected ? 2.2 : hovered ? 1.85 : 1.35),
            threeColor.g * (isSelected ? 2.2 : hovered ? 1.85 : 1.35),
            threeColor.b * (isSelected ? 2.2 : hovered ? 1.85 : 1.35),
          ]}
          toneMapped={false}
          transparent
          opacity={isVisible ? 0.96 : 0}
        />
      </mesh>

      <mesh ref={ringRef}>
        <ringGeometry args={[0.095, 0.109, 36]} />
        <meshBasicMaterial
          color={color}
          side={THREE.DoubleSide}
          transparent
          opacity={isVisible ? (isSelected ? 0.72 : hovered ? 0.52 : 0.25) : 0}
          toneMapped={false}
          depthWrite={false}
        />
      </mesh>

      <Html
        position={[0, isSelected ? 0.28 : 0.23, 0]}
        center
        zIndexRange={isSelected ? [24, 10] : [18, 0]}
        style={{
          opacity: isVisible ? 1 : 0,
          transition: "opacity 280ms ease",
          pointerEvents: isVisible ? "auto" : "none",
        }}
      >
        <button
          type="button"
          onClick={onSelect}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className={`whitespace-nowrap rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.09em] backdrop-blur-md transition-all cursor-pointer ${
            isSelected
              ? "border-pink-300/80 bg-[#05070C]/90 text-pink-100 shadow-[0_0_16px_rgba(244,114,182,0.45)] scale-105"
              : hovered
              ? "border-white/50 bg-[#05070C]/80 text-white"
              : "border-white/18 bg-[#05070C]/65 text-slate-200/90"
          }`}
        >
          {label}
        </button>
      </Html>
    </group>
  );
}

interface TreeGroupProps {
  activePhase: number;
  activeRootIndex: number;
  onSelectRoot: (i: number) => void;
  activeBranchIndex: number;
  onSelectBranch: (i: number) => void;
  activeCanopyIndex: number;
  onSelectCanopy: (i: number) => void;
  reducedMotion: boolean;
}

function morphBufferSwap(
  geom: THREE.BufferGeometry<THREE.NormalOrGLBufferAttributes>,
  target: StageBuffer,
  currentProgress: number
) {
  const posFromAttr = geom.getAttribute("aPosFrom") as THREE.BufferAttribute;
  const posToAttr = geom.getAttribute("aPosTo") as THREE.BufferAttribute;
  const colFromAttr = geom.getAttribute("aColFrom") as THREE.BufferAttribute;
  const colToAttr = geom.getAttribute("aColTo") as THREE.BufferAttribute;

  const pf = posFromAttr.array as Float32Array;
  const pt = posToAttr.array as Float32Array;
  const cf = colFromAttr.array as Float32Array;
  const ct = colToAttr.array as Float32Array;

  for (let i = 0; i < pf.length; i++) {
    pf[i] = pf[i] + (pt[i] - pf[i]) * currentProgress;
    cf[i] = cf[i] + (ct[i] - cf[i]) * currentProgress;
  }
  pt.set(target.positions);
  ct.set(target.colors);

  posFromAttr.needsUpdate = true;
  posToAttr.needsUpdate = true;
  colFromAttr.needsUpdate = true;
  colToAttr.needsUpdate = true;
}

function SakuraYggdrasilGroup({
  activePhase,
  activeRootIndex,
  onSelectRoot,
  activeBranchIndex,
  onSelectBranch,
  activeCanopyIndex,
  onSelectCanopy,
  reducedMotion,
}: TreeGroupProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const treeGeomRef = useRef<THREE.BufferGeometry<THREE.NormalOrGLBufferAttributes> | null>(null);
  const treeMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const blossomGeomRef = useRef<THREE.BufferGeometry<THREE.NormalOrGLBufferAttributes> | null>(null);
  const blossomMatRef = useRef<THREE.ShaderMaterial | null>(null);

  const morphRef = useRef({
    progress: 1,
    toStage: 0,
    blossomScale: BLOSSOM_SCALE_PER_STAGE[0],
    blossomAlpha: BLOSSOM_ALPHA_PER_STAGE[0],
  });

  const { gl, pointer } = useThree();

  const assets = useMemo(() => {
    const built = buildSakuraYggdrasil();
    const pr = Math.min(gl.getPixelRatio(), 2);

    const makeGeom = (stage0: StageBuffer, props: { sizes: Float32Array; phases: Float32Array; delays: Float32Array }) => {
      const geom = new THREE.BufferGeometry();
      const posFrom = new Float32Array(stage0.positions);
      const posTo = new Float32Array(stage0.positions);
      const colFrom = new Float32Array(stage0.colors);
      const colTo = new Float32Array(stage0.colors);
      geom.setAttribute("position", new THREE.BufferAttribute(posFrom, 3));
      geom.setAttribute("aPosFrom", new THREE.BufferAttribute(posFrom, 3));
      geom.setAttribute("aPosTo", new THREE.BufferAttribute(posTo, 3));
      geom.setAttribute("aColFrom", new THREE.BufferAttribute(colFrom, 3));
      geom.setAttribute("aColTo", new THREE.BufferAttribute(colTo, 3));
      geom.setAttribute("aSize", new THREE.BufferAttribute(props.sizes, 1));
      geom.setAttribute("aPhase", new THREE.BufferAttribute(props.phases, 1));
      geom.setAttribute("aDelay", new THREE.BufferAttribute(props.delays, 1));
      return geom;
    };

    const treeGeom = makeGeom(built.treeStages[0], built.treeProps);
    const treeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pr },
        uMorphProgress: { value: 1 },
        uSizeScale: { value: 1.0 },
        uAlphaScale: { value: 1.0 },
      },
      vertexShader: MORPH_VERT,
      fragmentShader: SOFT_DISC_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const blossomGeom = makeGeom(built.blossomStages[0], built.blossomProps);
    const blossomMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: pr },
        uMorphProgress: { value: 1 },
        uSizeScale: { value: BLOSSOM_SCALE_PER_STAGE[0] },
        uAlphaScale: { value: BLOSSOM_ALPHA_PER_STAGE[0] },
      },
      vertexShader: MORPH_VERT,
      fragmentShader: BLOSSOM_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return {
      treeStages: built.treeStages,
      blossomStages: built.blossomStages,
      treeGeom,
      treeMat,
      blossomGeom,
      blossomMat,
    };
  }, [gl]);

  useEffect(() => {
    return () => {
      assets.treeGeom.dispose();
      assets.treeMat.dispose();
      assets.blossomGeom.dispose();
      assets.blossomMat.dispose();
    };
  }, [assets]);

  useEffect(() => {
    const nextStage = Math.min(4, Math.max(0, activePhase));
    const state = morphRef.current;
    const group = groupRef.current;
    const shot = CAMERA_SHOTS[Math.max(0, Math.min(CAMERA_SHOTS.length - 1, activePhase))];

    if (group) {
      gsap.killTweensOf(group.position);
      if (reducedMotion) group.position.x = shot.treeX;
      else gsap.to(group.position, { x: shot.treeX, duration: 1.15, ease: "power3.inOut" });
    }

    const tGeom = treeGeomRef.current;
    const bGeom = blossomGeomRef.current;
    if (!tGeom || !bGeom || nextStage === state.toStage) return;

    morphBufferSwap(tGeom, assets.treeStages[nextStage], state.progress);
    morphBufferSwap(bGeom, assets.blossomStages[nextStage], state.progress);

    gsap.killTweensOf(state);
    state.toStage = nextStage;

    const targetScale = BLOSSOM_SCALE_PER_STAGE[nextStage];
    const targetAlpha = BLOSSOM_ALPHA_PER_STAGE[nextStage];

    if (reducedMotion) {
      state.progress = 1;
      state.blossomScale = targetScale;
      state.blossomAlpha = targetAlpha;
      return;
    }

    state.progress = 0;
    gsap.to(state, {
      progress: 1,
      blossomScale: targetScale,
      blossomAlpha: targetAlpha,
      duration: 1.3,
      ease: "power2.inOut",
    });

    return () => {
      gsap.killTweensOf(state);
      if (group) gsap.killTweensOf(group.position);
    };
  }, [activePhase, assets, reducedMotion]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const tMat = treeMatRef.current;
    const bMat = blossomMatRef.current;

    if (tMat) {
      if (!reducedMotion) tMat.uniforms.uTime.value += delta;
      tMat.uniforms.uMorphProgress.value = morphRef.current.progress;
    }
    if (bMat) {
      if (!reducedMotion) bMat.uniforms.uTime.value += delta;
      bMat.uniforms.uMorphProgress.value = morphRef.current.progress;
      bMat.uniforms.uSizeScale.value = morphRef.current.blossomScale;
      bMat.uniforms.uAlphaScale.value = morphRef.current.blossomAlpha;
    }

    const group = groupRef.current;
    if (!group) return;
    if (!reducedMotion) {
      const isInteractive = activePhase >= 2 && activePhase <= 4;
      const speed = isInteractive ? 0.015 : activePhase === 0 ? 0.08 : 0.048;
      group.rotation.y += delta * speed;
    }

    group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, pointer.y * -0.05, 0.04);
    group.rotation.z = THREE.MathUtils.lerp(group.rotation.z, pointer.x * -0.028, 0.04);
  });

  return (
    <group ref={groupRef} position={[2.95, -0.1, 0]}>
      {/* 18,000-pt golden trunk, roots & branching skeleton */}
      <points
        geometry={assets.treeGeom}
        material={assets.treeMat}
        frustumCulled={false}
        onUpdate={(self) => {
          treeGeomRef.current = self.geometry;
          treeMatRef.current = self.material as THREE.ShaderMaterial;
        }}
      />

      {/* 12,000-pt lush Japanese Sakura blossom clouds */}
      <points
        geometry={assets.blossomGeom}
        material={assets.blossomMat}
        frustumCulled={false}
        onUpdate={(self) => {
          blossomGeomRef.current = self.geometry;
          blossomMatRef.current = self.material as THREE.ShaderMaterial;
        }}
      />

      {/* Phase 02: 2 Root Orbs */}
      {ROOTS_ITEMS.map((item, idx) => (
        <InteractiveOrb
          key={item.id}
          position={ROOT_COORDS[idx] ?? [0, -1.8, 0]}
          color={ROOT_COLORS[idx] ?? "#F59E0B"}
          label={item.nodeLabel}
          isSelected={activeRootIndex === idx}
          isVisible={activePhase === 2}
          onSelect={() => onSelectRoot(idx)}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Phase 03: 3 Branch/OSS Orbs */}
      {BRANCHES_ITEMS.map((item, idx) => (
        <InteractiveOrb
          key={item.id}
          position={BRANCH_COORDS[idx] ?? [0, 1.1, 0]}
          color={BRANCH_COLORS[idx] ?? "#F59E0B"}
          label={item.nodeLabel}
          isSelected={activeBranchIndex === idx}
          isVisible={activePhase === 3}
          onSelect={() => onSelectBranch(idx)}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Phase 04: 3 Widely-Spread Canopy/AI Orbs (no overlapping labels!) */}
      {CANOPY_ITEMS.map((item, idx) => (
        <InteractiveOrb
          key={item.id}
          position={CANOPY_COORDS[idx] ?? [0, 2.0, 0]}
          color={CANOPY_COLORS[idx] ?? "#F9A8D4"}
          label={item.nodeLabel}
          isSelected={activeCanopyIndex === idx}
          isVisible={activePhase === 4}
          onSelect={() => onSelectCanopy(idx)}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

function DeepStarsLayer({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Points | null>(null);
  const { gl } = useThree();

  const { geometry, material } = useMemo(() => {
    const d = buildDeepStars(750);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(d.positions, 3));
    geom.setAttribute("aColor", new THREE.BufferAttribute(d.colors, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(d.sizes, 1));
    geom.setAttribute("aPhase", new THREE.BufferAttribute(d.phases, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      },
      vertexShader: STAR_VERT,
      fragmentShader: SOFT_DISC_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { geometry: geom, material: mat };
  }, [gl]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, rawDelta) => {
    if (reducedMotion) return;
    const mat = ref.current?.material as THREE.ShaderMaterial | undefined;
    if (mat) mat.uniforms.uTime.value += Math.min(rawDelta, 0.05);
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}

function FallingPetalsLayer({ reducedMotion }: { reducedMotion: boolean }) {
  const ref = useRef<THREE.Points | null>(null);
  const { gl, pointer } = useThree();

  const { geometry, material } = useMemo(() => {
    const d = buildFallingPetals(FALLING_PETAL_COUNT);
    const geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(d.positions, 3));
    geom.setAttribute("aColor", new THREE.BufferAttribute(d.colors, 3));
    geom.setAttribute("aSize", new THREE.BufferAttribute(d.sizes, 1));
    geom.setAttribute("aPhase", new THREE.BufferAttribute(d.phases, 1));
    geom.setAttribute("aSpeed", new THREE.BufferAttribute(d.speeds, 1));

    const mat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(gl.getPixelRatio(), 2) },
      },
      vertexShader: FALLING_PETAL_VERT,
      fragmentShader: FALLING_PETAL_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    return { geometry: geom, material: mat };
  }, [gl]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((_, rawDelta) => {
    const pts = ref.current;
    if (!pts) return;
    const mat = pts.material as THREE.ShaderMaterial | undefined;
    if (!reducedMotion && mat) {
      mat.uniforms.uTime.value += Math.min(rawDelta, 0.05);
    }
    pts.position.x = THREE.MathUtils.lerp(pts.position.x, 3.0 + pointer.x * -0.4, 0.03);
  });

  return <points ref={ref} geometry={geometry} material={material} frustumCulled={false} />;
}

function CameraRig({
  activePhase,
  activeRootIndex,
  activeBranchIndex,
  activeCanopyIndex,
  reducedMotion,
}: {
  activePhase: number;
  activeRootIndex: number;
  activeBranchIndex: number;
  activeCanopyIndex: number;
  reducedMotion: boolean;
}) {
  const { camera, pointer } = useThree();
  const rigRef = useRef({
    radius: CAMERA_SHOTS[0].radius,
    height: CAMERA_SHOTS[0].height,
    angle: CAMERA_SHOTS[0].baseAngle,
    lx: CAMERA_SHOTS[0].lookAt[0],
    ly: CAMERA_SHOTS[0].lookAt[1],
    lz: CAMERA_SHOTS[0].lookAt[2],
  });
  const parallaxRef = useRef({ x: 0, y: 0 });
  const didMountRef = useRef(false);

  useEffect(() => {
    const shot = CAMERA_SHOTS[Math.max(0, Math.min(CAMERA_SHOTS.length - 1, activePhase))];
    let orbitOffset = 0;
    if (activePhase === 2) orbitOffset = ROOT_ORBITS[activeRootIndex] ?? 0;
    else if (activePhase === 3) orbitOffset = BRANCH_ORBITS[activeBranchIndex] ?? 0;
    else if (activePhase === 4) orbitOffset = CANOPY_ORBITS[activeCanopyIndex] ?? 0;

    const targetAngle = shot.baseAngle + orbitOffset;
    const rig = rigRef.current;
    gsap.killTweensOf(rig);

    if (!didMountRef.current || reducedMotion) {
      didMountRef.current = true;
      rig.radius = shot.radius;
      rig.height = shot.height;
      rig.angle = targetAngle;
      rig.lx = shot.lookAt[0];
      rig.ly = shot.lookAt[1];
      rig.lz = shot.lookAt[2];
      return;
    }

    gsap.to(rig, {
      radius: shot.radius,
      height: shot.height,
      angle: targetAngle,
      lx: shot.lookAt[0],
      ly: shot.lookAt[1],
      lz: shot.lookAt[2],
      duration: 1.15,
      ease: "power3.inOut",
    });

    return () => {
      gsap.killTweensOf(rig);
    };
  }, [activePhase, activeRootIndex, activeBranchIndex, activeCanopyIndex, reducedMotion]);

  useFrame(() => {
    const rig = rigRef.current;
    parallaxRef.current.x = THREE.MathUtils.lerp(parallaxRef.current.x, reducedMotion ? 0 : pointer.x * 0.22, 0.05);
    parallaxRef.current.y = THREE.MathUtils.lerp(parallaxRef.current.y, reducedMotion ? 0 : pointer.y * 0.14, 0.05);

    camera.position.set(
      Math.sin(rig.angle) * rig.radius + parallaxRef.current.x,
      rig.height + parallaxRef.current.y,
      Math.cos(rig.angle) * rig.radius
    );
    camera.lookAt(rig.lx, rig.ly, rig.lz);
  });

  return null;
}

function YggdrasilScene({
  activePhase,
  activeRootIndex,
  onSelectRoot,
  activeBranchIndex,
  onSelectBranch,
  activeCanopyIndex,
  onSelectCanopy,
}: Required<Yggdrasil3DProps>) {
  const reducedMotion = useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  return (
    <>
      <color attach="background" args={["#05070C"]} />
      <CameraRig
        activePhase={activePhase}
        activeRootIndex={activeRootIndex}
        activeBranchIndex={activeBranchIndex}
        activeCanopyIndex={activeCanopyIndex}
        reducedMotion={reducedMotion}
      />
      <DeepStarsLayer reducedMotion={reducedMotion} />
      <FallingPetalsLayer reducedMotion={reducedMotion} />
      <SakuraYggdrasilGroup
        activePhase={activePhase}
        activeRootIndex={activeRootIndex}
        onSelectRoot={onSelectRoot}
        activeBranchIndex={activeBranchIndex}
        onSelectBranch={onSelectBranch}
        activeCanopyIndex={activeCanopyIndex}
        onSelectCanopy={onSelectCanopy}
        reducedMotion={reducedMotion}
      />
      {/* Dreamy, soft sakura bloom (0.8 intensity) */}
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur luminanceThreshold={0.28} intensity={0.8} />
      </EffectComposer>
    </>
  );
}

const NOOP = () => {};

function Yggdrasil3DInner({
  activePhase = 0,
  activeRootIndex = 0,
  onSelectRoot = NOOP,
  activeBranchIndex = 0,
  onSelectBranch = NOOP,
  activeCanopyIndex = 0,
  onSelectCanopy = NOOP,
}: Yggdrasil3DProps) {
  return (
    <div className="fixed inset-0 z-0 bg-[#05070C] select-none">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0.35, -0.45, 8.6], fov: 42, near: 0.1, far: 60 }}
        gl={{
          antialias: false,
          powerPreference: "high-performance",
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.0,
        }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <YggdrasilScene
          activePhase={activePhase}
          activeRootIndex={activeRootIndex}
          onSelectRoot={onSelectRoot}
          activeBranchIndex={activeBranchIndex}
          onSelectBranch={onSelectBranch}
          activeCanopyIndex={activeCanopyIndex}
          onSelectCanopy={onSelectCanopy}
        />
      </Canvas>
    </div>
  );
}

const Yggdrasil3D = dynamic<Yggdrasil3DProps>(
  () => Promise.resolve(Yggdrasil3DInner),
  { ssr: false }
);

export default Yggdrasil3D;
