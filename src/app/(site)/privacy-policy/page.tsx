import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How KodexCanvas collects, uses, and protects inquiry information.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Privacy Policy
        </h1>
        <p className="mt-3 text-sm text-muted">Last updated: December 2026</p>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-ink/85">
          <p>
            KodexCanvas collects only the information you voluntarily provide when
            submitting a contact inquiry (such as your name, email address,
            company name, website, and project details).
          </p>
          <h2 className="text-xl font-bold text-ink">How we use your information</h2>
          <p>
            We use inquiry information solely to respond to your message, evaluate
            potential project collaboration, and maintain internal communication
            records. We do not sell or rent your personal information to third
            parties.
          </p>
          <h2 className="text-xl font-bold text-ink">Data retention & deletion</h2>
          <p>
            You may request access to, correction of, or deletion of your inquiry
            records at any time by contacting us at{" "}
            <a href="mailto:hello@kodexcanvas.com" className="text-blue underline">
              hello@kodexcanvas.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
