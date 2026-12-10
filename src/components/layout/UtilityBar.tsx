import Link from "next/link";
import { Mail, Phone, Star } from "lucide-react";
import { site } from "@/data/site";
import { telLink, waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons";

/** Thin top strip with direct contact details and secondary links. */
export function UtilityBar() {
  return (
    <div className="bg-brand-950 text-[13px] text-brand-100">
      <div className="container-x flex h-9 items-center justify-between gap-4">
        <ul className="flex items-center divide-x divide-white/15">
          <li className="pr-3">
            <a href={telLink()} className="inline-flex items-center gap-1.5 font-medium text-white hover:text-accent-300">
              <Phone className="size-3.5" aria-hidden="true" />
              {site.phone}
            </a>
          </li>
          <li className="hidden px-3 sm:block">
            <a href={waLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-white">
              <WhatsAppIcon className="size-3.5" /> WhatsApp
            </a>
          </li>
          <li className="hidden px-3 md:block">
            <a href={`mailto:${site.email}`} className="inline-flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5" aria-hidden="true" /> {site.email}
            </a>
          </li>
        </ul>
        <ul className="flex items-center gap-5">
          <li className="hidden lg:block"><Link href="/contact" className="hover:text-white">Service area</Link></li>
          <li>
            <a href={site.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-white">
              <Star className="size-3.5 fill-amber-400 text-amber-400" aria-hidden="true" />
              {site.rating.value.toFixed(1)} <span className="hidden sm:inline">on Google · {site.rating.count} reviews</span>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
