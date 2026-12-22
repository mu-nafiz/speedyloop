import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms governing the use of the KodexCanvas website.",
};

export default function TermsPage() {
  return (
    <div className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Terms of Use
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-ink/85">
          <p>
            The content published on KodexCanvas—including prototypes, templates,
            case studies, and articles—is provided for informational purposes. Unless
            explicitly stated in a separate written agreement, no material on this
            site constitutes a binding service guarantee.
          </p>
          <p>
            Project engagements are governed by separate written statements of
            work agreed upon by both parties.
          </p>
        </div>
      </div>
    </div>
  );
}
