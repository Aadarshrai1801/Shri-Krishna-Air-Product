// Home page copy. Edit text here; layout lives in src/components/home/.

export const home = {
  hero: {
    eyebrow: "Jataula · Palwal · Delhi NCR",
    title: "Gas pipelines and compressed air for workshops, factories and clinics",
    text: "We supply, install and service gas lines, air compressors and pneumatic tools across Palwal and Delhi NCR, and we pick up the phone",
  },
  about: {
    eyebrow: "About us",
    title: "From a single fitting to a full pipeline network",
    text: [
      "Shri Krishna Air Products helps workshops, factories, fabrication units and clinics get dependable compressed air and safe gas supply, from a single fitting to a complete pipeline network.",
      "We recommend what fits your real usage, quote budget to premium options honestly, and stay on for servicing and spares.",
    ],
    facts: [
      { value: "5.0", label: "Google rating, 2 reviews" },
      { value: "3", label: "Product lines" },
      { value: "6", label: "Core services" },
    ],
  },
  factoryAir: {
    title: "Compressed air for growing factories",
    text: [
      "As production grows, so does air demand. We size compressors, dryers and receivers to your actual load, so you get steady pressure without paying for capacity you don't need.",
      "From piston units for small workshops to rotary screw compressors for 24×7 lines, we supply, install and maintain the complete system.",
    ],
    linksTitle: "Compressed air equipment",
    links: [
      { href: "/products/reciprocating-air-compressor", label: "Reciprocating air compressors" },
      { href: "/products/screw-air-compressor", label: "Rotary screw compressors" },
      { href: "/products/refrigerated-air-dryer", label: "Refrigerated air dryers" },
      { href: "/services#amc-servicing", label: "AMC & servicing plans" },
    ],
  },
  pipeline: {
    title: "Gas pipelines built and tested to last",
    text: "We design and install copper, GI and stainless gas lines with manifolds, regulators and safety devices, then pressure- and leak-test every joint before handover. Ideal for fabrication shops, labs and hospitals.",
    cta: { href: "/services#gas-pipeline-installation", label: "Book a site survey" },
  },
  services: { eyebrow: "Our services", title: "Everything from survey to service" },
  work: { eyebrow: "Recent work" },
  finder: {
    title: "Start with your gas or your equipment",
    text: "Pick what you work with to see the matching products and services",
  },
  contact: {
    title: "Tell us about your site",
    text: "Budget or premium, a single unit or bulk. We usually reply within a few working hours.",
  },
} as const;
