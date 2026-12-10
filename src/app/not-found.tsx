import { LinkButton, WhatsAppButton } from "@/components/Buttons";

export default function NotFound() {
  return (
    <section className="container-x flex flex-col items-center py-24 text-center">
      <p className="text-sm font-medium text-accent-600">404</p>
      <h1 className="mt-2 text-3xl font-medium text-brand-900">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <LinkButton href="/">Go to home</LinkButton>
        <WhatsAppButton label="Ask us on WhatsApp" />
      </div>
    </section>
  );
}
