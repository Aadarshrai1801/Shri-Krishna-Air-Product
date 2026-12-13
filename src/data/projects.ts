import type { CategoryId } from "./categories";

// ─────────────────────────────────────────────────────────────
//  Work catalogue (recent works).
//  Photos live in /public/images/projects/.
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
    slug: "nitrogen-auto-gas-changeover",
    title: "Nitrogen auto gas changeover system with AGAS alarm",
    location: "Palwal · Delhi NCR",
    category: "gas-pipeline",
    date: "2026-11",
    description:
      "Stainless steel dual-cylinder nitrogen auto-changeover manifold with contact pressure gauges, vent valves and wall-mounted Auto Gas Alarm System (AGAS).",
    images: ["/images/projects/nitrogen-auto-changeover-alarm.jpg"],
  },
  {
    slug: "co2-auto-gas-changeover",
    title: "CO₂ auto gas changeover manifold system",
    location: "Palwal · Delhi NCR",
    category: "gas-pipeline",
    date: "2026-10",
    description:
      "Wall-mounted stainless steel CO₂ automatic changeover manifold with dual inlet shut-off valves, three pressure gauges and center safety relief valve.",
    images: [
      "/images/projects/co2-auto-changeover-front.jpg",
      "/images/projects/co2-auto-changeover-angle.jpg",
    ],
  },
  {
    slug: "robotic-welding-cell-setup",
    title: "Robotic welding cell with safety enclosure & gas supply",
    location: "Faridabad · Delhi NCR",
    category: "gas-pipeline",
    date: "2026-09",
    description:
      "Yaskawa robotic welding station on an elevated steel platform with polycarbonate safety enclosure, dual clamping fixtures and overhead fume extraction.",
    images: ["/images/projects/robotic-welding-cell.jpg"],
  },
  {
    slug: "industrial-ss-cleaning-tank",
    title: "Stainless steel industrial process & cleaning unit",
    location: "Palwal · Delhi NCR",
    category: "pneumatic",
    date: "2026-08",
    description:
      "Custom fabricated stainless steel industrial chamber with dual push-button control stations and heavy-duty lid assembly, tested and packed for dispatch.",
    images: ["/images/projects/stainless-cleaning-unit.jpg"],
  },
];
