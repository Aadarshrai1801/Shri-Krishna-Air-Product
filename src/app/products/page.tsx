import type { Metadata } from "next";
import { media } from "@/data/media";
import { Suspense } from "react";
import { PageHero } from "@/components/SectionHeading";
import { ProductCatalogue } from "@/components/ProductCatalogue";
import { CtaBanner } from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Product Catalogue",
  description:
    "Gas pipeline systems, manifolds, regulators, air compressors, dryers, pneumatic tools and fittings. Filter by category, single or bulk orders, and budget.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  return (
    <>
      <PageHero image={media.bannerProducts}
        eyebrow="Catalogue"
        title="Products"
        text="Filter by category, order quantity and budget. Prices depend on specification and quantity — tap any product to enquire."
      />
      <section className="container-x py-10 sm:py-14">
        <Suspense fallback={<p className="text-sm text-slate-500">Loading catalogue…</p>}>
          <ProductCatalogue />
        </Suspense>
      </section>
      <CtaBanner title="Can't find what you need?" text="We source most gas, compressor and pneumatic items on request. Send us the part name or a photo." />
    </>
  );
}
