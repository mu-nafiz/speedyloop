import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Search } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "SEO Services",
  description:
    "Technical SEO, on-page optimization, indexability, metadata, and structured data foundations by KodexCanvas.",
};

export default function SeoServicesPage() {
  return (
    <div className="bg-paper">
      <section className="border-b border-border bg-surface py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
            <Search className="h-3.5 w-3.5" />
            SEO Services
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Technical & on-page SEO built on honest engineering.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Search engines reward fast, clearly structured, crawlable websites.
            We fix technical bottlenecks and set up clean metadata—without
            fabricated ranking promises.
          </p>
        </div>
      </section>

      <section className="py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">Technical SEO</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Indexability, XML sitemaps & robots.txt rules",
                    "Canonical URLs & duplicate-content cleanup",
                    "Core Web Vitals & mobile performance improvements",
                    "Valid JSON-LD structured data where supported",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">On-Page Foundations</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Clear title tags, meta descriptions & Open Graph",
                    "Semantic H1–H3 heading hierarchy",
                    "Image alt text & internal linking cleanup",
                    "Clear separation of one-time setup vs. ongoing support",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-yellow/60 bg-yellow/10 p-6">
              <h2 className="text-base font-bold text-ink">
                No Guaranteed Rankings Policy
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                We do not promise first-page rankings or guaranteed traffic
                numbers. We focus on measurable technical health, clean site
                structure, and transparent reporting.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-dark-surface p-8 text-white sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold">Need an SEO foundation audit?</h3>
                <p className="mt-1 text-sm text-white/75">
                  Send your website URL and we&apos;ll review the structure.
                </p>
              </div>
              <GlowButton href="/contact" className="shrink-0">
                Discuss Your Project
              </GlowButton>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
