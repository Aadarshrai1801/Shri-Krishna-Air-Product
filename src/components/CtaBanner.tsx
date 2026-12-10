import { CallButton, WhatsAppButton } from "./Buttons";
import { ArrowLink } from "./home/sections";

export function CtaBanner({
  title = "Need a quote or a site visit?",
  text = "Tell us what you need: budget or premium, single unit or bulk. We'll suggest the right option.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="bg-brand-900 text-white">
      <div className="container-x flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="text-3xl font-medium tracking-[-0.02em] text-balance">{title}</h2>
          <p className="mt-3 leading-relaxed text-brand-100">{text}</p>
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
