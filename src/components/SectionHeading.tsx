import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { blurProps, type Photo } from "@/data/media";

export function SectionHeading({
  eyebrow,
  title,
  text,
  align = "left",
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  as?: "h1" | "h2";
}) {
  return (
    <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && <p className="eyebrow mb-3 text-slate-500">{eyebrow}</p>}
      <Tag className="text-3xl font-medium tracking-[-0.02em] text-brand-900 text-balance sm:text-4xl">{title}</Tag>
      {text && <p className="mt-3 text-base leading-relaxed text-slate-600 text-pretty">{text}</p>}
    </div>
  );
}

/** Photo banner used at the top of inner pages, with breadcrumb. */
export function PageHero({ title, text, eyebrow, image }: { title: string; text?: string; eyebrow?: string; image?: Photo }) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-950 text-white">
      {image && <Image src={image.src} alt="" {...blurProps(image)} fill preload sizes="100vw" className="-z-20 object-cover" />}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-950 via-brand-950/80 to-brand-950/30" />
      <div className="container-x py-14 sm:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="nameplate flex items-center gap-1 text-brand-200">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <ChevronRight className="size-3.5" aria-hidden="true" />
            <li aria-current="page" className="text-white">{eyebrow ?? title}</li>
          </ol>
        </nav>
        <h1 className="mt-5 max-w-3xl text-4xl leading-[1.08] font-medium tracking-[-0.03em] text-balance sm:text-5xl">{title}</h1>
        {text && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-brand-100 text-pretty">{text}</p>}
      </div>
    </section>
  );
}
