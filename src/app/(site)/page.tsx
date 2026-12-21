import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  GitBranch,
  Globe,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Workflow,
  XCircle,
} from "lucide-react";
import {
  getCategories,
  getPublishedPosts,
  getPublishedProjects,
  getPublishedTemplates,
  getSiteSettings,
} from "@/lib/data/store";
import { formatDate } from "@/lib/utils";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { FaqAccordion, type FaqItem } from "@/components/site/FaqAccordion";
import { WorkflowEstimator } from "@/components/site/WorkflowEstimator";

export const dynamic = "force-dynamic";

const SERVICE_PILLARS = [
  {
    id: "ai-automation",
    title: "AI Automation",
    description:
      "Turn unstructured emails, documents, and intake requests into validated, structured data connected to your existing tools.",
    outcomes: [
      "Schema-validated extraction instead of fragile copy-paste",
      "Confidence routing with human review for edge cases",
      "Full traceability from source input to action",
    ],
    icon: Workflow,
    accent: "bg-blue-soft text-blue",
  },
  {
    id: "ai-agents",
    title: "AI Agents",
    description:
      "Bounded, tool-using agents designed around narrow permissions, verified internal knowledge, and explicit approval gates.",
    outcomes: [
      "Read-first, draft-second operational workflows",
      "Citation-backed answers grounded in your SOPs",
      "Strict tool schemas and no silent external writes",
    ],
    icon: Bot,
    accent: "bg-ink text-paper",
  },
  {
    id: "business-process-automation",
    title: "Business Process Automation",
    description:
      "Map and connect fragmented operational steps across forms, spreadsheets, CRMs, and webhooks with deterministic reliability.",
    outcomes: [
      "Deterministic code where exact rules apply",
      "Idempotent syncs, retries, and clear exception queues",
      "Reduced manual handoffs across team tools",
    ],
    icon: GitBranch,
    accent: "bg-yellow/25 text-ink",
  },
  {
    id: "website-design-development",
    title: "Website Design & Development",
    description:
      "Modern, responsive websites built to fit your needs—choose between custom Next.js / React web applications or tailored WordPress sites.",
    outcomes: [
      "Custom Web Apps: Next.js, React, TypeScript & custom CMS",
      "WordPress Track: Custom themes, speed & easy content editing",
      "Mobile-first UI/UX, SEO structure & conversion-focused flows",
    ],
    icon: Globe,
    accent: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Research",
    description:
      "Study the real workflow, edge cases, failure modes, and where staff actually lose time.",
  },
  {
    step: "02",
    title: "Map",
    description:
      "Separate deterministic rules from steps that genuinely require AI judgment or human approval.",
  },
  {
    step: "03",
    title: "Build",
    description:
      "Implement typed integrations, schema validation, and clean operator interfaces.",
  },
  {
    step: "04",
    title: "Test",
    description:
      "Evaluate against real messy inputs, duplicate events, and missing fields before launch.",
  },
  {
    step: "05",
    title: "Improve",
    description:
      "Monitor exceptions and refine thresholds based on observed operational behavior.",
  },
];

const COMPARISON_ROWS = [
  {
    typical: "Fragile no-code chains that break silently on missing fields",
    speedyloop: "Schema-validated payloads with explicit exception queues",
  },
  {
    typical: "Unbounded AI agents with direct write access to live systems",
    speedyloop: "Read-first, draft-second agents with human approval checkpoints",
  },
  {
    typical: "AI forced into steps where simple code is faster and exact",
    speedyloop: "Deterministic rules first; AI reserved for unstructured inputs",
  },
  {
    typical: "Black-box outputs with no trace of why a decision happened",
    speedyloop: "Full audit trail linking source inputs to routed actions",
  },
];

const HOME_FAQS: FaqItem[] = [
  {
    question: "What types of work does SpeedyLoop focus on right now?",
    answer:
      "SpeedyLoop focuses on three core areas: AI Automation (turning unstructured emails, forms, and documents into structured workflows), bounded AI Agents (internal assistants grounded in verified SOPs), and Business Process Automation (connecting tools reliably with deterministic code and exception handling).",
  },
  {
    question: "How do you prevent AI hallucinations or silent automation errors?",
    answer:
      "We never rely on raw, unvalidated model outputs for operational actions. Every AI step is wrapped in strict schema validation, confidence checks, and human-in-the-loop review queues for ambiguous or high-impact cases. Where exact logic works, we use deterministic code instead of AI.",
  },
  {
    question: "Do we need to replace our existing tools to work with you?",
    answer:
      "No. Our systems are designed to sit cleanly between the tools your team already uses—such as email inboxes, web forms, spreadsheets, CRMs, or databases—eliminating manual copy-paste and reconciliation without forcing a disruptive migration.",
  },
  {
    question: "How does a typical project start?",
    answer:
      "We start with a discovery conversation and workflow research. Before writing production code, we map your current process, identify edge cases and failure modes, and define clear boundaries for what should be automated versus reviewed by your team.",
  },
  {
    question: "Are the projects listed on the site live client deployments?",
    answer:
      "We label every project honestly—whether it is an internal build, a prototype, a research experiment, or a client engagement. We never invent client logos, testimonials, or fabricated ROI numbers.",
  },
];

export default async function HomePage() {
  const [projects, posts, templates, categories, settings] = await Promise.all([
    getPublishedProjects({ featuredOnly: true }),
    getPublishedPosts(),
    getPublishedTemplates({ featuredOnly: true }),
    getCategories(),
    getSiteSettings(),
  ]);

  const featuredProjects = projects.slice(0, 3);
  const featuredTemplates = templates.slice(0, 3);
  const recentPosts = posts.slice(0, 3);
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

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

      {/* 1. Hero with Animated Background */}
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
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-semibold tracking-wide text-ink uppercase">
              <span className="h-2 w-2 rounded-full bg-blue" />
              AI Automation · AI Agents · Process Systems
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-ink sm:text-6xl sm:leading-[1.08]">
              Practical automation built around real business workflows.
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
              SpeedyLoop researches operational bottlenecks and designs reliable
              AI automation, bounded AI agents, and business process systems that
              reduce repetitive work without sacrificing control.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
              <GlowButton href="/contact" size="lg" variant="primary" className="w-full sm:w-auto">
                Discuss a Workflow
              </GlowButton>
              <GlowButton
                href="/projects"
                size="lg"
                variant="secondary"
                icon={<ArrowRight className="h-4 w-4 shrink-0" />}
                className="w-full sm:w-auto"
              >
                Explore Projects
              </GlowButton>
            </div>
          </div>

          {/* Wide Hero Visual Panel */}
          <ScrollReveal delayMs={120}>
            <div className="mt-16 overflow-hidden rounded-2xl border border-border bg-dark-surface p-6 text-white sm:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tracking-wider text-blue-soft uppercase">
                    Engineering Principle
                  </p>
                  <h2 className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">
                    Deterministic code where rules are exact. AI where inputs are
                    unstructured.
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                    Every SpeedyLoop system is designed with strict schema
                    validation, auditability, and human-in-the-loop checkpoints—so
                    teams can trust what runs in production.
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <ShieldCheck className="h-5 w-5 text-yellow" />
                    <p className="mt-3 text-sm font-semibold">Bounded Permissions</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      Agents operate within typed read/draft tools and explicit
                      approval gates.
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-5">
                    <Layers className="h-5 w-5 text-blue-soft" />
                    <p className="mt-3 text-sm font-semibold">Exception Visibility</p>
                    <p className="mt-1 text-xs leading-relaxed text-white/70">
                      Ambiguous inputs and failed webhooks surface clearly instead
                      of failing silently.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 2. Problem / Approach Split */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
                The Problem We Solve
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Most teams don&apos;t need flashy AI demos. They need fewer manual
                handoffs.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-ink/85 lg:col-span-7">
              <p>
                Growing operations often run on scattered inboxes, spreadsheets,
                and repetitive copy-paste between tools. Generic automation
                templates break the moment an email is incomplete or a customer
                formats a request differently.
              </p>
              <p>
                SpeedyLoop starts by studying your actual operational bottlenecks,
                mapping where rules are deterministic versus where language
                understanding helps, and building maintainable systems your team
                can inspect and control.
              </p>
              <div className="pt-2">
                <GlowButton
                  href="/about"
                  size="sm"
                  variant="secondary"
                  icon={<ArrowRight className="h-3.5 w-3.5" />}
                >
                  How SpeedyLoop Operates
                </GlowButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 3. Service Pillars */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
                  Core Capabilities
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Focused on four practical pillars
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
              >
                View all service details
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {SERVICE_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.id}
                    className="flex flex-col justify-between rounded-2xl border border-border bg-paper p-7 transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
                  >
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
                      <ul className="mt-6 space-y-2.5 border-t border-border pt-5">
                        {pillar.outcomes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ink/85"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-7">
                      <Link
                        href={`/services#${pillar.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-blue"
                      >
                        Learn more
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4. Architecture & Reliability Comparison */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
                <Cpu className="h-3.5 w-3.5 text-blue" />
                System Design Philosophy
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Built for edge cases, not just happy-path demos
              </h2>
              <p className="mt-3 text-base text-muted">
                Real operations fail on missing fields, duplicate events, and
                ambiguous requests. Here is how we design around them.
              </p>
            </div>

            <div className="mt-10 overflow-hidden rounded-2xl border border-border bg-paper">
              <div className="grid grid-cols-1 border-b border-border bg-surface/70 px-6 py-3.5 text-xs font-semibold tracking-wider text-muted uppercase md:grid-cols-2">
                <span>Typical Fragile Automations</span>
                <span className="hidden text-blue md:block">
                  SpeedyLoop Approach
                </span>
              </div>
              <div className="divide-y divide-border">
                {COMPARISON_ROWS.map((row) => (
                  <div
                    key={row.speedyloop}
                    className="grid grid-cols-1 gap-4 px-6 py-5 md:grid-cols-2 md:gap-8"
                  >
                    <div className="flex items-start gap-2.5 text-sm text-muted">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-500/80" />
                      <span>{row.typical}</span>
                    </div>
                    <div className="flex items-start gap-2.5 text-sm font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{row.speedyloop}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 4b. Interactive Workflow Estimator */}
      <section className="border-b border-border bg-paper py-16 sm:py-20">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <WorkflowEstimator />
          </div>
        </ScrollReveal>
      </section>

      {/* 5. Featured Projects (CMS Dynamic) */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
                  Selected Work
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Projects, prototypes & research builds
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
              >
                View all projects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            {featuredProjects.length === 0 ? (
              <div className="mt-10 rounded-xl border border-border bg-surface p-10 text-center text-sm text-muted">
                Projects are published dynamically from the SpeedyLoop CMS.
              </div>
            ) : (
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredProjects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
                  >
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
                        Read case study
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </ScrollReveal>
      </section>

      {/* 5b. Featured Templates (CMS Dynamic) */}
      {featuredTemplates.length > 0 && (
        <section className="border-b border-border bg-surface py-20 sm:py-24">
          <ScrollReveal>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
                    Templates & Blueprints
                  </span>
                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                    Ready-to-use Website, AI Agent & Automation Templates
                  </h2>
                </div>
                <Link
                  href="/templates"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue hover:underline"
                >
                  Browse all templates
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featuredTemplates.map((tpl) => (
                  <Link
                    key={tpl.id}
                    href={`/templates/${tpl.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                      <img
                        src={tpl.cover_image_url || "/og-image.png"}
                        alt={tpl.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-[11px] font-semibold text-blue">
                            {tpl.template_type}
                          </span>
                          <span className="font-mono text-xs font-bold text-ink">
                            {tpl.is_free
                              ? "Free"
                              : `$${tpl.price_usd} · ৳${tpl.price_bdt.toLocaleString("en-US")}`}
                          </span>
                        </div>
                        <h3 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                          {tpl.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                          {tpl.excerpt}
                        </p>
                      </div>
                      <div className="mt-5 flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-blue">
                        View & Buy
                        <ArrowRight className="h-4 w-4" />
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </section>
      )}

      {/* 6. How We Work */}
      <section className="bg-dark-surface py-20 text-white sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-white/80">
                How We Work
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Research-first, iterative, and transparent.
              </h2>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-colors hover:border-white/25"
                >
                  <span className="font-mono text-xs font-semibold text-yellow">
                    {item.step}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 7. Selected Insights (CMS Dynamic) */}
      <section className="border-b border-border bg-paper py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-block rounded-full border border-border bg-surface px-3 py-1 text-xs font-semibold text-muted">
                  Insights & Research
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                  Notes from engineering and workflow research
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

      {/* 8. FAQ Section */}
      <section className="border-b border-border bg-surface py-20 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
                <Sparkles className="h-3.5 w-3.5 text-blue" />
                FAQ
              </span>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Common questions about working with SpeedyLoop
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm text-muted sm:text-base">
                Clear answers on our scope, reliability practices, and how we
                approach operational automation.
              </p>
            </div>

            <div className="mt-10">
              <FaqAccordion items={HOME_FAQS} />
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* 9. Contact CTA */}
      <section className="bg-blue py-16 text-white sm:py-20">
        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Have a repetitive workflow you want to untangle?
              </h2>
              <p className="mt-3 text-base text-white/90 sm:text-lg">
                {settings.availability_note}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <GlowButton href="/contact" size="lg" variant="dark" className="shrink-0">
                Start a Discovery Conversation
              </GlowButton>
              <a
                href={`https://wa.me/${(settings.whatsapp_number || "8801540380805").replace(/[^\d]/g, "")}?text=${encodeURIComponent(
                  "Hi SpeedyLoop, I would like to discuss a project."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glossy btn-glossy-secondary btn-glossy-lg shrink-0"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
