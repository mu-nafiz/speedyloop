import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import {
  getPublishedTemplateBySlug,
  getPublishedTemplates,
  getSiteSettings,
} from "@/lib/data/store";
import { sanitizeUrl } from "@/lib/utils";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { TemplateDetailBuyBox } from "@/components/site/TemplateDetailBuyBox";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tpl = await getPublishedTemplateBySlug(slug);
  if (!tpl) return { title: "Template Not Found" };

  const dynamicOg = `/api/og?title=${encodeURIComponent(
    tpl.title
  )}&badge=${encodeURIComponent(tpl.template_type)}`;

  return {
    title: tpl.seo_title || tpl.title,
    description: tpl.meta_description || tpl.excerpt,
    alternates: { canonical: `/templates/${tpl.slug}` },
    openGraph: {
      title: tpl.seo_title || tpl.title,
      description: tpl.meta_description || tpl.excerpt,
      images: [tpl.cover_image_url || dynamicOg],
    },
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [tpl, allTemplates, settings] = await Promise.all([
    getPublishedTemplateBySlug(slug),
    getPublishedTemplates(),
    getSiteSettings(),
  ]);

  if (!tpl) notFound();

  const previewUrl = sanitizeUrl(tpl.preview_url);
  const related = allTemplates.filter((t) => t.id !== tpl.id).slice(0, 2);

  return (
    <article className="bg-paper">
      <header className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/templates"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Templates
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
              {tpl.template_type}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {tpl.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {tpl.excerpt}
          </p>

          {previewUrl && (
            <div className="mt-6">
              <a
                href={previewUrl}
                target={previewUrl.startsWith("http") ? "_blank" : undefined}
                rel={
                  previewUrl.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="btn-glossy btn-glossy-secondary btn-glossy-sm"
              >
                Live Preview
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Details */}
            <div className="space-y-8 lg:col-span-7">
              {tpl.cover_image_url && (
                <div className="aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-surface">
                  <img
                    src={tpl.cover_image_url}
                    alt={tpl.title}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}

              {tpl.description && (
                <section>
                  <h2 className="text-xl font-bold text-ink">
                    About This Template
                  </h2>
                  <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-ink/85">
                    {tpl.description}
                  </p>
                </section>
              )}

              {tpl.included_items.length > 0 && (
                <section>
                  <h2 className="text-xl font-bold text-ink">
                    What&apos;s Included
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {tpl.included_items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-base text-ink/85"
                      >
                        <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              {tpl.tools.length > 0 && (
                <section className="border-t border-border pt-6">
                  <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">
                    Built With
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {tpl.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border bg-surface px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Right Sticky Buy Box */}
            <div className="lg:col-span-5">
              <div className="sticky top-24">
                <TemplateDetailBuyBox
                  title={tpl.title}
                  slug={tpl.slug}
                  priceUsd={tpl.price_usd}
                  priceBdt={tpl.price_bdt}
                  isFree={tpl.is_free}
                  whatsappNumber={settings.whatsapp_number}
                  contactEmail={settings.contact_email}
                />
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <section className="mt-16 border-t border-border pt-12">
              <h2 className="text-xl font-bold text-ink">More Templates</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                {related.map((item) => (
                  <Link
                    key={item.id}
                    href={`/templates/${item.slug}`}
                    className="rounded-2xl border border-border p-5 transition-colors hover:border-ink/30"
                  >
                    <span className="text-xs font-semibold text-blue">
                      {item.template_type}
                    </span>
                    <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                      {item.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </ScrollReveal>
      </div>
    </article>
  );
}
