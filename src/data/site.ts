// ─────────────────────────────────────────────────────────────
//  Business details — edit this file to update the whole site.
//  Values marked TODO are placeholders: replace with real details.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Shri Krishna Air Products",
  shortName: "SK Air Products",
  tagline: "Industrial gas pipelines, air compressors & pneumatic solutions",
  description:
    "Shri Krishna Air Products, Jataula (Palwal), Haryana — supply, installation and servicing of industrial gas pipelines, air compressors, pneumatic tools and fittings. Bulk and single orders, budget to premium options.",

  // Phone shown on site, and WhatsApp number (digits only, with 91 country code)
  phone: "+91 87080 13298",
  whatsapp: "918708013298",
  // TODO: real email
  email: "info@example.com",

  address: {
    // TODO: full street address and PIN code
    line1: "Jataula",
    city: "Palwal",
    state: "Haryana",
    pin: "121102",
    country: "India",
  },

  // Opening hours (confirmed)
  hours: [
    { days: "Monday – Saturday", time: "9:00 AM – 7:00 PM" },
    { days: "Sunday", time: "On call for emergencies" },
  ],

  // TODO: optional — add GSTIN, or leave empty to hide
  gstin: "",

  // Google rating from the Google Business listing
  rating: { value: 5.0, count: 2 },

  // TODO: replace with the exact Google Maps share link / embed for the shop
  mapsLink: "https://www.google.com/maps/search/?api=1&query=Shri+Krishna+Air+Products+Jataula+Haryana",
  mapsEmbed: "https://www.google.com/maps?q=Shri+Krishna+Air+Products,+Jataula,+Haryana&output=embed",

  serviceArea: ["Palwal", "Faridabad", "Hodal", "Hathin", "Ballabgarh", "Gurugram", "Mathura", "Delhi NCR"],

  // TODO: add social profile URLs, or leave empty to hide
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },

  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.example.com",
} as const;

export const fullAddress = `${site.address.line1}, ${site.address.city}, ${site.address.state} ${site.address.pin}, ${site.address.country}`;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;
