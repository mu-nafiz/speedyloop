import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/site/ContactForm";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { getSiteSettings } from "@/lib/data/store";

export const metadata: Metadata = {
  title: "Contact KodexCanvas | Start a Website Project",
  description:
    "Tell KodexCanvas about your website, redesign, custom development, or SEO project. Share your goals and we'll help define the next step.",
  alternates: { canonical: "/contact" },
};

export const dynamic = "force-dynamic";

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ template?: string }>;
}) {
  const { template } = await searchParams;
  const settings = await getSiteSettings();
  const cleanWa = (settings.whatsapp_number || "8801540380805").replace(
    /[^\d]/g,
    ""
  );
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hi KodexCanvas, I would like to discuss a website or SEO project."
  )}`;

  return (
    <div className="bg-paper py-16 sm:py-24">
      <ScrollReveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted uppercase">
                Start A Conversation
              </span>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
                Let&apos;s plan a website that works for your business.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted">
                Tell us what you&apos;re building, improving, or trying to
                solve. Share a few details and we&apos;ll review your needs
                before recommending a practical next step.
              </p>

              <div className="mt-10 space-y-5 rounded-xl border border-border bg-surface p-6">
                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 text-blue" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                      Direct Email
                    </p>
                    <a
                      href={`mailto:${settings.contact_email}`}
                      className="mt-0.5 block text-sm font-semibold text-ink hover:text-blue"
                    >
                      {settings.contact_email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 text-blue" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                      WhatsApp
                    </p>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-sm font-semibold text-ink hover:text-blue"
                    >
                      +{cleanWa}
                    </a>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-glossy btn-glossy-sm mt-3"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 text-blue" />
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-muted uppercase">
                      Working Model
                    </p>
                    <p className="mt-0.5 text-sm text-ink">
                      Remote collaboration
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-paper p-6 sm:p-10 lg:col-span-7">
              <ContactForm initialTemplate={template} />
            </div>
          </div>
        </div>
      </ScrollReveal>
    </div>
  );
}
