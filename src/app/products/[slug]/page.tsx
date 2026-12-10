import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { categories, orderTypeLabel, priceTierLabel } from "@/data/categories";
import { productEnquiry } from "@/lib/whatsapp";
import { CallButton } from "@/components/Buttons";
import { MediaImage } from "@/components/MediaImage";
import { productPhoto } from "@/data/media";
import { ProductCard, tierStyle } from "@/components/ProductCard";
import { WhatsAppIcon } from "@/components/icons";
import { EnquiryForm } from "@/components/EnquiryForm";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = getProduct((await params).slug);
  if (!product) return {};
  return {
    title: product.name,
    description: product.summary,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: product.image ? { images: [product.image] } : undefined,
  };
}

export default async function ProductPage({ params }: Props) {
  const product = getProduct((await params).slug);
  if (!product) notFound();

  const category = categories[product.category];
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 3);

  return (
    <>
      <nav aria-label="Breadcrumb" className="border-b border-line bg-slate-50">
        <ol className="container-x flex flex-wrap items-center gap-1 py-3 text-sm text-slate-600">
          <li><Link href="/products" className="hover:text-brand-700">Products</Link></li>
          <ChevronRight className="size-4" aria-hidden="true" />
          <li><Link href={`/products?category=${category.id}`} className="hover:text-brand-700">{category.short}</Link></li>
          <ChevronRight className="size-4" aria-hidden="true" />
          <li aria-current="page" className="font-medium text-brand-900">{product.name}</li>
        </ol>
      </nav>

      <section className="container-x grid gap-10 py-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line">
          <MediaImage src={product.image} stock={productPhoto[product.slug]} alt={product.name} category={product.category} sizes="(min-width: 1024px) 50vw, 100vw" preload />
          {!product.image && (
            <span className="nameplate absolute bottom-3 left-3 rounded bg-brand-950/75 px-2 py-1 text-white">Representative image</span>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-slate-500">{category.name}</p>
          <h1 className="mt-1 text-3xl font-medium tracking-[-0.02em] text-brand-900 sm:text-4xl text-balance">{product.name}</h1>
          <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
            <span className={`rounded px-2 py-0.5 ${tierStyle[product.priceTier]}`}>{priceTierLabel[product.priceTier]} range</span>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">{orderTypeLabel[product.orderType]}</span>
          </div>
          <p className="mt-5 leading-relaxed text-slate-700">{product.summary}</p>

          <dl className="mt-6 divide-y divide-line rounded-xl border border-line">
            {product.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[8rem_1fr] gap-4 px-4 py-3 text-sm">
                <dt className="text-slate-500">{s.label}</dt>
                <dd className="font-mono text-[13px] text-slate-800 tabular-nums">{s.value}</dd>
              </div>
            ))}
          </dl>

          <p className="mt-4 text-sm text-slate-600">{product.priceNote ?? "Price on request — depends on specification and quantity."}</p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={productEnquiry(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-whatsapp px-5 text-sm font-medium text-white transition-colors hover:bg-whatsapp-dark"
            >
              <WhatsAppIcon className="size-5" /> Enquire on WhatsApp
            </a>
            <CallButton variant="outline" />
          </div>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-2xl font-medium text-brand-900">Request a quote</h2>
            <p className="mt-2 text-slate-600">Share your requirement and quantity. We&apos;ll reply with options and pricing.</p>
          </div>
          <div className="rounded-xl border border-line bg-white p-5 sm:p-6">
            <EnquiryForm defaultInterest={product.name} />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container-x py-12">
          <h2 className="text-2xl font-medium text-brand-900">Related products</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
