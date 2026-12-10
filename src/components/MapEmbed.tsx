import { site } from "@/data/site";

export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-line bg-slate-100 ${className}`}>
      <iframe
        src={site.mapsEmbed}
        title={`Map showing ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 size-full border-0"
        allowFullScreen
      />
    </div>
  );
}
