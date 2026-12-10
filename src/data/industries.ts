import type { CategoryId } from "./categories";

// Industries served. Photos come from src/data/media.ts (same keys as `slug`).

export type Industry = {
  slug: "auto-workshops" | "fabrication-welding" | "manufacturing" | "healthcare" | "food-beverage" | "construction";
  name: string;
  summary: string;
  needs: string[];
  categories: CategoryId[];
};

export const industries: Industry[] = [
  {
    slug: "auto-workshops",
    name: "Auto Workshops & Tyre Shops",
    summary: "Dependable compressed air for impact wrenches, tyre inflation, spray painting and cleaning bays.",
    needs: ["Reciprocating compressors", "Air hose reels & couplers", "Impact wrenches", "Air dryers & filters"],
    categories: ["compressor", "pneumatic"],
  },
  {
    slug: "fabrication-welding",
    name: "Fabrication & Welding",
    summary: "Safe oxygen, acetylene, argon and CO₂ distribution for cutting and welding stations.",
    needs: ["Gas manifolds", "Copper gas pipelines", "Regulators & flashback arrestors", "Leak testing"],
    categories: ["gas-pipeline"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing Plants",
    summary: "Continuous-duty compressed air and pneumatic automation for production lines.",
    needs: ["Screw compressors", "Air receivers & dryers", "Ring mains & drop points", "Valves & cylinders"],
    categories: ["compressor", "pneumatic"],
  },
  {
    slug: "healthcare",
    name: "Hospitals & Clinics",
    summary: "Gas manifold rooms and pipelines that keep oxygen and other gases flowing to where they are needed.",
    needs: ["Manifold rooms", "Copper pipeline to outlets", "Alarms & leak detection", "Oil-free compressors"],
    categories: ["gas-pipeline", "compressor"],
  },
  {
    slug: "food-beverage",
    name: "Food & Beverage",
    summary: "Clean, dry, oil-free air and CO₂/N₂ lines for packaging, bottling and processing.",
    needs: ["Oil-free compressors", "Refrigerated dryers", "CO₂ & N₂ lines", "Food-grade fittings"],
    categories: ["compressor", "gas-pipeline"],
  },
  {
    slug: "construction",
    name: "Construction & Infrastructure",
    summary: "Rugged compressors and air tools for sites, plus temporary air and gas lines.",
    needs: ["Portable compressors", "Air tools", "PU & rubber hose", "On-site servicing"],
    categories: ["compressor", "pneumatic"],
  },
];
