import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Code2, Globe, Palette, Search } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Website Design, Development & SEO Services",
  description:
    "Explore custom Next.js development, WordPress website design, website redesign, and practical SEO services from KodexCanvas.",
  alternates: { canonical: "/services" },
};

const SERVICES = [
  {
    id: "custom-web-development",
    href: "/services/custom-web-development",
    icon: Code2,
    badge: "CUSTOM DEVELOPMENT",
    cta: "Discuss a Custom Build",
    title: "Custom Web Development",
    summary:
      "Digital experiences built around your requirements using modern React and Next.js technologies when a standard website cannot support the functionality you need.",
    deliverables: [
      "Custom website design and frontend development",
      "Responsive React and Next.js interfaces",
      "Interactive tools, calculators, and user workflows",
      "API and third-party integrations, where scoped",
      "Content and data architecture planning",
      "Testing, deployment preparation, and handover",
    ],
    suitable: [
      "Startups and digital products",
      "Interactive business platforms",
      "Custom portals and dashboards",
      "Websites with specialized workflows",
      "Projects requiring tailored integrations",
    ],
    scopeNote:
      "A React or Next.js frontend does not automatically include backend infrastructure. The proposal specifies frontend, backend, database, authentication, integrations, hosting, and support responsibilities.",
  },
  {
    id: "wordpress-development",
    href: "/services/wordpress-development",
    icon: Globe,
    badge: "WORDPRESS",
    cta: "Build with WordPress",
    title: "WordPress Development",
    summary:
      "A professional website your team can manage—balancing visual quality with practical day-to-day editing without bloated page builders.",
    deliverables: [
      "Business and corporate websites",
      "Landing pages and campaign pages",
      "WordPress theme setup and customization",
      "Custom page layouts and reusable sections",
      "Blog and content publishing setup",
      "E-commerce implementation where included in the agreed scope",
    ],
    suitable: [
      "Small and growing businesses",
      "Professional service providers",
      "Corporate websites",
      "Content-driven websites",
      "Campaign and product landing pages",
    ],
    scopeNote:
      "Premium themes, plugins, licenses, hosting, advanced WooCommerce features, and custom plugin development may involve additional costs and are specified in the proposal.",
  },
  {
    id: "website-redesign",
    href: "/services/website-redesign",
    icon: Palette,
    badge: "REDESIGN",
    cta: "Plan Your Redesign",
    title: "Website Redesign",
    summary:
      "Improve existing websites through clearer structure, modern visual design, better usability, responsive layouts, and careful technical planning.",
    deliverables: [
      "Visual design and brand consistency",
      "Page structure and information architecture",
      "Navigation and user journeys",
      "Mobile and tablet experience",
      "Content hierarchy and calls to action",
      "SEO-sensitive URL and redirect planning",
    ],
    suitable: [
      "Outdated business websites",
      "Websites that are difficult to navigate",
      "Mobile experiences that need improvement",
      "Repositioning or rebranding projects",
      "Websites moving to a new platform",
    ],
    scopeNote:
      "Content migration, copywriting, URL changes, redirect mapping, integrations, and SEO recovery work are defined during discovery. No redesign can guarantee ranking or conversion improvements.",
  },
  {
    id: "seo",
    href: "/services/seo",
    icon: Search,
    badge: "SEARCH ENGINE OPTIMIZATION",
    cta: "Improve Your SEO Foundation",
    title: "SEO Services",
    summary:
      "Make your website easier to understand, crawl, and discover with technical and on-page foundations—without fake ranking promises.",
    deliverables: [
      "Technical SEO review and prioritized recommendations",
      "Page titles and meta descriptions",
      "Heading and content structure improvements",
      "Internal linking recommendations",
      "Sitemap, robots, canonical, and indexability checks",
      "Structured data where valid and appropriate",
    ],
    suitable: [
      "New websites preparing for launch",
      "Existing websites with technical SEO issues",
      "Website redesigns requiring SEO preservation",
      "Businesses improving important service pages",
    ],
    scopeNote:
      "Search rankings and traffic depend on competition, content, authority, website history, and search engine changes. Ongoing SEO, content production, and link acquisition are separate scopes unless explicitly included.",
  },
];

const DELIVERY_PROCESS = [
  "Discovery and requirements.",
  "Scope and platform recommendation.",
  "Information architecture and design.",
  "Development and configuration.",
  "QA, review, and revisions.",
  "Launch, handover, and agreed support.",
];

export default function ServicesPage() {
  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
            Our Services
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            The right website solution starts with the right strategy.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            From custom web applications to WordPress websites, redesigns, and
            SEO foundations, we build around what your business actually needs —
            not a one-size-fits-all package.
          </p>
          <div className="mt-8">
            <GlowButton href="/contact" size="md">
              Discuss Your Project
            </GlowButton>
          </div>
        </div>
      </section>

      {/* Four Service Pillars */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Four ways we help your business move forward.
            </h2>
            <p className="mt-3 text-base text-muted">
              A new website, a better digital experience, or a stronger search
              foundation — choose the service that matches your current
              challenge. If you&apos;re unsure, we&apos;ll help you identify the
              right starting point.
            </p>
          </div>

          <div className="mt-12 space-y-10">
            {SERVICES.map((service, idx) => {
              const Icon = service.icon;
              return (
                <ScrollReveal key={service.id} delayMs={idx * 50}>
                  <div
                    id={service.id}
                    className="scroll-mt-24 rounded-2xl border border-border bg-paper p-8 sm:p-10"
                  >
                    <div className="grid gap-10 lg:grid-cols-12">
                      <div className="lg:col-span-5">
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
                          <Icon className="h-3.5 w-3.5" />
                          {service.badge}
                        </div>
                        <h3 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
                          {service.title}
                        </h3>
                        <p className="mt-3 text-base leading-relaxed text-muted">
                          {service.summary}
                        </p>
                        <div className="mt-5 flex flex-wrap items-center gap-4">
                          <Link
                            href={service.href}
                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
                          >
                            View {service.title} details
                            <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                        <div className="mt-6 rounded-xl border border-border bg-surface p-4">
                          <p className="text-xs font-semibold tracking-wider text-ink uppercase">
                            Scope Note
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {service.scopeNote}
                          </p>
                        </div>
                      </div>

                      <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                        <div>
                          <h4 className="text-xs font-semibold tracking-wider text-ink uppercase">
                            What We Can Deliver
                          </h4>
                          <ul className="mt-4 space-y-3">
                            {service.deliverables.map((d) => (
                              <li
                                key={d}
                                className="flex items-start gap-2.5 text-sm text-ink/85"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold tracking-wider text-ink uppercase">
                            Suitable For
                          </h4>
                          <ul className="mt-4 space-y-2.5">
                            {service.suitable.map((s) => (
                              <li
                                key={s}
                                className="rounded-lg border border-border bg-surface/60 px-3.5 py-2 text-sm text-ink/85"
                              >
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform Selection & Process */}
      <section className="border-t border-border bg-surface py-16 sm:py-20">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="space-y-4 lg:col-span-7">
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                Not sure which approach is right?
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-paper p-5 text-sm">
                  <p className="font-bold text-ink">Choose WordPress when</p>
                  <p className="mt-1.5 text-muted">
                    Content editing, familiar CMS workflows, and a conventional
                    business website are priorities.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-paper p-5 text-sm">
                  <p className="font-bold text-ink">
                    Choose Custom Development when
                  </p>
                  <p className="mt-1.5 text-muted">
                    Your product requires specialized interactions, custom
                    workflows, or integrations beyond a conventional CMS.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-paper p-5 text-sm">
                  <p className="font-bold text-ink">Choose a Redesign when</p>
                  <p className="mt-1.5 text-muted">
                    Your existing website no longer represents your business or
                    supports your users effectively.
                  </p>
                </div>
                <div className="rounded-xl border border-border bg-paper p-5 text-sm">
                  <p className="font-bold text-ink">Choose SEO when</p>
                  <p className="mt-1.5 text-muted">
                    Your website needs a stronger technical and on-page search
                    foundation.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-paper p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-bold text-ink">Delivery Process</h3>
              <ol className="mt-4 space-y-3">
                {DELIVERY_PROCESS.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-sm text-ink/85"
                  >
                    <span className="font-mono text-xs font-bold text-blue">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-paper py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              Let&apos;s find the right solution for your next stage.
            </h2>
            <p className="mt-2 text-sm text-muted">
              Share your goals, current website, and the challenge you&apos;re
              trying to solve. We&apos;ll help define a practical scope.
            </p>
          </div>
          <GlowButton href="/contact" className="shrink-0">
            Discuss Your Project
          </GlowButton>
        </div>
      </section>
    </div>
  );
}
