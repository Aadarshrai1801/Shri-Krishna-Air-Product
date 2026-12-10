// ─────────────────────────────────────────────────────────────
//  All photos used on the site, in one place.
//  These are free stock photos from Unsplash (Unsplash License: free for
//  commercial use, no permission needed), downloaded into
//  /public/images/site/ by `npm run photos` so the site serves them itself.
//  To use a different Unsplash photo, change its id here and run
//  `npm run photos`. To use your own photo, put the file in
//  /public/images/... and replace the entry with
//  { src: "/images/site/hero.jpg", alt: "..." }.
// ─────────────────────────────────────────────────────────────

import blur from "./photo-blur.json";

export type Photo = { src: string; alt: string; blurDataURL?: string };

const u = (id: string, alt: string): Photo => ({
  src: `/images/site/${id}.webp`,
  alt,
  blurDataURL: (blur as Record<string, string>)[id],
});

/** Props for next/image that show a blurred preview while the photo loads. */
export const blurProps = (photo?: Photo) =>
  photo?.blurDataURL ? { placeholder: "blur" as const, blurDataURL: photo.blurDataURL } : {};

export const media = {
  hero: u("1620203853151-496c7228306c", "Industrial pipework and valves inside a plant"),
  about: u("1598299803204-b73796f43289", "Technician operating industrial machinery"),
  factoryAir: u("1637296001304-4a098990b084", "Compressor and machinery room in a factory"),
  pipeline: u("1607472586893-edb57bdc0e39", "Gas and air pipelines with valves along a brick wall"),

  // page banners
  bannerProducts: u("1774645215883-14d1553f3fa0", "Set of steel spanners in a tool tray"),
  bannerServices: u("1765218933298-dc55fdfb517a", "Stainless steel process piping in a plant room"),
  bannerWork: u("1504917595217-d4dc5ebe6122", "Sparks flying as a technician works on metal"),
  bannerAbout: u("1646082276009-bb35409086ed", "Technician in safety gear working on a metal part"),
  bannerContact: u("1791218628387-77f9f60f322e", "Three brass pressure gauges on industrial piping"),
  bannerIndustries: u("1773517459133-be9768f6cac9", "Large industrial pipes and equipment in a factory"),

  // product categories
  catGas: u("1703041555997-f51216e6a532", "Pressure gauge fitted to a gas line"),
  catCompressor: u("1787939060968-2a385b670fa1", "Industrial air compressor with pressure gauge"),
  catPneumatic: u("1774645215883-14d1553f3fa0", "Steel tools in a toolbox"),

  // services (keyed by service slug)
  "gas-pipeline-installation": u("1538474705339-e87de81450e8", "Run of metal pipelines in a plant"),
  "gas-leak-testing-repair": u("1761758674188-2b8e4c89c5e2", "Red valve with a pressure gauge on a gas line"),
  "compressor-installation": u("1787939060968-2a385b670fa1", "Air compressor pump head and motor"),
  "amc-servicing": u("1655165312002-9d781ad4046e", "Close-up of machinery with gauge being serviced"),
  "pneumatic-line-setup": u("1513828742140-ccaa28f3eda0", "Compressed air lines and equipment in a factory"),
  "site-survey-consultation": u("1791218628387-77f9f60f322e", "Pressure gauges checked during a site survey"),

  // industries (keyed by industry slug)
  "auto-workshops": u("1771340012319-0b4fca008b54", "Mechanic working on a car in a workshop"),
  "fabrication-welding": u("1504328345606-18bbc8c9d7d1", "Welder at work with sparks"),
  manufacturing: u("1695603414685-af28aff0f9d2", "Two technicians working on a factory machine"),
  healthcare: u("1758654859923-339c0f2f925e", "Nurses attending patients in a hospital ward"),
  "food-beverage": u("1762330018258-2cf9b8f80618", "Worker on a food processing conveyor line"),
  construction: u("1587582423116-ec07293f0395", "Construction worker in a hard hat on a building frame"),
} satisfies Record<string, Photo>;

export type MediaKey = keyof typeof media;

export const categoryPhoto = {
  "gas-pipeline": media.catGas,
  compressor: media.catCompressor,
  pneumatic: media.catPneumatic,
} as const;

/**
 * Stock photo per product (keyed by product slug), used until a product has
 * its own `image` in products.ts. Shown with a "Representative image" label.
 */
export const productPhoto: Record<string, Photo> = {
  "copper-gas-pipeline-system": u("1694827893591-af9b80361599", "Copper pipes running along a wall"),
  "gas-manifold-system": u("1563062067-6d3e3add387d", "Gas manifold panel with pressure gauges and regulators"),
  "gas-pressure-regulator": u("1744302570296-d4bcb55b7002", "Pressure gauges and regulator valve"),
  "flashback-arrestor": u("1501880622860-e1be39410ac1", "Gas cutting torch in use"),
  "gas-leak-detector": u("1786372282128-a73d0b1ece98", "Safety lockout device on a gas valve"),
  "reciprocating-air-compressor": u("1737874132953-b39a4812875d", "Blue industrial compressor unit"),
  "screw-air-compressor": u("1649262756591-9243702d33d1", "Close-up of an industrial compressor"),
  "oil-free-compressor": u("1629909613654-28e377c37b09", "Modern dental clinic using clean compressed air"),
  "refrigerated-air-dryer": u("1777360207541-a03390f27bd8", "Machinery with compressed air piping"),
  "air-receiver-tank": u("1780034766207-494de40e771f", "Stainless steel tanks and pipework"),
  "compressor-spares": u("1632496497047-706290273235", "Assorted spare parts and filters"),
  "pneumatic-impact-wrench": u("1791961895425-87bc3e220b28", "Impact wrench beside a wheel rim"),
  "pu-air-hose": u("1757703304867-8a3c7330f620", "Yellow air hose coiled on a reel"),
  "push-in-fittings": u("1752802469747-bff685763f3f", "Pneumatic tubing connected with push-in fittings"),
  "quick-couplers": u("1648113139966-0e4cd9855cf1", "Rows of brass couplers and fittings"),
  "frl-unit": u("1752802469675-42353e6bbd58", "Pneumatic control system with tubing"),
  "solenoid-valves-cylinders": u("1753775851957-cd7f43c7a299", "Pneumatic cylinder with fittings"),
};

/**
 * Stock cover photo per work-catalogue project (keyed by project slug), used
 * until the project has its own photos in `images` in projects.ts.
 */
export const projectPhoto: Record<string, Photo> = {
  "fabrication-unit-gas-line": u("1714504904786-b6732390b206", "Gas cutting on steel in a fabrication unit"),
  "auto-workshop-compressor": u("1792792729268-259f15df376d", "Auto repair workshop with vehicle lifts"),
  "factory-screw-compressor": u("1777464375799-768774f30542", "Factory floor with production machinery"),
  "packaging-line-pneumatics": u("1745420052527-a75fcc6aba58", "Automated bottle filling and packaging line"),
  "hospital-gas-manifold": u("1526139506140-315ac793b9cf", "Row of gas cylinders in a manifold room"),
  "tyre-shop-tools": u("1675034743372-672c3c3f8377", "Tyre shop with stacked tyres and tools"),
};
