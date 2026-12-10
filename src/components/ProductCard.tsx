import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/data/products";
import { categories, orderTypeLabel, priceTierLabel } from "@/data/categories";
import { MediaImage } from "./MediaImage";
import { productPhoto } from "@/data/media";

const tierStyle = {
  budget: "bg-mist text-slate-700",
  standard: "bg-mist text-slate-700",
  premium: "bg-accent-50 text-accent-600",
} as const;

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-slate-300">
      <div className="relative aspect-[4/3]">
        <MediaImage src={product.image} stock={productPhoto[product.slug]} alt={product.name} category={product.category} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-medium text-slate-500">{categories[product.category].short}</p>
        <h3 className="mt-1 text-lg font-medium text-brand-900 transition-colors group-hover:text-accent-600">
          <Link href={`/products/${product.slug}`} className="after:absolute after:inset-0">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{product.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-medium">
          <span className={`rounded px-2 py-0.5 ${tierStyle[product.priceTier]}`}>
            {priceTierLabel[product.priceTier]}
          </span>
          <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-700">{orderTypeLabel[product.orderType]}</span>
        </div>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-brand-700 group-hover:text-accent-600">
          View details <ArrowRight className="size-4" aria-hidden="true" />
        </span>
      </div>
    </article>
  );
}

export { tierStyle };
