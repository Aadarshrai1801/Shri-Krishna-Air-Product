import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site } from "@/data/site";
import { categoryList } from "@/data/categories";
import { telLink, waLink } from "@/lib/whatsapp";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./icons";

const columns = [
  {
    title: "For customers",
    links: [
      { href: "/contact", label: "Get a quote" },
      { href: "/services#site-survey-consultation", label: "Book a site survey" },
      { href: "/services#amc-servicing", label: "AMC & servicing" },
      { href: "/services#gas-leak-testing-repair", label: "Leak testing & repair" },
      { href: "/products", label: "Product catalogue" },
    ],
  },
  {
    title: "Products",
    links: [...categoryList.map((c) => ({ href: `/products?category=${c.id}`, label: c.name })), { href: "/products", label: "All products" }],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About us" },
      { href: "/industries", label: "Industries we serve" },
      { href: "/work", label: "Our work" },
      { href: "/contact", label: "Contact & directions" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  const social = [
    { href: telLink(), label: "Call us", icon: Phone },
    { href: waLink(), label: "WhatsApp", icon: WhatsAppIcon, external: true },
    { href: `mailto:${site.email}`, label: "Email", icon: Mail },
    { href: site.mapsLink, label: "Google Maps", icon: MapPin, external: true },
  ];

  return (
    <footer className="border-t border-line bg-white">
      <div className="container-x">
        <div className="flex flex-col gap-6 border-b border-line py-10 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Logo />
            <p className="max-w-[16rem] text-sm leading-snug font-medium text-brand-700 sm:border-l sm:border-line sm:pl-6">
              Air, gas &amp; pneumatics, installed right and looked after
            </p>
          </div>
          <ul className="flex gap-2">
            {social.map(({ href, label, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="inline-flex size-10 items-center justify-center rounded-lg border border-line text-brand-800 transition-colors hover:border-brand-800 hover:bg-brand-800 hover:text-white"
                >
                  <Icon className="size-[18px]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-base font-medium text-brand-900">{col.title}</h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.href + l.label}>
                    <Link href={l.href} className="text-slate-600 hover:text-brand-600">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-base font-medium text-brand-900">Visit Us</h2>
            <address className="mt-4 space-y-2.5 text-sm text-slate-600 not-italic">
              <p>{fullAddress}</p>
              {site.hours.map((h) => (
                <p key={h.days}>
                  <span className="font-medium text-slate-700">{h.days}:</span> {h.time}
                </p>
              ))}
              <p>
                <a href={telLink()} className="font-medium text-brand-700 hover:text-accent-600">{site.phone}</a>
              </p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-line py-6 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>
            Copyright © {year} {site.name}. All rights reserved.
            {site.gstin && <span> · GSTIN {site.gstin}</span>}
          </p>
          <p>Serving {site.serviceArea.slice(0, 5).join(" · ")}</p>
        </div>
      </div>
    </footer>
  );
}
