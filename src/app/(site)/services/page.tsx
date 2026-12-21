import type { Metadata } from "next";
import { Bot, CheckCircle2, GitBranch, Globe, Workflow } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { WorkflowEstimator } from "@/components/site/WorkflowEstimator";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "SpeedyLoop focuses on AI Automation, bounded AI Agents, and Business Process Automation built around real operational problems.",
};

const SERVICES = [
  {
    id: "ai-automation",
    icon: Workflow,
    badge: "Pillar 01",
    title: "AI Automation",
    summary:
      "Convert unstructured inputs—emails, PDFs, intake forms, support messages—into clean, schema-validated records that route automatically.",
    outcomes: [
      "Structured data extraction enforced by strict server-side schemas",
      "Confidence thresholds that escalate uncertain cases to human operators",
      "Traceable logs linking every automated output to its original input",
    ],
    examples: [
      "Inbound email & inquiry triage and routing",
      "Document & attachment field extraction into internal trackers",
      "Automated draft generation with one-click operator approval",
    ],
    limitations:
      "AI extraction is probabilistic. We never bypass validation or route unverified outputs directly into irreversible financial or external actions.",
  },
  {
    id: "ai-agents",
    icon: Bot,
    badge: "Pillar 02",
    title: "AI Agents",
    summary:
      "Bounded, tool-using agents constrained to verified internal documentation and explicit permissions.",
    outcomes: [
      "Read-first, draft-second agent architectures",
      "Citation-backed answers grounded in your actual SOPs and records",
      "Explicit refusal behavior when information is missing or ambiguous",
    ],
    examples: [
      "Internal SOP & policy lookup assistants",
      "Support reply drafting agents with source verification",
      "Multi-step research & synthesis helpers with human sign-off",
    ],
    limitations:
      "We do not deploy unrestricted autonomous agents that take unreviewed external actions on behalf of visitors or customers.",
  },
  {
    id: "business-process-automation",
    icon: GitBranch,
    badge: "Pillar 03",
    title: "Business Process Automation",
    summary:
      "Connect fragmented spreadsheets, forms, webhooks, and operational tools using deterministic code and resilient error handling.",
    outcomes: [
      "Eliminate repetitive manual copy-paste between internal systems",
      "Idempotent webhook handling and automatic retry queues",
      "Clear exception dashboards so staff only handle true edge cases",
    ],
    examples: [
      "Order, invoice, and fulfillment status synchronization",
      "Client onboarding checklists and notification pipelines",
      "Scheduled operational reporting and data hygiene checks",
    ],
    limitations:
      "Requires API or webhook availability from connected third-party tools; legacy systems without APIs are assessed case-by-case.",
  },
  {
    id: "website-design-development",
    icon: Globe,
    badge: "Pillar 04",
    title: "Website Design & Development",
    summary:
      "Whether you need a custom-engineered Next.js / React web application or a flexible WordPress website, we build fast, responsive, and easy-to-manage sites under one roof.",
    outcomes: [
      "Custom Web App Track: Next.js, React, TypeScript, Tailwind CSS & custom CMS",
      "WordPress Track: Clean custom themes, WooCommerce / Elementor or block editor setup",
      "Mobile-first responsiveness, SEO foundations & clean lead capture",
    ],
    examples: [
      "Custom Next.js company site + private CMS dashboard",
      "Custom React web application or interactive client portal",
      "WordPress business website, landing page, or portfolio",
      "Website redesign with modern UI/UX and speed optimization",
    ],
    limitations:
      "Scope is agreed upfront between the Custom App track and WordPress track based on your budget, timeline, and maintenance preference.",
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-paper">
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
            Services
          </span>
          <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Practical systems focused on operational clarity.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            We start with the business bottleneck—not the tool. Every engagement
            combines workflow research, deterministic engineering, and targeted AI
            only where it genuinely helps.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.id} delayMs={idx * 70}>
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
                    <h2 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-muted">
                      {service.summary}
                    </p>
                    <div className="mt-6 rounded-lg border border-border bg-surface p-4">
                      <p className="text-xs font-semibold tracking-wider text-ink uppercase">
                        Honest Scope & Guardrails
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {service.limitations}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
                    <div>
                      <h3 className="text-sm font-semibold tracking-wider text-ink uppercase">
                        Expected Outcomes
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.outcomes.map((o) => (
                          <li key={o} className="flex items-start gap-2.5 text-sm text-ink/85">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                            <span>{o}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold tracking-wider text-ink uppercase">
                        Typical Builds
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {service.examples.map((ex) => (
                          <li
                            key={ex}
                            className="rounded-md border border-border bg-surface/60 px-3.5 py-2.5 text-sm text-ink/85"
                          >
                            {ex}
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
      </section>

      <section className="border-t border-border bg-surface py-16">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <WorkflowEstimator />
          </div>
        </ScrollReveal>
      </section>

      <section className="border-t border-border bg-paper py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="text-2xl font-bold text-ink">
              Not sure which approach fits your workflow?
            </h2>
            <p className="mt-2 text-sm text-muted">
              Share your current process and bottlenecks—we&apos;ll give you a straightforward assessment.
            </p>
          </div>
          <GlowButton href="/contact" className="shrink-0">
            Start a Conversation
          </GlowButton>
        </div>
      </section>
    </div>
  );
}
