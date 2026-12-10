"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { products } from "@/data/products";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { waLink } from "@/lib/whatsapp";

type Status = "idle" | "sending" | "sent" | "error";

const field =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-brand-600 focus:outline-none aria-[invalid=true]:border-red-500";

export function EnquiryForm({ defaultInterest = "" }: { defaultInterest?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    if (data.botcheck) return; // honeypot

    const errs: Record<string, string> = {};
    if (!data.name?.trim()) errs.name = "Enter your name";
    if (!/^[+\d][\d\s-]{8,}$/.test(data.phone?.trim() ?? "")) errs.phone = "Enter a valid phone number";
    setErrors(errs);
    if (Object.keys(errs).length) return;

    const summary = `Name: ${data.name}\nPhone: ${data.phone}\nInterested in: ${data.interest || "-"}\nQuantity: ${data.quantity}\nLocation: ${data.location || "-"}\nMessage: ${data.message || "-"}`;

    // No form key configured yet → hand the enquiry over to WhatsApp instead.
    if (!accessKey) {
      window.open(waLink(`New enquiry for ${site.name}\n\n${summary}`), "_blank", "noopener");
      setStatus("sent");
      form.reset();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Website enquiry: ${data.interest || "General"} — ${data.name}`,
          from_name: `${site.name} website`,
          ...data,
        }),
      });
      const json = await res.json();
      if (!json.success) throw new Error(json.message);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center" role="status">
        <CheckCircle2 className="mx-auto size-10 text-emerald-600" aria-hidden="true" />
        <p className="mt-3 font-medium text-emerald-900">Thanks, your enquiry has been sent</p>
        <p className="mt-1 text-sm text-emerald-800">We usually reply within a few working hours.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-4 text-sm font-medium text-brand-700 underline">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
            Name *
          </label>
          <input id="name" name="name" autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {errors.name && <p id="name-err" className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone / WhatsApp *
          </label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" className={field} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} />
          {errors.phone && <p id="phone-err" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="mb-1 block text-sm font-medium text-slate-700">
          Interested in
        </label>
        <select id="interest" name="interest" defaultValue={defaultInterest} className={field}>
          <option value="">Select a product or service</option>
          <optgroup label="Services">
            {services.map((s) => (
              <option key={s.slug} value={s.name}>{s.name}</option>
            ))}
          </optgroup>
          <optgroup label="Products">
            {products.map((p) => (
              <option key={p.slug} value={p.name}>{p.name}</option>
            ))}
          </optgroup>
          <option value="Other">Other</option>
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-slate-700">Quantity</legend>
          <div className="flex gap-4 pt-1.5 text-sm">
            {["Single", "Bulk", "Not sure"].map((q, idx) => (
              <label key={q} className="inline-flex items-center gap-2">
                <input type="radio" name="quantity" value={q} defaultChecked={idx === 0} className="accent-brand-700" />
                {q}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="location" className="mb-1 block text-sm font-medium text-slate-700">
            City / site location
          </label>
          <input id="location" name="location" className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Requirement details
        </label>
        <textarea id="message" name="message" rows={4} className={field} placeholder="e.g. 10 HP compressor for a workshop, budget option" />
      </div>

      {status === "error" && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">
          Sorry, the enquiry could not be sent. Please try again, or{" "}
          <a href={waLink()} className="font-medium underline" target="_blank" rel="noopener noreferrer">
            message us on WhatsApp
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex w-full items-center justify-center gap-2 h-12 rounded-lg bg-accent-500 px-5 text-sm font-medium text-white transition-colors hover:bg-accent-600 disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}
