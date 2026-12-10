"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { products } from "@/data/products";
import { categoryList, priceTierLabel, type CategoryId } from "@/data/categories";
import { ProductCard } from "./ProductCard";

type OrderFilter = "all" | "single" | "bulk";
type TierFilter = "all" | keyof typeof priceTierLabel;

const isCategory = (v: string | null): v is CategoryId => categoryList.some((c) => c.id === v);

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-md border px-3 py-1.5 text-sm font-medium transition-colors ${
        active ? "border-brand-800 bg-brand-800 text-white" : "border-slate-300 bg-white text-slate-700 hover:border-brand-600"
      }`}
    >
      {children}
    </button>
  );
}

export function ProductCatalogue() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("category");

  const [category, setCategory] = useState<CategoryId | "all">(isCategory(initial) ? initial : "all");
  const [order, setOrder] = useState<OrderFilter>("all");
  const [tier, setTier] = useState<TierFilter>("all");
  const [query, setQuery] = useState("");

  const selectCategory = (c: CategoryId | "all") => {
    setCategory(c);
    router.replace(c === "all" ? "/products" : `/products?category=${c}`, { scroll: false });
  };

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        (order === "all" || p.orderType === order || p.orderType === "both") &&
        (tier === "all" || p.priceTier === tier) &&
        (!q || `${p.name} ${p.summary}`.toLowerCase().includes(q)),
    );
  }, [category, order, tier, query]);

  const filtered = category !== "all" || order !== "all" || tier !== "all" || query !== "";
  const reset = () => {
    selectCategory("all");
    setOrder("all");
    setTier("all");
    setQuery("");
  };

  return (
    <div>
      <div className="space-y-4 rounded-xl border border-line bg-mist p-4 sm:p-5">
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search compressors, fittings, regulators…"
            className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pr-3 pl-9 text-sm focus:border-brand-600 focus:outline-none"
          />
        </label>

        <fieldset>
          <legend className="mb-2 text-xs font-medium text-slate-500">Category</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={category === "all"} onClick={() => selectCategory("all")}>
              All
            </Chip>
            {categoryList.map((c) => (
              <Chip key={c.id} active={category === c.id} onClick={() => selectCategory(c.id)}>
                {c.short}
              </Chip>
            ))}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <fieldset>
            <legend className="mb-2 text-xs font-medium text-slate-500">Order quantity</legend>
            <div className="flex flex-wrap gap-2">
              {(["all", "single", "bulk"] as const).map((o) => (
                <Chip key={o} active={order === o} onClick={() => setOrder(o)}>
                  {o === "all" ? "Any" : o === "single" ? "Single units" : "Bulk"}
                </Chip>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 text-xs font-medium text-slate-500">Budget</legend>
            <div className="flex flex-wrap gap-2">
              {(["all", "budget", "standard", "premium"] as const).map((t) => (
                <Chip key={t} active={tier === t} onClick={() => setTier(t)}>
                  {t === "all" ? "Any" : priceTierLabel[t]}
                </Chip>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between text-sm text-slate-600">
        <p aria-live="polite">
          {results.length} {results.length === 1 ? "product" : "products"}
        </p>
        {filtered && (
          <button type="button" onClick={reset} className="inline-flex items-center gap-1 font-medium text-brand-700 hover:text-accent-600">
            <X className="size-4" aria-hidden="true" /> Clear filters
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="font-medium text-brand-900">No products match these filters.</p>
          <p className="mt-1 text-sm text-slate-600">We stock more than is listed here — ask us on WhatsApp or call.</p>
        </div>
      )}
    </div>
  );
}
