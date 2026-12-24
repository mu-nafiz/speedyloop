import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Code2,
  Globe,
  Layers,
  MessageCircle,
  Palette,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  getCategories,
  getPublishedPosts,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/data/store";
import { formatDate } from "@/lib/utils";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { FaqAccordion, type FaqItem } from "@/components/site/FaqAccordion";
import KodexWorkbench from "@/components/home/KodexWorkbench";

export const metadata: Metadata = {
  title: "KodexCanvas | Web Design, Development & SEO",
  description:
    "Build a website that works as hard as your business. KodexCanvas designs and develops custom Next.js websites, WordPress websites, redesigns, and SEO foundations.",
  alternates: { canonical: "/" },
};

export const dynamic = "force-dynamic";

const VALUE_POINTS = [
  {
    title: "Make the value clear",
    description:
      "Communicate what you do, who you help, and why it matters within seconds.",
  },
  {
    title: "Create a better experience",
    description:
      "Make every page easy to navigate and comfortable to read across desktop and mobile.",
  },
  {
    title: "Build for what comes next",
    description:
      "Choose a platform and structure that can support your next stage without constant rework.",
  },
];

const SERVICE_PILLARS = [
  {
    id: "custom-web-development",
    href: "/services/custom-web-development",
    cta: "Explore Custom Development",
    title: "Custom Web Development",
    description:
      "Purpose-built websites and web applications using Next.js and React for experiences that need more flexibility, custom functionality, or integrations.",
    icon: Code2,
    accent: "bg-blue-soft text-blue",
  },
  {
    id: "wordpress-development",
    href: "/services/wordpress-development",
    cta: "Explore WordPress Development",
    title: "WordPress Development",
    description:
      "Manageable, professionally designed WordPress websites for businesses that need flexibility and control over everyday content.",
    icon: Globe,
    accent: "bg-ink text-paper",
  },
  {
    id: "website-redesign",
    href: "/services/website-redesign",
    cta: "Explore Website Redesign",
    title: "Website Redesign",
    description:
      "Turn an outdated or underperforming website into a clearer, more usable experience — while planning carefully for content and search visibility.",
    icon: Palette,
    accent: "bg-yellow/25 text-ink",
  },
  {
    id: "seo",
    href: "/services/seo",
    cta: "Explore SEO Services",
    title: "SEO Services",
    description:
      "Build a stronger search foundation with technical improvements, on-page optimization, and a website structure search engines can understand.",
    icon: Search,
    accent: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
];

const DELIVERY_DAYS = [
  {
    day: "Day 1 — Align",
    detail: "Confirm goals, pages, content, references, and project scope.",
  },
  {
    day: "Day 2 — Design",
    detail: "Shape the visual direction and page structure.",
  },
  {
    day: "Days 3–4 — Build",
    detail: "Develop responsive pages and configure agreed functionality.",
  },
  {
    day: "Day 5 — Review & Launch",
    detail: "Complete checks, apply agreed final revisions, and prepare launch.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "We learn about your business, audience, goals, and the problem your website needs to solve.",
  },
  {
    step: "02",
    title: "Plan",
    description:
      "We define the scope, platform, page structure, content needs, and delivery milestones.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We create a clear visual direction and user experience aligned with your brand.",
  },
  {
    step: "04",
    title: "Build",
    description:
      "We develop the website, configure the agreed features, and keep the implementation maintainable.",
  },
  {
    step: "05",
    title: "Validate",
    description:
      "We review responsive layouts, key interactions, forms, content, and technical basics.",
  },
  {
    step: "06",
    title: "Launch & Handover",
    description:
      "We prepare the website for launch and explain how to manage and maintain it.",
  },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: "How quickly can you build my website?",
    answer:
      "Eligible standard business websites can be delivered in as little as 4–5 days when scope, content, assets, and feedback are ready. More complex websites and custom applications require a tailored timeline.",
  },
  {
    question: "Should I choose WordPress or custom Next.js development?",
    answer:
      "It depends on your requirements. WordPress is often suitable for content-managed business websites. Custom Next.js/React is better suited to projects that need tailored application behavior, interfaces, or integrations. We help you decide during discovery.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Yes. We can review the current structure, design, usability, responsiveness, and SEO considerations before recommending a redesign scope.",
  },
  {
    question: "Do you provide SEO services?",
    answer:
      "Yes. Services can include technical SEO foundations, on-page optimization, metadata, and agreed implementation. Ongoing content or link-building work must be scoped separately.",
  },
  {
    question: "Will I be able to update my website?",
    answer:
      "We plan the content-editing experience around the chosen platform. WordPress offers a familiar CMS workflow; custom projects can include an agreed content management solution where needed.",
  },
  {
    question: "Do you guarantee Google rankings?",
    answer:
      "No. We implement sound SEO practices and can measure agreed improvements, but no agency can responsibly guarantee a specific ranking.",
  },
  {
    question: "What happens after launch?",
    answer:
      "We provide the handover and support described in your project agreement. Ongoing maintenance is available only where separately agreed.",
  },
];

export default async function HomePage() {
  const [projects, posts, categories, settings] = await Promise.all([
    getPublishedProjects({ featuredOnly: true }),
    getPublishedPosts(),
    getCategories(),
    getSiteSettings(),
  ]);

  const featuredProjects = projects.slice(0, 3);
  const recentPosts = posts.slice(0, 3);
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const cleanWa = (settings.whatsapp_number || "8801540380805").replace(
    /[^\d]/g,
    ""
  );

  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.company_name,
    description: settings.description,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
    email: settings.contact_email,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
      />

      {/* Section 1 — Hero */}
      <section className="relative overflow-hidden border-b border-border bg-surface/60 py-20 sm:py-28">
        <div
          aria-hidden="true"
          className="hero-bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_60%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="hero-orb-a pointer-events-none absolute -top-24 left-1/4 h-[380px] w-[380px] rounded-full bg-blue/12 blur-[95px]"
        />
        <div
          aria-hidden="true"
          className="hero-orb-b pointer-events-none absolute top-16 right-1/5 h-[320px] w-[320px] rounded-full bg-yellow/15 blur-[95px]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-paper px-3.5 py-1 text-xs font-semibold tracking-wide text-ink uppercase">
              <span className="h-2 w-2 rounded-full bg-blue" />
              Web Design · Web Development · SEO
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-6xl sm:leading-[1.08]">
              Your Business Deserves More Than Just a Website.
            </h1>

            <p className="mt-5 text-lg font-semibold text-blue sm:text-xl">
              Launch a high-quality business website in as little as 4–5 days.
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              We design and build strategic, conversion-focused websites that
              help your business earn trust, explain its value, and turn more
              visitors into meaningful inquiries — using WordPress or custom
              Next.js development.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <GlowButton
                href="/contact"
                size="lg"
                variant="primary"
                className="w-full sm:w-auto"
              >
                Discuss Your Project
              </GlowButton>
              <GlowButton
                href="/projects"
                size="lg"
                variant="secondary"
                icon={<ArrowRight className="h-4 w-4 shrink-0" />}
                className="w-full sm:w-auto"
              >
                Explore Our Work
              </GlowButton>
            </div>

            <p className="mx-auto mt-4 max-w-xl text-xs leading-relaxed text-muted">
              Fast delivery for clearly scoped business websites. Advanced
              websites and custom applications are estimated after discovery.
            </p>
          </div>

          {/* Illustrative Studio Preview Panel */}
          <ScrollReveal delayMs={120}>
            <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-dark-surface p-6 text-white sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tracking-wider text-blue-soft uppercase">
                    Right-Fit Approach
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    WordPress for everyday content control. Custom Next.js when
                    your project needs more.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                    Every engagement starts with your requirements, budget, and
                    editing workflow—never a forced technology stack.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <ShieldCheck className="h-5 w-5 text-yellow" />
                    <p className="mt-3 text-sm font-semibold">Clear Scope</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Defined pages, platform choice, and responsibilities before
                      development begins.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <Layers className="h-5 w-5 text-blue-soft" />
                    <p className="mt-3 text-sm font-semibold">SEO-Aware Build</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/75">
                      Clean headings, mobile responsiveness, and technical
                      metadata built in from day one.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2 — Problem / Value Proposition */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
                  More Than A Digital Brochure
                </span>
                <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Your website should move your business forward.
                </h2>
              </div>
              <div className="space-y-4 text-base leading-relaxed text-ink/85 lg:col-span-7">
                <p>
                  A website should do more than look good. It should make your
                  offer easier to understand, give visitors confidence, and guide
                  them toward the next step.
                </p>
                <p>
                  KodexCanvas brings strategy, thoughtful design, and reliable
                  development together to create websites built around real
                  business needs.
                </p>
                <div className="grid gap-4 pt-4 sm:grid-cols-3">
                  {VALUE_POINTS.map((vp) => (
                    <div
                      key={vp.title}
                      className="rounded-xl border border-border bg-paper p-4"
                    >
                      <h3 className="text-sm font-bold text-ink">{vp.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {vp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 3 — Services (4 Pillars) */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted uppercase">
                  What We Do
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  The right digital solution for your next move.
                </h2>
                <p className="mt-3 text-base text-muted">
                  From a new business website to a custom digital platform, we
                  help you choose the right approach and build it with care.
                </p>
              </div>
              <Link
                href="/services"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
              >
                View all services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICE_PILLARS.map((pillar, idx) => {
                const Icon = pillar.icon;
                return (
                  <ScrollReveal key={pillar.id} delayMs={idx * 65}>
                    <SpotlightCard className="flex h-full flex-col justify-between rounded-2xl border border-border bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg">
                      <div>
                        <div
                          className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${pillar.accent}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <h3 className="mt-5 text-xl font-bold text-ink">
                          {pillar.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {pillar.description}
                        </p>
                      </div>
                      <div className="mt-7 border-t border-border pt-4">
                        <Link
                          href={pillar.href}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-blue"
                        >
                          {pillar.cta}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </SpotlightCard>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 4 — Platform Decision */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
                The Right Fit, Not The Trend
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                WordPress or custom development? We help you choose.
              </h2>
              <p className="mt-3 text-base text-muted">
                Not every business needs a custom application. And not every
                project belongs in a page builder. We recommend the platform
                that fits your goals, functionality, content workflow, and
                long-term plans.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-border bg-paper p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-surface px-3 py-1 text-xs font-semibold text-ink">
                  <Globe className="h-3.5 w-3.5 text-blue" />
                  WordPress Development
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  WordPress is often a strong fit when:
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "You need a business or corporate website.",
                    "Your team wants to update pages and content easily.",
                    "The project fits a proven CMS workflow.",
                    "You want to launch with a practical, maintainable setup.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-border bg-paper p-7">
                <div className="inline-flex items-center gap-2 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
                  <Code2 className="h-3.5 w-3.5" />
                  Custom Next.js / React
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">
                  Custom Next.js / React is often a strong fit when:
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink/85">
                  {[
                    "Your project needs custom user experiences or application workflows.",
                    "You need tailored integrations or interactive functionality.",
                    "Your product requirements go beyond a conventional CMS website.",
                    "You need a custom architecture planned around specific requirements.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-10">
              <KodexWorkbench
                accent="#176BFF"
                siteName="Client Business"
                defaultTheme="light"
              />
            </div>

            <div className="mt-8">
              <GlowButton href="/contact" size="md">
                Not Sure Which Platform Fits? Let&apos;s Talk.
              </GlowButton>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 5 — Delivery Promise (Qualified 4–5 Day Standard Website Workflow) */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted uppercase">
                <CalendarCheck className="h-3.5 w-3.5 text-blue" />
                Built With A Clear Plan
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Move from idea to launch — without unnecessary delays.
              </h2>
              <p className="mt-3 text-base text-muted">
                A focused business website does not need an endless production
                cycle. With an agreed scope, prepared content, and timely
                feedback, eligible standard business websites can be delivered
                in as little as 4–5 days.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERY_DAYS.map((item) => (
                <div
                  key={item.day}
                  className="rounded-2xl border border-border bg-surface/60 p-6"
                >
                  <p className="text-sm font-bold text-blue">{item.day}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/85">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 rounded-xl border border-border bg-surface px-5 py-3.5 text-xs leading-relaxed text-muted">
              <strong>Qualification note:</strong> This is an indicative workflow
              for eligible, clearly scoped standard websites. Content delays,
              complex functionality, integrations, custom applications, and
              additional revision rounds can extend the timeline. Final delivery
              dates are confirmed in the project agreement.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 6 — Selected Work (CMS Dynamic or Honest Alternative) */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
                  Selected Work
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Thoughtful work, built for real-world needs.
                </h2>
                <p className="mt-2 text-sm text-muted">
                  Independent concepts and studio builds are clearly labeled to
                  distinguish them from commissioned client work.
                </p>
              </div>
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
              >
                View All Projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-border bg-paper p-8 sm:p-10">
                <h3 className="text-xl font-bold text-ink">
                  We&apos;re preparing our first public case studies.
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                  Every project deserves a clear explanation of the problem,
                  decisions, and work behind the final result. In the meantime,
                  explore how we approach website strategy, design, and launch.
                </p>
                <div className="mt-6">
                  <GlowButton href="/contact" size="sm">
                    Discuss Your Project
                  </GlowButton>
                </div>
              </div>
            ) : (
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project, idx) => (
                  <ScrollReveal key={project.id} delayMs={idx * 70}>
                    <SpotlightCard className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg">
                      <Link href={`/projects/${project.slug}`} className="flex h-full flex-col">
                        <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                          <img
                            src={project.cover_image_url || "/og-image.png"}
                            alt={project.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col justify-between p-6">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-xs font-semibold text-blue">
                                {project.project_type}
                              </span>
                              {project.category_ids[0] &&
                                categoryMap.get(project.category_ids[0]) && (
                                  <span className="text-xs font-medium text-muted">
                                    {categoryMap.get(project.category_ids[0])}
                                  </span>
                                )}
                            </div>
                            <h3 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                              {project.title}
                            </h3>
                            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                              {project.excerpt}
                            </p>
                          </div>
                          <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-blue">
                            View Case Study
                            <ArrowRight className="h-4 w-4" />
                          </div>
                        </div>
                      </Link>
                    </SpotlightCard>
                  </ScrollReveal>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* Section 7 — Process */}
      <section className="bg-dark-surface py-20 text-white sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80 uppercase">
                How We Work
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                A clear process. No unnecessary complexity.
              </h2>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
                >
                  <span className="font-mono text-xs font-semibold text-yellow">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 8 — SEO Foundation */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 rounded-2xl border border-border bg-surface p-8 sm:p-12 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
                  Ready For Discovery
                </span>
                <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                  A better website starts with a stronger foundation.
                </h2>
                <p className="mt-4 text-base leading-relaxed text-ink/85">
                  We consider search visibility from the beginning — with clear
                  page structure, meaningful metadata, crawlable content,
                  responsive layouts, and technical SEO essentials.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  SEO performance depends on competition, content quality,
                  website history, and ongoing work. We focus on sound
                  implementation and transparent measurement, not ranking
                  guarantees.
                </p>
              </div>
              <div className="lg:col-span-4 lg:text-right">
                <GlowButton href="/services/seo" size="md">
                  Explore SEO Services
                </GlowButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Selected Insights */}
      {recentPosts.length > 0 && (
        <section className="border-b border-border bg-paper py-20 sm:py-24">
          <ScrollReveal>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted uppercase">
                    Insights
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Better websites start with better decisions.
                  </h2>
                </div>
                <Link
                  href="/insights"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
                >
                  Read all articles
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {recentPosts.map((post) => (
                  <Link
                    key={post.id}
                    href={`/insights/${post.slug}`}
                    className="group flex flex-col justify-between rounded-2xl border border-border bg-paper p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
                  >
                    <div>
                      <div className="flex items-center gap-3 text-xs text-muted">
                        <span>{formatDate(post.published_at)}</span>
                        <span>·</span>
                        <span>{post.reading_time_minutes} min read</span>
                      </div>
                      <h3 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                        {post.title}
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-blue">
                      Read article
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* Section 9 — FAQ */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
                <Sparkles className="h-3.5 w-3.5 text-blue" />
                FAQ
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Common questions about working with KodexCanvas
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
                Clear answers on timelines, WordPress vs. custom development,
                redesigns, and SEO.
              </p>
            </div>

            <div className="mt-10">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Section 10 — Final CTA */}
      <section className="bg-blue py-16 text-white sm:py-20">
        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Have a project in mind? Let&apos;s make it work.
              </h2>
              <p className="mt-3 text-base text-white/90 sm:text-lg">
                Tell us what your business needs. We&apos;ll help you find the
                right platform, define a practical scope, and plan the next step.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <GlowButton
                href="/contact"
                size="lg"
                variant="dark"
                className="shrink-0"
              >
                Discuss Your Project
              </GlowButton>
              <a
                href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                  "Hi KodexCanvas, I would like to discuss a website or SEO project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glossy btn-glossy-secondary btn-glossy-lg shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                Contact via WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
