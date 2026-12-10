import Link from "next/link";
import { site } from "@/data/site";

/** Text logo. Replace the mark with the real logo (e.g. next/image from /public/logo.png) when available. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex shrink-0 items-center gap-3" aria-label={`${site.name}, home`}>
      <span className="flex size-10 items-center justify-center rounded-lg bg-brand-900 font-mono text-sm font-medium text-white">SK</span>
      <span className="leading-none">
        <span className={`block text-[17px] font-semibold ${light ? "text-white" : "text-brand-900"}`}>Shri Krishna</span>
        <span className={`mt-1 block text-[13px] font-medium ${light ? "text-accent-300" : "text-accent-600"}`}>Air Products</span>
      </span>
    </Link>
  );
}
