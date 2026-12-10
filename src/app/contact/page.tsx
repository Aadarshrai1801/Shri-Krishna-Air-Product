import type { Metadata } from "next";
import { media } from "@/data/media";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { fullAddress, site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { PageHero } from "@/components/SectionHeading";
import { EnquiryForm } from "@/components/EnquiryForm";
import { MapEmbed } from "@/components/MapEmbed";
import { WhatsAppIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Call, WhatsApp or send an enquiry to ${site.name}, Jataula, Palwal, Haryana.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    { icon: Phone, label: "Call", value: site.phone, href: telLink() },
    { icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: waLink(), external: true },
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: MapPin, label: "Address", value: fullAddress, href: site.mapsLink, external: true },
  ];

  return (
    <>
      <PageHero image={media.bannerContact} eyebrow="Contact" title="Get in touch" text="Call or WhatsApp for the fastest response, or send the form and we'll get back to you" />

      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          {channels.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex items-start gap-4 rounded-xl border border-line bg-white p-4 transition-colors hover:border-brand-600"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-medium text-slate-500">{label}</span>
                <span className="block font-medium break-words text-brand-900">{value}</span>
              </span>
            </a>
          ))}
          <div className="flex items-start gap-4 rounded-xl border border-line bg-white p-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
              <Clock className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-xs font-medium text-slate-500">Hours</span>
              {site.hours.map((h) => (
                <span key={h.days} className="block text-sm text-brand-900">
                  <span className="font-medium">{h.days}:</span> {h.time}
                </span>
              ))}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-line bg-white p-5 sm:p-7">
          <h2 className="text-xl font-medium text-brand-900">Send an enquiry</h2>
          <p className="mt-1 mb-6 text-sm text-slate-600">Tell us what you need and we&apos;ll reply with options and pricing.</p>
          <EnquiryForm />
        </div>
      </section>

      <section className="container-x pb-14">
        <MapEmbed className="aspect-[4/3] sm:aspect-[21/9]" />
      </section>
    </>
  );
}
