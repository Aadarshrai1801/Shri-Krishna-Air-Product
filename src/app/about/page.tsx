import type { Metadata } from "next";
import { media } from "@/data/media";
import { BadgeCheck, HardHat, Handshake, ShieldCheck, Star, Wrench } from "lucide-react";
import { site } from "@/data/site";
import { PageHero, SectionHeading } from "@/components/SectionHeading";
import { MapEmbed } from "@/components/MapEmbed";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description: `About ${site.name} — a local gas and compressed-air specialist in Jataula, Palwal, Haryana.`,
  alternates: { canonical: "/about" },
};

const reasons = [
  { icon: ShieldCheck, title: "Safety first", text: "Every gas line is pressure- and leak-tested before handover." },
  { icon: Wrench, title: "Hands-on technicians", text: "Trained team for installation, repair and preventive maintenance." },
  { icon: Handshake, title: "Honest advice", text: "Budget, standard and premium options explained clearly." },
  { icon: BadgeCheck, title: "Quality materials", text: "Trusted brands and genuine spares — no shortcuts." },
  { icon: HardHat, title: "Complete solutions", text: "Supply, installation and AMC from a single supplier." },
  { icon: Star, title: `${site.rating.value.toFixed(1)}★ on Google`, text: "Customers rate our work and service highly." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero image={media.bannerAbout} eyebrow="About us" title={`About ${site.name}`} />

      <section className="container-x grid gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:items-start">
        {/* TODO: replace with the business's own story (founding year, founder, team size, key clients). */}
        <div className="space-y-4 leading-relaxed text-slate-700">
          <SectionHeading title="Your local air & gas engineering partner" />
          <p>
            {site.name} is based in Jataula, District Palwal, Haryana. We help workshops, factories, fabrication units and
            clinics get dependable compressed air and gas supply — from a single pneumatic fitting to a complete pipeline
            network.
          </p>
          <p>
            Our work covers three areas: <strong>industrial gas &amp; pipelines</strong>, <strong>air compressors</strong>,
            and <strong>pneumatic tools &amp; fittings</strong>. We supply the equipment, install it properly, and stay
            available for servicing and spares afterwards.
          </p>
          <p>
            Whether you need a budget solution for a small garage or a premium system for continuous factory duty, we
            recommend what actually fits your usage — and supply in single units or bulk.
          </p>
        </div>
        <MapEmbed className="aspect-[4/3]" />
      </section>

      <section className="bg-slate-50 py-12 sm:py-16">
        <div className="container-x">
          <SectionHeading eyebrow="Why choose us" title="What customers can expect" align="center" />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-line bg-white p-6">
                <Icon className="size-6 text-brand-500" aria-hidden="true" />
                <h3 className="mt-3 font-medium text-brand-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
