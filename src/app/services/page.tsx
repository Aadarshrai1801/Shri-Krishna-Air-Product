import type { Metadata } from "next";
import { media } from "@/data/media";
import { processSteps, services } from "@/data/services";
import { PageHero, SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Gas pipeline installation, gas leak testing, air compressor installation, AMC and servicing, compressed air line setup and site surveys in Palwal and Delhi NCR.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero image={media.bannerServices}
        eyebrow="Services"
        title="Installation, servicing & support"
        text="Our technicians handle the complete job — survey, supply, installation, testing and after-sales care"
      />

      <section className="container-x py-12 sm:py-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.slug} service={s} detailed />
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-500">* Free site visit within our local service area; charges may apply for distant locations.</p>
      </section>

      <section className="bg-mist py-16 sm:py-20">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title="A simple five-step process" align="center" />
          <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {processSteps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-line bg-white p-5">
                <span className="nameplate text-accent-600">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-medium text-brand-900">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner title="Book a site survey" />
    </>
  );
}
