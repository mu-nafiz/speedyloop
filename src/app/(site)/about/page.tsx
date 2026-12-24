import type { Metadata } from "next";
import {
  CheckCircle2,
  Code2,
  Compass,
  Github,
  Handshake,
  Layers,
  Linkedin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const metadata: Metadata = {
  title: "About KodexCanvas | Thoughtful Web Design & Development",
  description:
    "Learn how KodexCanvas combines thoughtful design, practical technology choices, and reliable development to build better digital experiences.",
  alternates: { canonical: "/about" },
};

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Goals before technology",
    description:
      "We understand the problem before recommending a platform or framework.",
  },
  {
    icon: ShieldCheck,
    title: "Honest scope",
    description:
      "We define what is included, what is not, and what depends on additional requirements.",
  },
  {
    icon: Sparkles,
    title: "Quality in the details",
    description:
      "Responsive behavior, accessibility basics, performance, and content clarity matter.",
  },
  {
    icon: Code2,
    title: "Maintainable by design",
    description:
      "We aim to deliver a website the client can understand, manage, and build on.",
  },
  {
    icon: Handshake,
    title: "Transparent collaboration",
    description:
      "We communicate decisions, dependencies, feedback rounds, and delivery expectations.",
  },
  {
    icon: CheckCircle2,
    title: "No empty promises",
    description:
      "We do not guarantee rankings, business results, or timelines that the project scope cannot support.",
  },
];

const METHODOLOGY = [
  {
    step: "01",
    title: "Discover",
    detail:
      "We learn about your business, audience, goals, and the challenges behind the project.",
  },
  {
    step: "02",
    title: "Plan",
    detail:
      "We define the platform, page structure, deliverables, responsibilities, and timeline.",
  },
  {
    step: "03",
    title: "Design",
    detail:
      "We shape the visual system and user experience around your brand and visitors.",
  },
  {
    step: "04",
    title: "Build",
    detail:
      "We develop the agreed solution with maintainability and responsive behavior in mind.",
  },
  {
    step: "05",
    title: "Validate",
    detail:
      "We test important journeys, layouts, forms, and technical requirements.",
  },
  {
    step: "06",
    title: "Launch & Handover",
    detail:
      "We prepare the website for launch and explain the agreed editing and support process.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-paper">
      {/* Hero */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
            About KodexCanvas
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Thoughtful design. Reliable development. Digital work with a
            purpose.
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted sm:text-xl">
            KodexCanvas is a web design and development agency helping
            businesses create, improve, and grow their digital presence through
            custom web development, WordPress, website redesign, and SEO.
          </p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/85">
            We believe a website should do more than look impressive. It should
            make your business easier to understand, easier to trust, and easier
            to engage with.
          </p>
        </div>
      </section>

      {/* Kodex + Canvas */}
      <section className="border-b border-border py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue uppercase">
                <Layers className="h-3.5 w-3.5" />
                Kodex + Canvas
              </div>
              <h2 className="mt-4 text-2xl font-bold text-ink sm:text-3xl">
                Where engineering meets creative thinking.
              </h2>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-ink/85 lg:col-span-7">
              <p>
                &ldquo;Kodex&rdquo; represents structure, logic, and the
                discipline behind well-built technology. &ldquo;Canvas&rdquo;
                represents creativity, visual expression, and the space to shape
                ideas.
              </p>
              <p>
                Together, KodexCanvas reflects how we approach digital work:
                thoughtful design supported by purposeful engineering.
              </p>
              <div className="pt-2">
                <h3 className="text-sm font-bold tracking-wider text-ink uppercase">
                  The right digital foundation for your business
                </h3>
                <ul className="mt-3 space-y-2.5">
                  {[
                    "Custom Web Development — tailored websites and web application experiences for specific requirements.",
                    "WordPress Development — flexible websites that businesses can manage and update.",
                    "Website Redesign — clearer structure, improved usability, and a more relevant visual experience.",
                    "SEO Foundations — technical and on-page improvements that help search engines understand your website.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink/85">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* How We Work */}
      <section className="border-b border-border bg-surface py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Clear thinking at every stage.
            </h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {METHODOLOGY.map((m) => (
                <div
                  key={m.step}
                  className="rounded-2xl border border-border bg-paper p-6"
                >
                  <span className="font-mono text-xs font-semibold text-blue">
                    {m.step}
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

      {/* Operating Principles & Collaboration */}
      <section className="py-16 sm:py-24">
        <ScrollReveal>
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">
              Operating Principles
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {PRINCIPLES.map((p, idx) => {
                const Icon = p.icon;
                return (
                  <ScrollReveal key={p.title} delayMs={idx * 60}>
                    <SpotlightCard className="h-full rounded-2xl border border-border bg-paper p-6">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface text-blue">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-4 text-base font-bold text-ink">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {p.description}
                      </p>
                    </SpotlightCard>
                  </ScrollReveal>
                );
              })}
            </div>

            {/* Founder */}
            <div className="mt-14 grid items-center gap-8 rounded-2xl border border-border bg-paper p-6 sm:grid-cols-12 sm:p-8">
              <div className="sm:col-span-4">
                <div className="aspect-[4/5] overflow-hidden rounded-xl border border-border bg-surface">
                  <img
                    src="/Founder.png"
                    alt="Founder of KodexCanvas"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
              <div className="sm:col-span-8">
                <span className="inline-block rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue uppercase">
                  Leadership
                </span>
                <h2 className="mt-3 text-2xl font-bold text-ink">
                  Founder — KodexCanvas
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Leading design, custom Next.js/React engineering, WordPress
                  builds, and technical SEO foundations—working directly with
                  clients from discovery through launch.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href="https://github.com/mu-nafiz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glossy btn-glossy-secondary btn-glossy-sm"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/mu-nafiz/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glossy btn-glossy-secondary btn-glossy-sm"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-surface p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-ink">
                A partnership built on clear communication.
              </h2>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted">
                You bring the business context, goals, and feedback. We bring
                strategy, design, development, and a structured delivery
                process. Together, we make decisions early, review progress at
                agreed checkpoints, and keep the project moving.
              </p>
            </div>

            <div className="mt-10 rounded-2xl border border-border bg-dark-surface p-8 text-white sm:p-10">
              <h2 className="text-2xl font-bold">Have an idea worth building?</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Tell us what you want your website to achieve. We&apos;ll help
                you work out the right next step.
              </p>
              <div className="mt-6">
                <GlowButton href="/contact">Discuss Your Project</GlowButton>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
