import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Palette } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Website Redesign",
  description:
    "Modernize your existing website UI/UX, mobile responsiveness, speed, and structure while preserving SEO.",
};

export default function WebsiteRedesignPage() {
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
            <Palette className="h-3.5 w-3.5" />
            Website Redesign
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Modernize your website without losing search equity.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            We audit what is holding your current site back—unclear navigation,
            dated visuals, slow mobile layouts—and rebuild it cleanly with
            301 redirect planning and SEO parity.
          </p>
        </div>
      </section>

      <section className="py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">Redesign Focus</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "UX & information architecture audit",
                    "Modern, high-contrast visual system",
                    "Mobile-first responsive layout fixes",
                    "Speed & asset optimization",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">SEO Preservation</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Full existing URL & metadata inventory",
                    "301 redirect mapping when slugs change",
                    "Heading hierarchy & canonical tag checks",
                    "Pre-launch & post-launch crawl verification",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="text-base font-bold text-ink">Scope Note</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Content migration, copywriting, URL changes, redirect mapping,
                integrations, and SEO recovery work are defined during
                discovery. No redesign can guarantee ranking or conversion
                improvements.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-dark-surface p-8 text-white sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold">Ready to refresh your site?</h3>
                <p className="mt-1 text-sm text-white/75">
                  Share your current URL and what you want to improve.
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
