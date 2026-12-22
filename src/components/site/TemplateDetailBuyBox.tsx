"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
import {
  CurrencySwitcher,
  formatTemplatePrice,
  type CurrencyCode,
} from "./CurrencyToggle";

export function TemplateDetailBuyBox({
  title,
  slug,
  priceUsd,
  priceBdt,
  isFree,
  whatsappNumber,
  contactEmail,
}: {
  title: string;
  slug: string;
  priceUsd: number;
  priceBdt: number;
  isFree: boolean;
  whatsappNumber?: string;
  contactEmail: string;
}) {
  const [currency, setCurrency] = useState<CurrencyCode>("USD");
  const priceText = formatTemplatePrice(priceUsd, priceBdt, isFree, currency);

  const cleanWa = (whatsappNumber || "8801540380805").replace(/[^\d]/g, "");
  const waMessage = encodeURIComponent(
    `Hi KodexCanvas, I would like to ${
      isFree ? "get" : "purchase"
    } the template "${title}" (${priceText}). Please share the next steps.`
  );
  const waHref = `https://wa.me/${cleanWa}?text=${waMessage}`;

  const mailSubject = encodeURIComponent(`Template Inquiry: ${title}`);
  const mailBody = encodeURIComponent(
    `Hi KodexCanvas,\n\nI would like to ${
      isFree ? "get" : "purchase"
    } "${title}" (${priceText}).\n\nPlease let me know how to proceed.`
  );
  const mailHref = `mailto:${contactEmail}?subject=${mailSubject}&body=${mailBody}`;

  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">
            Template Price
          </p>
          <p className="mt-1 text-3xl font-bold text-ink tabular-nums">
            {priceText}
          </p>
        </div>
        <CurrencySwitcher currency={currency} onChange={setCurrency} />
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted">
        Direct purchase—no online checkout fees. Message us on WhatsApp or
        Email to receive the files and setup guide.
      </p>

      <div className="mt-5 flex flex-col gap-2.5">
        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glossy w-full"
        >
          <MessageCircle className="h-4 w-4" />
          Buy via WhatsApp
        </a>

        <Link
          href={`/contact?template=${encodeURIComponent(title)}&slug=${encodeURIComponent(slug)}`}
          className="btn-glossy btn-glossy-secondary w-full"
        >
          <Mail className="h-4 w-4" />
          Request via Contact Form
        </Link>

        <a
          href={mailHref}
          className="mt-1 text-center text-xs font-medium text-muted hover:text-ink hover:underline"
        >
          Or email directly at {contactEmail}
        </a>
      </div>
    </div>
  );
}
