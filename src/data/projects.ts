import type { CategoryId } from "./categories";

// ─────────────────────────────────────────────────────────────
//  Work catalogue (past jobs).
//  These entries are SAMPLES (sample: true shows a "Sample" badge on the
//  site). Replace them with real jobs: put photos in /public/images/projects
//  and list them in `images`, then remove `sample: true`.
// ─────────────────────────────────────────────────────────────

export type Project = {
  slug: string;
  title: string;
  client?: string;
  location: string;
  category: CategoryId;
  date: string; // e.g. "2025-08"
  description: string;
  images: string[];
  sample?: boolean;
};

export const projects: Project[] = [
  {
    slug: "fabrication-unit-gas-line",
    title: "Oxygen & LPG pipeline for a fabrication unit",
    location: "Palwal",
    category: "gas-pipeline",
    date: "2025-09",
    description: "Copper pipeline with a 5+5 manifold feeding 12 cutting stations, pressure-tested and commissioned.",
    images: [],
    sample: true,
  },
  {
    slug: "auto-workshop-compressor",
    title: "Compressor and air line for an auto workshop",
    location: "Hodal",
    category: "compressor",
    date: "2025-07",
    description: "7.5 HP reciprocating compressor, 300 L receiver and a PU air line with six quick-coupler drop points.",
    images: [],
    sample: true,
  },
  {
    slug: "factory-screw-compressor",
    title: "Screw compressor with dryer for a factory",
    location: "Faridabad",
    category: "compressor",
    date: "2025-05",
    description: "22 kW screw compressor with a refrigerated dryer and an aluminium ring main across the shop floor.",
    images: [],
    sample: true,
  },
  {
    slug: "packaging-line-pneumatics",
    title: "Pneumatic fittings for a packaging line",
    location: "Ballabgarh",
    category: "pneumatic",
    date: "2025-03",
    description: "Bulk supply of push-in fittings, FRL units and solenoid valves for a new packaging machine line.",
    images: [],
    sample: true,
  },
  {
    slug: "hospital-gas-manifold",
    title: "Gas manifold room for a clinic",
    location: "Hathin",
    category: "gas-pipeline",
    date: "2024-12",
    description: "Manifold room and copper pipeline to ward outlets, with regulators and leak testing.",
    images: [],
    sample: true,
  },
  {
    slug: "tyre-shop-tools",
    title: "Air tools for a tyre shop",
    location: "Palwal",
    category: "pneumatic",
    date: "2024-10",
    description: "Impact wrenches, an inflator gun and a hose reel set up with a budget compressor package.",
    images: [],
    sample: true,
  },
];
