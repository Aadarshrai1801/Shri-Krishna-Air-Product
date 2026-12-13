import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gauge, ShieldCheck, Wrench, type LucideIcon } from "lucide-react";
import { home } from "@/data/home";
import { blurProps, media, projectPhoto } from "@/data/media";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { CallButton, WhatsAppButton } from "@/components/Buttons";
import { MediaImage } from "@/components/MediaImage";

/* ── shared bits ───────────────────────────────────────────────── */

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-medium transition-colors ${light ? "text-white hover:text-brand-100" : "text-brand-900 hover:text-accent-600"}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

/** Secondary solid button (graphite). */
export function PillLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="group inline-flex h-12 items-center gap-2 rounded-lg bg-brand-900 px-5 text-sm font-medium text-white transition-colors hover:bg-brand-700"
    >
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

/** "Sep 2025": dates are set like an equipment nameplate (mono). */
const formatDate = (d: string) => new Date(`${d}-01`).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

const h2 = "text-3xl font-medium tracking-[-0.02em] text-brand-900 text-balance sm:text-4xl";

/* ── 3 · Hero banner ───────────────────────────────────────────── */

export function HeroBanner() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      <Image src={media.hero.src} alt="" {...blurProps(media.hero)} fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/80 to-brand-950/20" />
      {/* Fills the first screen below the top bar (36px) and header (80px + 1px border). */}
      <div className="container-x flex min-h-[calc(100svh-117px)] flex-col justify-center py-16">
        <p className="nameplate text-accent-300">{home.hero.eyebrow}</p>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-5xl lg:text-6xl">{home.hero.title}</h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-100 text-pretty">{home.hero.text}</p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
          <WhatsAppButton label="Get a quote on WhatsApp" />
          <ArrowLink href="/products" light>
            Explore our products
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}

/* ── 4 · Split feature (about) ─────────────────────────────────── */

export function SplitFeature() {
  const a = home.about;
  return (
    <section className="container-x grid items-center gap-12 py-24 lg:grid-cols-2 lg:gap-16">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
        <Image src={media.about.src} alt={media.about.alt} {...blurProps(media.about)} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
      </div>
      <div>
        <p className="eyebrow text-slate-500">{a.eyebrow}</p>
        <h2 className={`mt-3 ${h2}`}>{a.title}</h2>
        {a.text.map((t) => (
          <p key={t} className="mt-4 leading-relaxed text-slate-600">{t}</p>
        ))}
        <dl className="mt-8 grid grid-cols-3 divide-x divide-line border-y border-line">
          {a.facts.map((f) => (
            <div key={f.label} className="px-4 py-5 first:pl-0">
              <dd className="font-mono text-3xl font-medium text-brand-900 tabular-nums">{f.value}</dd>
              <dt className="mt-2 text-sm text-slate-500">{f.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-8">
          <ArrowLink href="/about">More about us</ArrowLink>
        </div>
      </div>
    </section>
  );
}

/* ── 5 · Full-bleed photo with overlapping card ────────────────── */

export function OverlapFeature() {
  const f = home.factoryAir;
  return (
    <section className="relative isolate py-16 sm:py-24">
      <Image src={media.factoryAir.src} alt={media.factoryAir.alt} {...blurProps(media.factoryAir)} fill sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-brand-950/25" />
      <div className="container-x">
        <div className="ml-auto max-w-2xl rounded-xl bg-white p-8 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:p-12">
          <h2 className={h2}>{f.title}</h2>
          {f.text.map((t) => (
            <p key={t} className="mt-4 leading-relaxed text-slate-600">{t}</p>
          ))}
          <p className="mt-8 text-sm text-slate-500">{f.linksTitle}</p>
          <ul className="mt-3 space-y-3">
            {f.links.map((l) => (
              <li key={l.href}>
                <ArrowLink href={l.href}>{l.label}</ArrowLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 6 · Light band spotlight ──────────────────────────────────── */

export function SpotlightBand() {
  const p = home.pipeline;
  return (
    <section className="bg-mist">
      <div className="container-x grid items-center gap-12 py-24 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={media.pipeline.src} alt={media.pipeline.alt} {...blurProps(media.pipeline)} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <h2 className={h2}>{p.title}</h2>
          <p className="mt-4 leading-relaxed text-slate-600">{p.text}</p>
          <div className="mt-8">
            <PillLink href={p.cta.href}>{p.cta.label}</PillLink>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 7 · Feature grid (services) ───────────────────────────────── */

export function FeatureGrid() {
  return (
    <section className="container-x py-24">
      <div className="max-w-2xl">
        <p className="eyebrow text-slate-500">{home.services.eyebrow}</p>
        <h2 className={`mt-3 ${h2}`}>{home.services.title}</h2>
      </div>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => {
          const photo = media[s.slug as keyof typeof media];
          return (
            <article key={s.slug} className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-white transition-colors hover:border-slate-300">
              <div className="relative aspect-[16/10]">
                <Image src={photo.src} alt={photo.alt} {...blurProps(photo)} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-medium text-brand-900 transition-colors group-hover:text-accent-600">
                  <Link href={`/services#${s.slug}`} className="after:absolute after:inset-0">{s.name}</Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.summary}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* ── 8 · Dark band with dated cards (recent work) ──────────────── */

export function WorkBand() {
  const recent = [...projects].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
  return (
    <section className="bg-brand-900 py-20">
      <div className="container-x">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-medium text-white">{home.work.eyebrow}</h2>
          <ArrowLink href="/work" light>
            See all work
          </ArrowLink>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {recent.map((p) => (
            <article key={p.slug} className="group relative flex flex-col overflow-hidden rounded-xl bg-white transition-colors hover:bg-mist">
              <div className="relative aspect-[16/10] overflow-hidden">
                <MediaImage
                  src={p.images[0]}
                  stock={projectPhoto[p.slug]}
                  alt={p.title}
                  category={p.category}
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <p className="nameplate text-slate-500">{formatDate(p.date)}</p>
                <h3 className="mt-2 text-lg leading-snug font-medium text-brand-900 transition-colors group-hover:text-accent-600">
                  <Link href="/work" className="after:absolute after:inset-0">{p.title}</Link>
                </h3>
                <p className="nameplate mt-auto flex items-center gap-2 pt-4 text-slate-500">
                  {p.location}
                  {p.sample && <span className="rounded bg-slate-100 px-1.5 py-0.5 text-slate-600">Sample</span>}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── 9 · Finder tiles ──────────────────────────────────────────── */

type Tile = { symbol?: string; icon?: LucideIcon; name: string; text: string; href: string };

const tiles: Tile[] = [
  { symbol: "O₂", name: "Oxygen lines", text: "Pipelines, manifolds and regulators for cutting, welding and medical use", href: "/products?category=gas-pipeline" },
  { symbol: "N₂", name: "Nitrogen lines", text: "Inert-gas distribution for purging, packaging and lab work", href: "/products?category=gas-pipeline" },
  { symbol: "Ar", name: "Argon lines", text: "Shielding-gas supply for TIG/MIG welding stations and fabrication bays", href: "/products?category=gas-pipeline" },
  { symbol: "CO₂", name: "Carbon dioxide", text: "CO₂ lines and regulators for welding, beverages and process use", href: "/products?category=gas-pipeline" },
  { symbol: "LPG", name: "LPG systems", text: "LPG pipelines with leak detectors and flashback protection", href: "/products/gas-leak-detector" },
  { symbol: "Air", name: "Compressed air", text: "Ring mains, drop points, FRL units and air treatment", href: "/services#pneumatic-line-setup" },
  { icon: Gauge, name: "Air compressors", text: "Piston, screw and oil-free compressors with dryers and receivers", href: "/products?category=compressor" },
  { icon: Wrench, name: "Pneumatic tools", text: "Impact wrenches, hoses, couplers and push-in fittings, single or bulk", href: "/products?category=pneumatic" },
  { icon: ShieldCheck, name: "Safety and regulators", text: "Regulators, flashback arrestors and detectors", href: "/products/flashback-arrestor" },
];

export function FinderTiles() {
  return (
    <section className="container-x py-24">
      <div className="max-w-2xl">
        <h2 className={h2}>{home.finder.title}</h2>
        <p className="mt-3 leading-relaxed text-slate-600">{home.finder.text}</p>
      </div>
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map((t) => (
          <li key={t.name}>
            <Link href={t.href} className="group flex h-full gap-5 rounded-xl border border-line bg-white p-5 transition-colors hover:border-slate-300 hover:bg-mist">
              {/* Styled like the stamped label on a cylinder collar. */}
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full border-2 border-accent-500/70 bg-mist font-mono text-base font-medium text-accent-600">
                {t.icon ? <t.icon className="size-5" strokeWidth={1.5} aria-hidden="true" /> : t.symbol}
              </span>
              <span>
                <span className="block font-medium text-brand-900 transition-colors group-hover:text-accent-600">{t.name}</span>
                <span className="mt-1 block text-sm leading-relaxed text-slate-600">{t.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ── 10 · Contact band ─────────────────────────────────────────── */

export function ContactBand() {
  return (
    <section className="bg-brand-900 text-white">
      <div className="container-x flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-medium tracking-[-0.02em]">{home.contact.title}</h2>
          <p className="mt-3 leading-relaxed text-brand-100">{home.contact.text}</p>
        </div>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <WhatsAppButton />
          <CallButton variant="light" />
          <ArrowLink href="/contact" light>
            Send an enquiry
          </ArrowLink>
        </div>
      </div>
    </section>
  );
}
