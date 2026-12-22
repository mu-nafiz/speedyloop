import type { Metadata } from "next";
import { getPublishedTemplates } from "@/lib/data/store";
import { TemplatesCatalog } from "@/components/site/TemplatesCatalog";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Templates",
  description:
    "Website Templates, WordPress Themes, WordPress Plugins, and UI Kits built by KodexCanvas.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const templates = await getPublishedTemplates();

  return (
    <div className="bg-paper">
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
            Templates & Blueprints
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Website Templates, WordPress Themes & UI Kits
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Production-ready website templates, WordPress themes & plugins, and
            reusable UI kits. Switch between USD and BDT, preview what&apos;s
            included, and message us directly on WhatsApp or Email to purchase.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <TemplatesCatalog templates={templates} />
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
