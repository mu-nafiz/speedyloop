"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { ModernSelect } from "@/components/site/ModernSelect";
import { GlowButton } from "@/components/site/GlowButton";

const PROJECT_TYPE_OPTIONS = [
  {
    value: "AI Automation",
    label: "AI Automation",
    description: "Inbox triage, document extraction & structured routing",
  },
  {
    value: "AI Agents",
    label: "AI Agents",
    description: "Bounded internal assistants grounded in your SOPs",
  },
  {
    value: "Business Process Automation",
    label: "Business Process Automation",
    description: "Cross-tool syncs, webhooks & deterministic workflows",
  },
  {
    value: "Website Design & Development",
    label: "Website Design & Development (Next.js / WordPress)",
    description: "Custom React/Next.js web apps or WordPress websites",
  },
  {
    value: "Template Purchase / Setup",
    label: "Template Purchase / Custom Setup",
    description: "Buy or customize a Website, AI Agent, or Automation template",
  },
  {
    value: "Workflow Audit / Research",
    label: "Workflow Audit / Research",
    description: "Map bottlenecks and evaluate automation feasibility",
  },
  {
    value: "General Inquiry",
    label: "General Inquiry",
    description: "Other operational or collaboration questions",
  },
];

export function ContactForm({ initialTemplate }: { initialTemplate?: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [projectType, setProjectType] = useState(
    initialTemplate
      ? "Template Purchase / Setup"
      : PROJECT_TYPE_OPTIONS[0].value
  );
  const [message, setMessage] = useState(
    initialTemplate
      ? `Hi SpeedyLoop, I would like to purchase / inquire about the template: "${initialTemplate}".`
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
          message,
          consent,
          honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit inquiry. Please check your inputs.");
      } else {
        setSubmitted(true);
      }
    } catch {
      setError("Network error while sending your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-xl border border-border bg-surface p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-blue" />
        <h2 className="mt-4 text-xl font-bold text-ink">Message received</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Thank you for reaching out. We&apos;ve recorded your inquiry and will
          respond to <span className="font-medium text-ink">{email}</span>{" "}
          shortly.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setEmail("");
            setCompany("");
            setWebsite("");
            setMessage("");
            setConsent(false);
          }}
          className="mt-6 rounded-md border border-border bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Honeypot for spam bots */}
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
            Name <span className="text-blue">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink">
            Work Email <span className="text-blue">*</span>
          </label>
          <input
            id="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-sm font-semibold text-ink">
            Company <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company or team name"
            className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="website" className="block text-sm font-semibold text-ink">
            Website <span className="text-xs font-normal text-muted">(optional)</span>
          </label>
          <input
            id="website"
            type="url"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            placeholder="https://example.com"
            className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="project_type" className="block text-sm font-semibold text-ink">
          Area of Interest <span className="text-blue">*</span>
        </label>
        <ModernSelect
          id="project_type"
          value={projectType}
          onChange={setProjectType}
          options={PROJECT_TYPE_OPTIONS}
          className="mt-1.5"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-ink">
          Workflow & Problem Description <span className="text-blue">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe the repetitive process, tools involved, and what an ideal outcome looks like..."
          className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-blue focus:outline-none"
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
          I agree to SpeedyLoop storing and processing this inquiry solely to
          respond to my request, as described in the{" "}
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
        {submitting ? "Sending..." : "Send Inquiry"}
      </GlowButton>
    </form>
  );
}
