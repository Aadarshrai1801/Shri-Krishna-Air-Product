export type CategoryId = "gas-pipeline" | "compressor" | "pneumatic";

export const categories: Record<
  CategoryId,
  { id: CategoryId; name: string; short: string; blurb: string }
> = {
  "gas-pipeline": {
    id: "gas-pipeline",
    name: "Industrial Gas & Pipelines",
    short: "Gas & Pipelines",
    blurb: "Gas pipeline networks, manifolds, regulators and safety equipment for workshops, factories and hospitals.",
  },
  compressor: {
    id: "compressor",
    name: "Air Compressors",
    short: "Compressors",
    blurb: "Reciprocating and screw compressors, dryers, receivers and genuine spares, with installation and AMC.",
  },
  pneumatic: {
    id: "pneumatic",
    name: "Pneumatic Tools & Fittings",
    short: "Pneumatics",
    blurb: "Air tools, hoses, couplers, push-in fittings, FRL units and valves, available singly or in bulk.",
  },
};

export const categoryList = Object.values(categories);

export const orderTypeLabel = {
  single: "Single units",
  bulk: "Bulk orders",
  both: "Single & bulk",
} as const;

export const priceTierLabel = {
  budget: "Budget",
  standard: "Standard",
  premium: "Premium",
} as const;
