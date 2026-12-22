import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Code2 } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Custom Web Development",
  description:
    "Bespoke websites and web applications built with Next.js, React, and TypeScript by KodexCanvas.",
};

export default function CustomWebDevPage() {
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
            <Code2 className="h-3.5 w-3.5" />
            Custom Web Development
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            Bespoke websites & web apps built with Next.js and React.
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            When off-the-shelf themes limit your user experience, performance, or
            integrations, we engineer custom web applications tailored to your
            exact workflow.
          </p>
        </div>
      </section>

      <section className="py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">Best Suited For</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Custom interactive UI, calculators, or dashboards",
                    "Websites requiring tailored CMS or database models",
                    "High-speed marketing sites with modern React architecture",
                    "API, auth, or third-party service integrations",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border p-6">
                <h2 className="text-lg font-bold text-ink">What&apos;s Included</h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Requirement discovery & architecture planning",
                    "Responsive UI/UX (360px mobile to 1440px+ desktop)",
                    "TypeScript, Tailwind CSS & clean component structure",
                    "Testing, Vercel deployment & handover documentation",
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
                A React or Next.js frontend does not automatically include
                backend infrastructure. Your proposal specifies frontend,
                backend, database, authentication, integrations, hosting, and
                support responsibilities.
              </p>
            </div>

            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-dark-surface p-8 text-white sm:flex-row sm:items-center">
              <div>
                <h3 className="text-lg font-bold">Need a custom web build?</h3>
                <p className="mt-1 text-sm text-white/75">
                  Share your requirements and we&apos;ll scope the right approach.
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
