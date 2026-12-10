// Services offered. Icon names map to lucide-react icons in components/ServiceIcon.tsx.

export type Service = {
  slug: string;
  name: string;
  icon: "pipe" | "shield" | "wind" | "wrench" | "network" | "clipboard";
  summary: string;
  points: string[];
};

export const services: Service[] = [
  {
    slug: "gas-pipeline-installation",
    name: "Gas Pipeline Installation",
    icon: "pipe",
    summary: "Design and installation of copper, GI and SS gas pipelines for industrial, workshop and hospital use.",
    points: ["Layout design & material estimate", "Brazed copper / threaded GI / SS lines", "Pressure testing & commissioning"],
  },
  {
    slug: "gas-leak-testing-repair",
    name: "Gas Leak Testing & Repair",
    icon: "shield",
    summary: "Fast detection and repair of leaks in gas lines, regulators and manifolds, with safety checks.",
    points: ["Soap / electronic leak detection", "Regulator & valve replacement", "Emergency call-outs"],
  },
  {
    slug: "compressor-installation",
    name: "Compressor Supply & Installation",
    icon: "wind",
    summary: "Right-sized compressor selection, installation, piping and start-up for your air demand.",
    points: ["Air demand assessment", "Foundation, piping & electrical guidance", "Trial run & operator training"],
  },
  {
    slug: "amc-servicing",
    name: "AMC & Servicing",
    icon: "wrench",
    summary: "Annual maintenance contracts and on-call servicing for compressors, dryers and gas systems.",
    points: ["Scheduled preventive maintenance", "Genuine filters, oils & spares", "Breakdown support"],
  },
  {
    slug: "pneumatic-line-setup",
    name: "Compressed Air & Pneumatic Line Setup",
    icon: "network",
    summary: "Complete compressed-air distribution: ring mains, drops, FRLs, hoses and quick couplers.",
    points: ["Aluminium / GI / PU air lines", "Drop points with FRL units", "Leak audits to cut power costs"],
  },
  {
    slug: "site-survey-consultation",
    name: "Site Survey & Consultation",
    icon: "clipboard",
    summary: "On-site survey and honest advice on budget vs premium options before you buy.",
    points: ["Free site visit in Palwal area*", "Budget, standard & premium options", "Written quotation"],
  },
];

export const processSteps = [
  { title: "Enquiry", text: "Call, WhatsApp or send the enquiry form with your requirement." },
  { title: "Site survey", text: "We visit, measure and understand your air or gas demand." },
  { title: "Quotation", text: "You get clear options — budget, standard or premium." },
  { title: "Installation", text: "Our team installs, tests and commissions the system." },
  { title: "After-sales", text: "Servicing, spares and AMC to keep it running." },
];
