import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import type { Service } from "@/data/services";
import { blurProps, media, type MediaKey } from "@/data/media";

export function ServiceCard({ service, detailed = false }: { service: Service; detailed?: boolean }) {
  const photo = media[service.slug as MediaKey];
  return (
    <article id={service.slug} className="flex scroll-mt-28 flex-col overflow-hidden rounded-xl border border-line bg-white">
      {photo && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={photo.src} alt={photo.alt} {...blurProps(photo)} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-medium text-brand-900">{service.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.summary}</p>
        {detailed && (
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            {service.points.map((p) => (
              <li key={p} className="flex gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-400" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}
