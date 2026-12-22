"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import {
  CurrencySwitcher,
  formatTemplatePrice,
  type CurrencyCode,
} from "./CurrencyToggle";
import { cn, sanitizeUrl } from "@/lib/utils";
import type { Template } from "@/types/cms";

const TYPES: Array<"All" | Template["template_type"]> = [
  "All",
  "Website Template",
  "WordPress Theme",
  "WordPress Plugin",
  "UI Kit",
];

export function TemplatesCatalog({ templates }: { templates: Template[] }) {
  const [selectedType, setSelectedType] = useState<string>("All");
  const [currency, setCurrency] = useState<CurrencyCode>("USD");

  const filtered =
    selectedType === "All"
      ? templates
      : templates.filter((t) => t.template_type === selectedType);

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <div className="flex flex-wrap items-center gap-2">
          {TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setSelectedType(type)}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                selectedType === type
                  ? "border-ink bg-ink text-paper"
                  : "border-border bg-paper text-ink hover:bg-surface"
              )}
            >
              {type}
            </button>
          ))}
        </div>

        <CurrencySwitcher currency={currency} onChange={setCurrency} />
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-border bg-surface p-12 text-center">
          <p className="text-base font-medium text-ink">
            No templates available in this category yet.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => {
            const previewUrl = sanitizeUrl(tpl.preview_url);
            const priceText = formatTemplatePrice(
              tpl.price_usd,
              tpl.price_bdt,
              tpl.is_free,
              currency
            );

            return (
              <div
                key={tpl.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
              >
                <Link
                  href={`/templates/${tpl.slug}`}
                  className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface"
                >
                  <img
                    src={tpl.cover_image_url || "/og-image.png"}
                    alt={tpl.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-[11px] font-semibold text-blue">
                        {tpl.template_type}
                      </span>
                      <span className="font-mono text-sm font-bold text-ink">
                        {priceText}
                      </span>
                    </div>

                    <Link href={`/templates/${tpl.slug}`}>
                      <h2 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                        {tpl.title}
                      </h2>
                    </Link>

                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                      {tpl.excerpt}
                    </p>

                    {tpl.tools.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {tpl.tools.slice(0, 4).map((tool) => (
                          <span
                            key={tool}
                            className="rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-muted"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <Link
                      href={`/templates/${tpl.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-blue"
                    >
                      View & Buy
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    {previewUrl && (
                      <a
                        href={previewUrl}
                        target={previewUrl.startsWith("http") ? "_blank" : undefined}
                        rel={
                          previewUrl.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-ink"
                      >
                        Preview
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
