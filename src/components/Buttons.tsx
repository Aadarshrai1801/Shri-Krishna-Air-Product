import Link from "next/link";
import { Phone } from "lucide-react";
import { WhatsAppIcon } from "./icons";
import { telLink, waLink } from "@/lib/whatsapp";
import { site } from "@/data/site";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors whitespace-nowrap";

export function WhatsAppButton({ message, label = "WhatsApp us", className = "" }: { message?: string; label?: string; className?: string }) {
  return (
    <a
      href={waLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-white hover:bg-whatsapp-dark ${className}`}
    >
      <WhatsAppIcon className="size-5" />
      {label}
    </a>
  );
}

export function CallButton({ variant = "light", className = "" }: { variant?: "light" | "outline" | "dark"; className?: string }) {
  const styles = {
    light: "bg-white text-brand-900 hover:bg-brand-50",
    outline: "border border-brand-200 text-brand-800 hover:bg-brand-50",
    dark: "bg-brand-800 text-white hover:bg-brand-700",
  }[variant];
  return (
    <a href={telLink()} className={`${base} ${styles} ${className}`}>
      <Phone className="size-4" aria-hidden="true" />
      Call {site.phone}
    </a>
  );
}

export function LinkButton({
  href,
  children,
  variant = "accent",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "accent" | "outline" | "outline-light";
  className?: string;
}) {
  const styles = {
    accent: "bg-accent-500 text-white hover:bg-accent-600",
    outline: "border border-brand-200 text-brand-800 hover:bg-brand-50",
    "outline-light": "border border-white/30 text-white hover:bg-white/10",
  }[variant];
  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}
