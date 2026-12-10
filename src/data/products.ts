import type { CategoryId } from "./categories";

// ─────────────────────────────────────────────────────────────
//  Product catalogue. STARTER LIST — replace/extend with the real range.
//  Photos: put files in /public/images/products and set `image`,
//  e.g. image: "/images/products/screw-compressor.jpg".
//  Without an image a neutral placeholder is shown.
// ─────────────────────────────────────────────────────────────

export type Product = {
  slug: string;
  name: string;
  category: CategoryId;
  summary: string;
  specs: { label: string; value: string }[];
  image?: string;
  orderType: "single" | "bulk" | "both";
  priceTier: "budget" | "standard" | "premium";
  priceNote?: string;
  featured?: boolean;
};

export const products: Product[] = [
  // ── Industrial gas & pipelines ──────────────────────────────
  {
    slug: "copper-gas-pipeline-system",
    name: "Copper Gas Pipeline System",
    category: "gas-pipeline",
    summary:
      "Seamless copper pipeline networks for oxygen, nitrogen, argon, CO₂ and LPG — designed, brazed, pressure-tested and commissioned on site.",
    specs: [
      { label: "Pipe sizes", value: "6 mm – 54 mm OD" },
      { label: "Gases", value: "O₂, N₂, Ar, CO₂, LPG, compressed air" },
      { label: "Testing", value: "Pressure & leak tested before handover" },
    ],
    orderType: "both",
    priceTier: "standard",
    priceNote: "Quoted per metre after site survey",
    featured: true,
  },
  {
    slug: "gas-manifold-system",
    name: "Gas Cylinder Manifold",
    category: "gas-pipeline",
    summary:
      "Manual and semi-automatic changeover manifolds that connect multiple cylinders to a single pipeline for uninterrupted supply.",
    specs: [
      { label: "Configurations", value: "2+2 to 10+10 cylinders" },
      { label: "Changeover", value: "Manual / semi-automatic" },
      { label: "Use", value: "Workshops, labs, hospitals, fabrication" },
    ],
    orderType: "single",
    priceTier: "premium",
    featured: true,
  },
  {
    slug: "gas-pressure-regulator",
    name: "Gas Pressure Regulators",
    category: "gas-pipeline",
    summary: "Single- and double-stage regulators for cylinders and pipelines with brass bodies and clear gauges.",
    specs: [
      { label: "Types", value: "Single / double stage, line regulators" },
      { label: "Gases", value: "Oxygen, acetylene, LPG, argon, CO₂, N₂" },
    ],
    orderType: "both",
    priceTier: "budget",
  },
  {
    slug: "flashback-arrestor",
    name: "Flashback Arrestors",
    category: "gas-pipeline",
    summary: "Torch- and regulator-end flashback arrestors that stop reverse flow and flame travel in fuel-gas lines.",
    specs: [
      { label: "Mounting", value: "Torch end / regulator end" },
      { label: "Gases", value: "Oxygen, acetylene, LPG" },
    ],
    orderType: "both",
    priceTier: "budget",
  },
  {
    slug: "gas-leak-detector",
    name: "Gas Leak Detectors",
    category: "gas-pipeline",
    summary: "Fixed and portable detectors with audible alarms for LPG and other combustible gases.",
    specs: [
      { label: "Types", value: "Wall-mounted / handheld" },
      { label: "Alarm", value: "Buzzer + LED, optional solenoid cut-off" },
    ],
    orderType: "single",
    priceTier: "standard",
  },

  // ── Air compressors ─────────────────────────────────────────
  {
    slug: "reciprocating-air-compressor",
    name: "Reciprocating Air Compressor",
    category: "compressor",
    summary:
      "Reliable piston compressors for garages, workshops and small factories. A cost-effective choice for intermittent air demand.",
    specs: [
      { label: "Power", value: "1 HP – 15 HP" },
      { label: "Tank", value: "50 L – 500 L" },
      { label: "Pressure", value: "Up to 12 bar" },
    ],
    orderType: "single",
    priceTier: "budget",
    featured: true,
  },
  {
    slug: "screw-air-compressor",
    name: "Rotary Screw Air Compressor",
    category: "compressor",
    summary:
      "Energy-efficient screw compressors for continuous duty in manufacturing plants, with low noise and long service intervals.",
    specs: [
      { label: "Power", value: "7.5 kW – 75 kW" },
      { label: "Drive", value: "Fixed speed / VFD" },
      { label: "Duty", value: "Continuous, 24×7" },
    ],
    orderType: "single",
    priceTier: "premium",
    featured: true,
  },
  {
    slug: "oil-free-compressor",
    name: "Oil-Free Air Compressor",
    category: "compressor",
    summary: "Clean, oil-free compressed air for dental, medical, food and painting applications.",
    specs: [
      { label: "Power", value: "0.5 HP – 5 HP" },
      { label: "Air quality", value: "Oil-free" },
    ],
    orderType: "single",
    priceTier: "standard",
  },
  {
    slug: "refrigerated-air-dryer",
    name: "Refrigerated Air Dryer",
    category: "compressor",
    summary: "Removes moisture from compressed air to protect tools, pipelines and finished products.",
    specs: [
      { label: "Capacity", value: "10 – 1000 CFM" },
      { label: "Dew point", value: "+3 °C pressure dew point" },
    ],
    orderType: "single",
    priceTier: "standard",
  },
  {
    slug: "air-receiver-tank",
    name: "Air Receiver Tank",
    category: "compressor",
    summary: "Vertical and horizontal receivers that store compressed air and smooth out pressure fluctuations.",
    specs: [
      { label: "Capacity", value: "100 L – 5000 L" },
      { label: "Fittings", value: "Safety valve, gauge, drain valve" },
    ],
    orderType: "single",
    priceTier: "standard",
  },
  {
    slug: "compressor-spares",
    name: "Compressor Spares & Filters",
    category: "compressor",
    summary: "Air/oil filters, separators, valves, belts, lubricants and service kits for most compressor brands.",
    specs: [
      { label: "Range", value: "Filters, separators, valves, belts, oil" },
      { label: "Brands", value: "Most popular Indian & imported brands" },
    ],
    orderType: "both",
    priceTier: "budget",
  },

  // ── Pneumatic tools & fittings ──────────────────────────────
  {
    slug: "pneumatic-impact-wrench",
    name: "Pneumatic Impact Wrench",
    category: "pneumatic",
    summary: "High-torque air impact wrenches for tyre shops, automotive service and assembly lines.",
    specs: [
      { label: "Drive", value: '½" and ¾"' },
      { label: "Air inlet", value: '¼" NPT' },
    ],
    orderType: "both",
    priceTier: "standard",
    featured: true,
  },
  {
    slug: "pu-air-hose",
    name: "PU Air Hose & Tubing",
    category: "pneumatic",
    summary: "Flexible polyurethane tubing and recoil hoses in multiple sizes and colours, sold by the metre or by the roll.",
    specs: [
      { label: "Sizes", value: "4 mm – 16 mm OD" },
      { label: "Supply", value: "Per metre or 100 m rolls" },
    ],
    orderType: "both",
    priceTier: "budget",
  },
  {
    slug: "push-in-fittings",
    name: "Push-in Pneumatic Fittings",
    category: "pneumatic",
    summary: "Straight, elbow, tee and reducer push-in fittings in nickel-plated brass, available in bulk packs.",
    specs: [
      { label: "Tube sizes", value: "4 mm – 16 mm" },
      { label: "Threads", value: '⅛" – ½" BSP' },
      { label: "Packs", value: "Single pieces or bulk boxes" },
    ],
    orderType: "bulk",
    priceTier: "budget",
    featured: true,
  },
  {
    slug: "quick-couplers",
    name: "Quick Release Couplers",
    category: "pneumatic",
    summary: "One-touch couplers and plugs for fast, leak-free tool changes on air lines.",
    specs: [
      { label: "Profiles", value: "Standard / high-flow" },
      { label: "Material", value: "Steel / brass" },
    ],
    orderType: "both",
    priceTier: "budget",
  },
  {
    slug: "frl-unit",
    name: "FRL Unit (Filter-Regulator-Lubricator)",
    category: "pneumatic",
    summary: "Point-of-use air preparation to filter, regulate and lubricate air for tools and machines.",
    specs: [
      { label: "Port sizes", value: '¼" – 1"' },
      { label: "Pressure", value: "0 – 10 bar" },
    ],
    orderType: "single",
    priceTier: "standard",
  },
  {
    slug: "solenoid-valves-cylinders",
    name: "Solenoid Valves & Pneumatic Cylinders",
    category: "pneumatic",
    summary: "Directional control valves and cylinders for automation and machine builders.",
    specs: [
      { label: "Valves", value: "3/2, 5/2, 5/3 — 24 V DC / 230 V AC" },
      { label: "Cylinders", value: "Bore 16 mm – 125 mm" },
    ],
    orderType: "both",
    priceTier: "premium",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
