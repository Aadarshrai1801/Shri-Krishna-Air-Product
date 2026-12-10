import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { industries } from "@/data/industries";
import { categories } from "@/data/categories";
import { blurProps, media } from "@/data/media";
import { PageHero } from "@/components/SectionHeading";
import { ArrowLink, ContactBand } from "@/components/home/sections";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Compressed air, gas pipeline and pneumatic solutions for auto workshops, fabrication, manufacturing, hospitals, food & beverage and construction.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Industries we serve"
        text="Every industry uses air and gas differently. Here is what we typically supply and install for each."
        image={media.bannerIndustries}
      />

      <section className="container-x py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const photo = media[ind.slug];
            return (
              <article key={ind.slug} id={ind.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-line bg-white">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image src={photo.src} alt={photo.alt} {...blurProps(photo)} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-xl font-medium text-brand-900">{ind.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.summary}</p>
                  <ul className="mt-5 space-y-2 text-sm text-slate-700">
                    {ind.needs.map((n) => (
                      <li key={n} className="flex gap-2">
                        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
                        {n}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex flex-wrap gap-x-5 gap-y-2 border-t border-line pt-5 text-sm">
                    {ind.categories.map((c) => (
                      <ArrowLink key={c} href={`/products?category=${c}`}>
                        {categories[c].short}
                      </ArrowLink>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-10 text-center text-slate-600">
          Don&apos;t see your industry?{" "}
          <Link href="/contact" className="font-medium text-brand-700 underline decoration-accent-500 underline-offset-4 hover:text-accent-600">
            Tell us what you need
          </Link>
          .
        </p>
      </section>

      <ContactBand />
    </>
  );
}
