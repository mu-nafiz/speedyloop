"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { ModernSelect } from "@/components/site/ModernSelect";
import { GlowButton } from "@/components/site/GlowButton";

const SERVICE_OPTIONS = [
  {
    value: "Custom Web Development",
    label: "Custom Web Development",
    description: "Next.js / React websites & custom web applications",
  },
  {
    value: "WordPress Website",
    label: "WordPress Website",
    description: "Business, corporate, landing-page & WooCommerce sites",
  },
  {
    value: "Website Redesign",
    label: "Website Redesign",
    description: "Modern UI/UX overhaul, mobile speed & SEO preservation",
  },
  {
    value: "SEO Services",
    label: "SEO Services",
    description: "Technical SEO, on-page structure & search foundations",
  },
  {
    value: "Not Sure Yet",
    label: "Not Sure Yet",
    description: "Help me choose the right approach after reviewing my goals",
  },
];

const PLATFORM_OPTIONS = [
  { value: "", label: "Not sure — recommend one" },
  { value: "WordPress", label: "WordPress" },
  { value: "Custom Next.js / React", label: "Custom Next.js / React" },
];

const TIMELINE_OPTIONS = [
  { value: "", label: "Flexible" },
  { value: "As soon as practical", label: "As soon as practical" },
  { value: "Within 2–4 weeks", label: "Within 2–4 weeks" },
  { value: "Within 1–3 months", label: "Within 1–3 months" },
];

const BUDGET_OPTIONS = [
  { value: "", label: "Prefer not to specify" },
  { value: "Under $500", label: "Under $500" },
  { value: "$500 – $1,500", label: "$500 – $1,500" },
  { value: "$1,500 – $4,000", label: "$1,500 – $4,000" },
  { value: "$4,000+", label: "$4,000+" },
];

export function ContactForm({ initialTemplate }: { initialTemplate?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [projectType, setProjectType] = useState(
    initialTemplate ? "Not Sure Yet" : SERVICE_OPTIONS[0].value
  );
  const [preferredPlatform, setPreferredPlatform] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState(
    initialTemplate
      ? `Hi KodexCanvas, I would like to inquire about "${initialTemplate}".`
      : ""
  );
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company: company || null,
          website: website || null,
          project_type: projectType,
          preferred_platform: preferredPlatform || null,
          budget: budget || null,
          timeline: timeline || null,
          message,
          consent,
          honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(
          data.error ||
            "We couldn't send your inquiry. Please check the required fields and try again."
        );
      } else {
        setSubmitted(true);
      }
    } catch {
      setError(
        "We couldn't send your inquiry. Please try again or contact us directly by email."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-blue" />
        <h2 className="mt-4 text-xl font-bold text-ink">
          Thanks for reaching out.
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Your project inquiry has been submitted. We&apos;ll review the details
          and contact you using{" "}
          <span className="font-medium text-ink">{email}</span>.
        </p>
        <p className="mt-2 text-xs text-muted">
          <strong>Next step:</strong> Keep an eye on your inbox. If you need to
          add information, you can reply to our follow-up.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setWebsite("");
            setPreferredPlatform("");
            setBudget("");
            setTimeline("");
            setMessage("");
            setConsent(false);
          }}
          className="mt-6 rounded-md border border-border bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
        >
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <h2 className="text-xl font-bold text-ink">
          Tell us about your project.
        </h2>
        <p className="mt-1 text-sm text-muted">
          A little context helps us understand what you need and whether
          we&apos;re the right fit.
        </p>
      </div>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_fax">Fax</label>
        <input
          id="company_fax"
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-ink">
            Your name <span className="text-blue">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Work email <span className="text-blue">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-ink">
            Company / brand{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or brand name"
            className="mt-1.5 w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="website" className="block text-sm font-semibold text-ink">
            Current website{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id="website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://example.com"
            className="mt-1.5 w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="project_type"
            className="block text-sm font-semibold text-ink"
          >
            What do you need? <span className="text-blue">*</span>
          </label>
          <ModernSelect
            id="project_type"
            value={projectType}
            onChange={setProjectType}
            options={SERVICE_OPTIONS}
            className="mt-1.5"
          />
        </div>

        <div>
          <label
            htmlFor="preferred_platform"
            className="block text-sm font-semibold text-ink"
          >
            Preferred platform{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <ModernSelect
            id="preferred_platform"
            value={preferredPlatform}
            onChange={setPreferredPlatform}
            options={PLATFORM_OPTIONS}
            placeholder="Not sure — recommend one"
            className="mt-1.5"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="budget" className="block text-sm font-semibold text-ink">
            Estimated budget{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <ModernSelect
            id="budget"
            value={budget}
            onChange={setBudget}
            options={BUDGET_OPTIONS}
            placeholder="Prefer not to specify"
            className="mt-1.5"
          />
          <p className="mt-1 text-[11px] text-muted">
            Leave blank if you&apos;re still exploring scope.
          </p>
        </div>

        <div>
          <label htmlFor="timeline" className="block text-sm font-semibold text-ink">
            Ideal timeline{" "}
            <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <ModernSelect
            id="timeline"
            value={timeline}
            onChange={setTimeline}
            options={TIMELINE_OPTIONS}
            placeholder="Flexible"
            className="mt-1.5"
          />
        </div>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Project details <span className="text-blue">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your business, what you want your website to do, the pages or features you have in mind, and any current challenges. If you have reference websites, include their links."
          className="mt-1.5 w-full rounded-xl border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="consent"
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-border text-blue focus:ring-blue"
        />
        <label htmlFor="consent" className="text-xs leading-relaxed text-muted">
          I agree that KodexCanvas may use the information I provide to review
          and respond to this project inquiry, as explained in the{" "}
          <a href="/privacy-policy" className="text-ink underline">
            Privacy Policy
          </a>
          .
        </label>
      </div>

      <GlowButton
        type="submit"
        disabled={submitting}
        icon={
          submitting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Send className="h-4 w-4" />
          )
        }
      >
        {submitting ? "Sending..." : "Send Project Inquiry"}
      </GlowButton>
    </form>
  );
}
