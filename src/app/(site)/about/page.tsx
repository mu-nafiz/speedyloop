import type { Metadata } from "next";
import {
  CheckCircle2,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  Users,
} from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "SpeedyLoop is an AI automation and business process engineering studio focused on practical, verifiable operational systems.",
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Problem before technology",
    description:
      "We study how work actually moves through a team—including messy inputs and exceptions—before choosing any model or framework.",
  },
  {
    icon: ShieldCheck,
    title: "Honest labeling",
    description:
      "Internal builds, prototypes, and research experiments are labeled clearly as what they are. We never fabricate client metrics or endorsements.",
  },
  {
    icon: Users,
    title: "Human control by default",
    description:
      "Automation should reduce repetitive effort while keeping operators informed, able to review uncertain cases, and able to override decisions.",
  },
  {
    icon: Cpu,
    title: "Maintainable engineering",
    description:
      "Typed schemas, clear logs, and deterministic fallbacks ensure systems stay reliable long after the initial build.",
  },
];

const METHODOLOGY = [
  {
    step: "01",
    title: "Workflow Discovery & Audit",
    detail:
      "We interview operators, review sample inputs, and identify where manual copy-paste, triage delays, or fragmented spreadsheets slow down execution.",
  },
  {
    step: "02",
    title: "Deterministic vs. AI Boundary Mapping",
    detail:
      "Not every step needs an LLM. We isolate exact business rules for deterministic code and use AI strictly where unstructured text or classification is needed.",
  },
  {
    step: "03",
    title: "Schema-First Implementation",
    detail:
      "Inputs and outputs are validated against strict schemas, with idempotent webhooks, retries, and clean exception queues.",
  },
  {
    step: "04",
    title: "Edge-Case Testing & Human Checkpoints",
    detail:
      "Before anything goes live, we test against incomplete submissions, duplicate events, and ambiguous cases—ensuring uncertain items route to human review.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
            About SpeedyLoop
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Build practical solutions around real business problems.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            SpeedyLoop focuses on AI Automation, bounded AI Agents, and Business
            Process Automation for founders, operators, and growing teams who want
            dependable operational leverage rather than hype.
          </p>
        </div>
      </section>

      {/* Who We Help & Approach */}
      <section className="border-b border-border py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
                <Layers className="h-3.5 w-3.5" />
                Why SpeedyLoop Exists
              </div>
              <h2 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
                Closing the gap between AI demos and daily operations
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-ink/85 lg:col-span-7">
              <p>
                Many small and medium-sized teams know they spend too much time
                moving data between inboxes, intake forms, spreadsheets, and
                internal trackers. Yet off-the-shelf automation templates often
                fail as soon as real-world inputs get messy.
              </p>
              <p>
                SpeedyLoop was created to approach operational automation like
                software engineering: start with real workflow research, design
                around failure modes, keep humans in the loop where judgment
                matters, and build systems that are easy to inspect and maintain.
              </p>
              <ul className="space-y-2.5 pt-2">
                {[
                  "Focused on AI Automation, AI Agents, and Business Process Automation",
                  "Designed for founders, operators, and lean service or ops teams",
                  "Transparent about prototypes, experiments, and system limitations",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Methodology */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Our Research-Led Methodology
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
              Every build follows a structured progression so nothing goes into
              production untested.
            </p>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {METHODOLOGY.map((m) => (
                <div
                  key={m.step}
                  className="rounded-2xl border border-border bg-paper p-6"
                >
                  <span className="font-mono text-xs font-semibold text-blue">
                    STEP {m.step}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-ink">{m.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {m.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Operating Principles */}
      <section className="py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Operating Principles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {PRINCIPLES.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-border bg-paper p-6"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-blue">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-lg font-bold text-ink">{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {p.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-14 rounded-2xl border border-border bg-dark-surface p-8 text-white sm:p-10">
              <h2 className="text-2xl font-bold">
                Want to collaborate or test an idea?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
                Whether you have a clear operational bottleneck or want to explore
                whether an AI workflow makes sense for your team, we&apos;d be glad
                to talk.
              </p>
              <div className="mt-6">
                <GlowButton href="/contact">Get in Touch</GlowButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
