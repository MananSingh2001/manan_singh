export interface PhaseDefinition {
  index: number;
  id: string;
  label: string;
  railLabel: string;
  hash: string;
  treeScale: number;
  canopyBloom: number;
}

export const PHASES: PhaseDefinition[] = [
  {
    index: 0,
    id: "seed",
    label: "00 // SEED",
    railLabel: "00 SEED",
    hash: "#seed",
    treeScale: 0.42,
    canopyBloom: 0.16,
  },
  {
    index: 1,
    id: "sprout",
    label: "01 // SPROUT · 2023",
    railLabel: "01 SPROUT",
    hash: "#sprout",
    treeScale: 0.62,
    canopyBloom: 0.36,
  },
  {
    index: 2,
    id: "roots",
    label: "02 // ROOTS · 2024",
    railLabel: "02 ROOTS",
    hash: "#roots",
    treeScale: 0.80,
    canopyBloom: 0.56,
  },
  {
    index: 3,
    id: "branches",
    label: "03 // BRANCHES · 2025",
    railLabel: "03 BRANCHES",
    hash: "#branches",
    treeScale: 0.92,
    canopyBloom: 0.78,
  },
  {
    index: 4,
    id: "canopy",
    label: "04 // CANOPY · 2026",
    railLabel: "04 CANOPY",
    hash: "#canopy",
    treeScale: 1.0,
    canopyBloom: 1.0,
  },
  {
    index: 5,
    id: "bloom",
    label: "05 // BLOOM · NOW",
    railLabel: "05 BLOOM",
    hash: "#bloom",
    treeScale: 1.0,
    canopyBloom: 1.0,
  },
];
