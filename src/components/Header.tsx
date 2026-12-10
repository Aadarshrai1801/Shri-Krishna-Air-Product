"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { categoryList, type CategoryId } from "@/data/categories";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { industries } from "@/data/industries";
import { categoryPhoto, media } from "@/data/media";
import { Logo } from "./Logo";
import { SearchOverlay } from "./layout/SearchOverlay";

type MenuId = "products" | "industries" | "services";

const simpleLinks = [
  { href: "/work", label: "Our work" },
  { href: "/about", label: "About" },
] as const;

const menuLabel: Record<MenuId, string> = { products: "Products", industries: "Industries", services: "Services" };

export function Header() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<MenuId | null>(null);
  const [tab, setTab] = useState<CategoryId>("gas-pipeline");
  const [drawer, setDrawer] = useState(false);
  const [search, setSearch] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeAll = useCallback(() => {
    setMenu(null);
    setDrawer(false);
  }, []);
  const closeSearch = useCallback(() => setSearch(false), []);

  // Esc and outside-click close the mega-menu.
  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(null);
    const onDown = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenu(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onDown);
    };
  }, [menu]);

  const isActive = (href: string) => pathname.startsWith(href);
  const navItem = (active: boolean) =>
    `relative inline-flex h-20 items-center gap-1 px-3 text-[15px] font-medium transition-colors after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-accent-500 after:transition-transform ${
      active ? "text-brand-900 after:scale-x-100" : "text-brand-800 after:scale-x-0 hover:text-brand-600"
    }`;
  const iconButton = "inline-flex size-10 items-center justify-center rounded-lg text-brand-900 transition-colors hover:bg-mist";

  return (
    <>
      <header ref={headerRef} className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center">
              {(Object.keys(menuLabel) as MenuId[]).map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    aria-expanded={menu === id}
                    aria-controls={`mega-${id}`}
                    onClick={() => setMenu((m) => (m === id ? null : id))}
                    className={navItem(menu === id || isActive(`/${id}`))}
                  >
                    {menuLabel[id]}
                    <ChevronDown className={`size-4 transition-transform ${menu === id ? "rotate-180" : ""}`} aria-hidden="true" />
                  </button>
                </li>
              ))}
              {simpleLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={closeAll} className={navItem(isActive(l.href))} aria-current={isActive(l.href) ? "page" : undefined}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <button type="button" onClick={() => setSearch(true)} aria-label="Search" className={iconButton}>
              <Search className="size-5" />
            </button>
            <Link
              href="/contact"
              onClick={closeAll}
              className="hidden h-10 items-center rounded-lg bg-accent-500 px-4 text-sm font-medium text-white transition-colors hover:bg-accent-600 sm:inline-flex"
            >
              Get a quote
            </Link>
            <button
              type="button"
              className={`${iconButton} lg:hidden`}
              aria-label="Open menu"
              aria-expanded={drawer}
              onClick={() => setDrawer(true)}
            >
              <Menu className="size-6" />
            </button>
          </div>
        </div>

        {/* ── Mega-menu panels (desktop) ── */}
        {menu && (
          <div id={`mega-${menu}`} className="absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] lg:block">
            <div className="container-x py-8">
              {menu === "products" && (
                <div className="grid grid-cols-[1fr_17rem] gap-10">
                  <div>
                    <div role="tablist" aria-label="Product categories" className="flex gap-8 border-b border-line">
                      {categoryList.map((c) => (
                        <button
                          key={c.id}
                          role="tab"
                          type="button"
                          aria-selected={tab === c.id}
                          onClick={() => setTab(c.id)}
                          onMouseEnter={() => setTab(c.id)}
                          className={`-mb-px border-b-2 pb-3 text-[15px] font-medium transition-colors ${
                            tab === c.id ? "border-accent-500 text-brand-900" : "border-transparent text-slate-500 hover:text-brand-800"
                          }`}
                        >
                          {c.name}
                        </button>
                      ))}
                    </div>
                    <ul role="tabpanel" className="mt-5 grid grid-cols-3 gap-x-8 gap-y-1">
                      {products
                        .filter((p) => p.category === tab)
                        .map((p) => (
                          <li key={p.slug}>
                            <Link href={`/products/${p.slug}`} onClick={closeAll} className="block py-2 text-[15px] text-slate-700 hover:text-brand-600">
                              {p.name}
                            </Link>
                          </li>
                        ))}
                    </ul>
                    <Link href={`/products?category=${tab}`} onClick={closeAll} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-700 hover:text-accent-600">
                      View all {categoryList.find((c) => c.id === tab)?.short.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                  <MenuFeature
                    href="/products"
                    onClick={closeAll}
                    image={categoryPhoto[tab].src}
                    alt={categoryPhoto[tab].alt}
                    title="Full product catalogue"
                    text="Filter by category, single or bulk, and budget"
                  />
                </div>
              )}

              {menu === "industries" && (
                <div className="grid grid-cols-[1fr_17rem] gap-10">
                  <ul className="grid grid-cols-3 gap-x-8 gap-y-5">
                    {industries.map((i) => (
                      <li key={i.slug}>
                        <Link href={`/industries#${i.slug}`} onClick={closeAll} className="group block">
                          <span className="font-medium text-brand-900 group-hover:text-brand-600">{i.name}</span>
                          <span className="mt-1 line-clamp-2 block text-sm text-slate-500">{i.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <MenuFeature href="/industries" onClick={closeAll} image={media.bannerIndustries.src} alt={media.bannerIndustries.alt} title="Industries we serve" text="See what each industry needs from us" />
                </div>
              )}

              {menu === "services" && (
                <div className="grid grid-cols-[1fr_17rem] gap-10">
                  <ul className="grid grid-cols-3 gap-x-8 gap-y-5">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services#${s.slug}`} onClick={closeAll} className="group block">
                          <span className="font-medium text-brand-900 group-hover:text-brand-600">{s.name}</span>
                          <span className="mt-1 line-clamp-2 block text-sm text-slate-500">{s.summary}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <MenuFeature href="/contact" onClick={closeAll} image={media.bannerContact.src} alt={media.bannerContact.alt} title="Book a site survey" text="We visit, measure and quote: budget to premium" />
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* ── Mobile drawer ── */}
      {drawer && <MobileDrawer pathname={pathname} onClose={closeAll} />}
      {search && <SearchOverlay onClose={closeSearch} />}
    </>
  );
}

function MenuFeature({ href, onClick, image, alt, title, text }: { href: string; onClick: () => void; image: string; alt: string; title: string; text: string }) {
  return (
    <Link href={href} onClick={onClick} className="group block overflow-hidden rounded-xl bg-mist">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={image} alt={alt} fill sizes="272px" className="object-cover" />
      </div>
      <div className="p-4">
        <p className="font-medium text-brand-900 group-hover:text-brand-600">{title}</p>
        <p className="mt-1 text-sm text-slate-600">{text}</p>
      </div>
    </Link>
  );
}

function MobileDrawer({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const [open, setOpen] = useState<MenuId | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  const groups: Record<MenuId, { href: string; label: string }[]> = {
    products: [...categoryList.map((c) => ({ href: `/products?category=${c.id}`, label: c.name })), { href: "/products", label: "All products" }],
    industries: [...industries.map((i) => ({ href: `/industries#${i.slug}`, label: i.name })), { href: "/industries", label: "All industries" }],
    services: [...services.map((s) => ({ href: `/services#${s.slug}`, label: s.name })), { href: "/services", label: "All services" }],
  };

  return (
    <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
      <div className="absolute inset-0 bg-brand-950/60" onClick={onClose} />
      <nav className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex h-16 items-center justify-between border-b border-line px-4">
          <span className="eyebrow text-slate-500">Menu</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="inline-flex size-10 items-center justify-center rounded-lg hover:bg-mist">
            <X className="size-6" />
          </button>
        </div>
        <ul className="flex-1 overflow-y-auto px-2 py-2">
          <li>
            <Link href="/" onClick={onClose} className={`block rounded px-3 py-3.5 font-medium ${pathname === "/" ? "text-accent-600" : "text-brand-900"}`}>
              Home
            </Link>
          </li>
          {(Object.keys(menuLabel) as MenuId[]).map((id) => (
            <li key={id} className="border-t border-line">
              <button
                type="button"
                aria-expanded={open === id}
                onClick={() => setOpen((o) => (o === id ? null : id))}
                className="flex w-full items-center justify-between px-3 py-3.5 font-medium text-brand-900"
              >
                {menuLabel[id]}
                <ChevronDown className={`size-5 transition-transform ${open === id ? "rotate-180" : ""}`} aria-hidden="true" />
              </button>
              {open === id && (
                <ul className="pb-2">
                  {groups[id].map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} onClick={onClose} className="block px-6 py-2.5 text-[15px] text-slate-700 hover:text-brand-600">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
          {[...simpleLinks, { href: "/contact", label: "Contact" }].map((l) => (
            <li key={l.href} className="border-t border-line">
              <Link href={l.href} onClick={onClose} className={`block px-3 py-3.5 font-medium ${pathname.startsWith(l.href) ? "text-accent-600" : "text-brand-900"}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="border-t border-line p-4">
          <Link href="/contact" onClick={onClose} className="flex h-12 items-center justify-center rounded-lg bg-accent-500 px-5 font-medium text-white">
            Get a quote
          </Link>
        </div>
      </nav>
    </div>
  );
}
