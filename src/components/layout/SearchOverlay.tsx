"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Search, X } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { categories } from "@/data/categories";

type Result = { href: string; title: string; kind: string; text: string };

const index: Result[] = [
  ...products.map((p) => ({ href: `/products/${p.slug}`, title: p.name, kind: categories[p.category].short, text: p.summary })),
  ...services.map((s) => ({ href: `/services#${s.slug}`, title: s.name, kind: "Service", text: s.summary })),
  ...industries.map((i) => ({ href: `/industries#${i.slug}`, title: i.name, kind: "Industry", text: i.summary })),
];

const popular = ["Air compressor", "Gas pipeline", "Push-in fittings", "Regulator", "AMC"];

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.filter((r) => terms.every((t) => `${r.title} ${r.text} ${r.kind}`.toLowerCase().includes(t))).slice(0, 8);
  }, [q]);

  return (
    <div role="dialog" aria-modal="true" aria-label="Search the site" className="fixed inset-0 z-[60] bg-brand-950/60 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-white shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="container-x py-6 sm:py-8">
          <div className="flex items-center gap-3 border-b-2 border-brand-800 pb-3">
            <Search className="size-6 shrink-0 text-brand-700" aria-hidden="true" />
            <label htmlFor="site-search" className="sr-only">Search products, services and industries</label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products, services, industries…"
              className="w-full bg-transparent text-xl text-brand-900 placeholder:text-slate-400 focus:outline-none sm:text-2xl"
            />
            <button type="button" onClick={onClose} aria-label="Close search" className="rounded p-1.5 text-slate-500 hover:bg-mist hover:text-brand-900">
              <X className="size-6" />
            </button>
          </div>

          {q.trim() === "" ? (
            <div className="mt-5 flex flex-wrap items-center gap-2 text-sm">
              <span className="eyebrow mr-1 text-slate-500">Popular</span>
              {popular.map((p) => (
                <button key={p} type="button" onClick={() => setQ(p)} className="rounded-md border border-line px-3 py-1 text-brand-800 transition-colors hover:border-slate-300 hover:bg-mist">
                  {p}
                </button>
              ))}
            </div>
          ) : results.length ? (
            <ul className="mt-4 max-h-[60vh] divide-y divide-line overflow-y-auto">
              {results.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} onClick={onClose} className="group flex items-start justify-between gap-4 py-3.5">
                    <span>
                      <span className="eyebrow block text-slate-500">{r.kind}</span>
                      <span className="mt-0.5 block font-medium text-brand-900 group-hover:text-brand-600">{r.title}</span>
                      <span className="mt-0.5 line-clamp-1 block text-sm text-slate-500">{r.text}</span>
                    </span>
                    <ArrowRight className="mt-5 size-4 shrink-0 text-slate-400 group-hover:text-accent-600" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-5 text-sm text-slate-600">
              No matches for “{q}”. We stock more than we list.{" "}
              <Link href="/contact" onClick={onClose} className="font-medium text-brand-700 underline">Ask us</Link>.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
