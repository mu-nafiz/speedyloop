import type { DatabaseState } from "@/types/cms";

const now = new Date().toISOString();

export const INITIAL_SEED_STATE: DatabaseState = {
  profiles: [
    {
      id: "owner-1",
      display_name: "SpeedyLoop Owner",
      email: "admin@speedyloop.com",
      role: "owner",
      created_at: now,
      updated_at: now,
    },
  ],
  categories: [
    {
      id: "cat-ai-automation",
      name: "AI Automation",
      slug: "ai-automation",
      description: "Automated workflows combining structured logic with AI extraction and classification.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-ai-agents",
      name: "AI Agents",
      slug: "ai-agents",
      description: "Tool-using agents with human-in-the-loop checkpoints and bounded permissions.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-bpa",
      name: "Business Process Automation",
      slug: "business-process-automation",
      description: "End-to-end operational process mapping, integration, and exception handling.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-web-dev",
      name: "Website Design & Development",
      slug: "website-design-development",
      description: "Custom Next.js/React web applications and tailored WordPress websites.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-research",
      name: "Research Notes",
      slug: "research-notes",
      description: "Practical engineering observations, evaluation methods, and system patterns.",
      content_type: "post",
      created_at: now,
      updated_at: now,
    },
  ],
  tags: [
    { id: "tag-triage", name: "Intake & Triage", slug: "intake-triage", created_at: now, updated_at: now },
    { id: "tag-hitl", name: "Human-in-the-Loop", slug: "human-in-the-loop", created_at: now, updated_at: now },
    { id: "tag-evals", name: "Evaluation", slug: "evaluation", created_at: now, updated_at: now },
    { id: "tag-webhooks", name: "Webhooks & APIs", slug: "webhooks-apis", created_at: now, updated_at: now },
    { id: "tag-sop", name: "SOP Mapping", slug: "sop-mapping", created_at: now, updated_at: now },
  ],
  media: [
    {
      id: "media-og-light",
      storage_path: "/og-image.png",
      public_url: "/og-image.png",
      file_name: "og-image.png",
      mime_type: "image/png",
      file_size: 42000,
      width: 1200,
      height: 630,
      alt_text: "SpeedyLoop light social preview card",
      caption: "SpeedyLoop brand preview",
      created_at: now,
      updated_at: now,
    },
    {
      id: "media-og-dark",
      storage_path: "/og-image-dark.png",
      public_url: "/og-image-dark.png",
      file_name: "og-image-dark.png",
      mime_type: "image/png",
      file_size: 42000,
      width: 1200,
      height: 630,
      alt_text: "SpeedyLoop dark social preview card",
      caption: "SpeedyLoop dark brand preview",
      created_at: now,
      updated_at: now,
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "Structured Inbox Triage & Routing Prototype",
      subtitle: "Turning unstructured client requests into validated, routed operational tickets.",
      slug: "structured-inbox-triage-prototype",
      excerpt:
        "An internal prototype that classifies incoming operational emails, extracts structured fields against a strict schema, and queues uncertain cases for human review.",
      project_type: "Prototype",
      industry: "Operations & Client Services",
      status: "published",
      featured: true,
      sort_order: 1,
      cover_image_url: "/og-image.png",
      problem_statement:
        "Small operations teams often receive requests across email and web forms with inconsistent formatting. Staff spend significant time reading messages, checking missing details, and manually copying fields into task trackers.",
      goals:
        "Reduce manual copy-paste triage while ensuring ambiguous or incomplete requests never get silently misrouted.",
      constraints:
        "Must validate extracted fields strictly, preserve raw source messages for auditability, and require human confirmation for low-confidence or high-impact actions.",
      proposed_solution:
        "A two-stage pipeline: deterministic pre-checks and schema validation paired with an LLM extraction step that outputs confidence flags and draft replies for operator approval.",
      architecture:
        "1. Inbound webhook normalizes payload and strips signatures.\n2. Schema extractor maps text to category, urgency, and required fields.\n3. Confidence & completeness gate routes complete items to the queue and flags missing-info items for a quick human check.\n4. Audit log records every decision and operator override.",
      implementation_notes:
        "Built with TypeScript, Zod schema enforcement, and a lightweight review queue so operators can approve or correct extractions in one click.",
      testing_approach:
        "Evaluated against a curated test set of synthetic and anonymized edge-case inquiries (missing attachments, multi-topic emails, urgent escalations).",
      tools: ["TypeScript", "Zod", "Structured Outputs", "Webhook Queue", "Audit Logging"],
      results: [
        "Consistent JSON schema output across multi-paragraph inquiries.",
        "Clear separation between automated classification and human-approved actions.",
        "Full traceability from original message to routed ticket.",
      ],
      limitations:
        "Prototype tested on synthetic and internal inbox samples; production deployment requires connecting to a team's specific ticketing system and calibrating confidence thresholds.",
      gallery_urls: [],
      category_ids: ["cat-ai-automation", "cat-bpa"],
      tag_ids: ["tag-triage", "tag-hitl"],
      seo_title: "Structured Inbox Triage & Routing Prototype | SpeedyLoop",
      meta_description:
        "How SpeedyLoop designed a schema-validated inbox triage prototype with human-in-the-loop checkpoints.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "proj-2",
      title: "Bounded Support & SOP Lookup Agent",
      subtitle: "An internal agent experiment constrained to verified documentation and explicit tool permissions.",
      slug: "bounded-sop-lookup-agent",
      excerpt:
        "A research build exploring how an AI agent can answer internal process questions and draft responses using only cited SOPs, without autonomous external writes.",
      project_type: "Research Experiment",
      industry: "Internal Operations",
      status: "published",
      featured: true,
      sort_order: 2,
      cover_image_url: "/og-image-dark.png",
      problem_statement:
        "Growing teams accumulate SOPs across docs and spreadsheets. Finding the exact policy for an edge case slows down onboarding and daily execution.",
      goals:
        "Provide fast, citation-backed answers to operational questions while preventing hallucinated policy claims.",
      constraints:
        "Read-only tool access, mandatory source citations, and explicit refusal when documentation does not cover the question.",
      proposed_solution:
        "A retrieval-augmented agent with narrow, typed read tools and a verification step that checks every cited section against the retrieved document.",
      architecture:
        "1. Query router identifies relevant SOP domain.\n2. Document retriever fetches section chunks with stable IDs.\n3. Response synthesizer drafts answer with inline section citations.\n4. Guardrail check verifies citations exist before returning to the operator.",
      implementation_notes:
        "Designed to fail closed: if no matching SOP section is found, the agent asks the operator to escalate rather than guessing.",
      testing_approach:
        "Tested with adversarial unanswerable questions and conflicting policy drafts to verify refusal behavior.",
      tools: ["TypeScript", "Retrieval Pipeline", "Typed Read Tools", "Citation Verification"],
      results: [
        "Zero unverified external actions due to read-only tool boundaries.",
        "Explicit 'not covered in SOP' fallback when documentation is missing.",
      ],
      limitations:
        "Accuracy depends directly on keeping source SOP documents structured and up to date.",
      gallery_urls: [],
      category_ids: ["cat-ai-agents"],
      tag_ids: ["tag-evals", "tag-sop", "tag-hitl"],
      seo_title: "Bounded Support & SOP Lookup Agent | SpeedyLoop",
      meta_description:
        "Research experiment on building a citation-backed internal SOP agent with strict read-only boundaries.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "proj-3",
      title: "Cross-System Order & Status Sync Blueprint",
      subtitle: "Eliminating manual spreadsheet reconciliation between intake forms, invoicing, and fulfillment.",
      slug: "cross-system-order-status-sync",
      excerpt:
        "An internal business process automation build demonstrating idempotent webhook syncing, retry queues, and exception alerts across disconnected tools.",
      project_type: "Internal Build",
      industry: "B2B Operations",
      status: "published",
      featured: true,
      sort_order: 3,
      cover_image_url: "/og-image.png",
      problem_statement:
        "Teams often re-enter the same customer and order data across three or more tools, leading to silent mismatches, missed updates, and hours of weekly reconciliation.",
      goals:
        "Create a reliable synchronization layer where updates propagate once, failures are visible, and operators only intervene on true exceptions.",
      constraints:
        "Must handle duplicate webhook deliveries idempotently and surface failed syncs clearly without losing payloads.",
      proposed_solution:
        "An event-driven sync worker with idempotency keys, dead-letter tracking, and a lightweight exception dashboard.",
      architecture:
        "1. Source webhook validated via HMAC signature.\n2. Event stored with idempotency key in PostgreSQL.\n3. Sync worker transforms payload and updates target API.\n4. Failed attempts retry with exponential backoff before alerting.",
      implementation_notes:
        "Uses deterministic transformation rules first; no AI is used where simple code is faster, cheaper, and 100% predictable.",
      testing_approach:
        "Simulated duplicate webhooks, rate-limit 429 responses, and malformed payloads to verify idempotency and recovery.",
      tools: ["PostgreSQL", "TypeScript", "Idempotent Webhooks", "Retry Queue"],
      results: [
        "Duplicate events safely ignored without double-writing records.",
        "Clear operator visibility into failed payloads for one-click replay.",
      ],
      limitations:
        "Requires API or webhook support from the connected third-party tools.",
      gallery_urls: [],
      category_ids: ["cat-bpa"],
      tag_ids: ["tag-webhooks"],
      seo_title: "Cross-System Order & Status Sync Blueprint | SpeedyLoop",
      meta_description:
        "How SpeedyLoop approaches deterministic business process automation with idempotent webhooks and exception handling.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  posts: [
    {
      id: "post-1",
      title: "Why Most Workflow Automations Break (And How to Design Around Exceptions)",
      slug: "why-workflow-automations-break-designing-for-exceptions",
      excerpt:
        "Happy-path demos are easy. Real business operations fail on missing fields, duplicate events, and ambiguous inputs. Here is how we design systems that handle exceptions cleanly.",
      body: {
        type: "doc",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Start with the messy 20%, not the happy path" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Most automation prototypes look great when given clean sample data. In real operations, customers reply to old email threads, omit reference numbers, or submit duplicate forms. If a workflow assumes clean inputs, it breaks silently—and teams lose trust in it.",
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Separate deterministic rules from AI judgment" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "At SpeedyLoop, we follow a simple rule: use deterministic code wherever the logic is exact (validation, routing, idempotency, permissions), and use AI only where inputs are genuinely unstructured.",
              },
            ],
          },
          {
            type: "blockquote",
            content: [
              {
                type: "paragraph",
                content: [
                  {
                    type: "text",
                    text: "A reliable automation is one where operators immediately see what happened, why it happened, and what needs their review.",
                  },
                ],
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Build human-in-the-loop checkpoints by default" }],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Log the raw input alongside the extracted structure." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Route low-confidence or high-risk actions to an approval queue." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Make retries and manual overrides one-click operations." }],
                  },
                ],
              },
            ],
          },
        ],
      },
      status: "published",
      featured: true,
      cover_image_url: "/og-image.png",
      author_name: "SpeedyLoop Research",
      reading_time_minutes: 3,
      category_ids: ["cat-bpa", "cat-research"],
      tag_ids: ["tag-hitl", "tag-webhooks"],
      references_list: [],
      seo_title: "Why Most Workflow Automations Break | SpeedyLoop Insights",
      meta_description:
        "Practical principles for designing business process automations that handle exceptions, retries, and human review.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "post-2",
      title: "Designing Bounded AI Agents: Permissions, Tooling, and Verification",
      slug: "designing-bounded-ai-agents-permissions-tooling",
      excerpt:
        "Giving an AI model unrestricted access to production tools is rarely necessary. Narrow, typed tools and explicit approval gates make agents practical for real businesses.",
      body: {
        type: "doc",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Narrow tools beat open-ended autonomy" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "When teams hear 'AI agent,' they often imagine a system that clicks around apps autonomously. In practice, reliable business agents look much more like structured assistants with well-defined, schema-validated tools.",
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Three guardrails we use in every agent build" }],
          },
          {
            type: "orderedList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Read-first, draft-second: separate information gathering from state-changing writes." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Strict input/output schemas: validate every tool call with Zod or equivalent server checks." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Evaluation against real edge cases before connecting live channels." }],
                  },
                ],
              },
            ],
          },
        ],
      },
      status: "published",
      featured: false,
      cover_image_url: "/og-image-dark.png",
      author_name: "SpeedyLoop Research",
      reading_time_minutes: 3,
      category_ids: ["cat-ai-agents", "cat-research"],
      tag_ids: ["tag-evals", "tag-hitl"],
      references_list: [],
      seo_title: "Designing Bounded AI Agents | SpeedyLoop Insights",
      meta_description:
        "How to design practical AI agents with narrow tool permissions, schema validation, and human approval gates.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  inquiries: [],
  templates: [
    {
      id: "tpl-1",
      title: "Agency & AI Studio Next.js Starter",
      slug: "agency-ai-studio-nextjs-starter",
      excerpt:
        "A clean, high-contrast Next.js + Tailwind CSS website template with dark/light mode, dynamic CMS structure, and responsive mobile drawer.",
      description:
        "Built for AI studios, agencies, and technical consultants who want a fast, modern presence with clean typography, structured case-study pages, and SEO metadata ready out of the box.",
      template_type: "Website Template",
      price_usd: 49,
      price_bdt: 5500,
      is_free: false,
      status: "published",
      featured: true,
      sort_order: 1,
      cover_image_url: "/og-image.png",
      preview_url: "/",
      included_items: [
        "Full Next.js App Router + TypeScript source code",
        "Light & Dark mode design tokens",
        "Responsive Header drawer, Services, Projects, and Contact pages",
        "Setup & deployment guide for Vercel",
      ],
      tools: ["Next.js", "TypeScript", "Tailwind CSS", "Lucide Icons"],
      seo_title: "Agency & AI Studio Next.js Starter Template | SpeedyLoop",
      meta_description:
        "Modern Next.js + Tailwind CSS website template for AI studios and service businesses.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "tpl-2",
      title: "Inbound Email Triage & Slack Routing Workflow",
      slug: "inbound-email-triage-slack-routing",
      excerpt:
        "Ready-to-import AI automation blueprint that classifies incoming support/sales emails against a strict JSON schema and routes urgent items with approval buttons.",
      description:
        "Includes structured prompt templates, Zod/JSON schema definitions, fallback routing rules for low-confidence messages, and an exception queue pattern.",
      template_type: "AI Automation Template",
      price_usd: 29,
      price_bdt: 3200,
      is_free: false,
      status: "published",
      featured: true,
      sort_order: 2,
      cover_image_url: "/og-image-dark.png",
      included_items: [
        "Exportable workflow JSON & webhook payload schema",
        "Classification & extraction prompt templates",
        "Human-in-the-loop escalation rules",
        "Step-by-step configuration walkthrough",
      ],
      tools: ["n8n / Webhook", "Structured JSON", "Slack / Email", "TypeScript"],
      seo_title: "Inbound Email Triage AI Automation Template | SpeedyLoop",
      meta_description:
        "Schema-validated AI email triage and routing automation template.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "tpl-3",
      title: "SOP-Grounded Support Draft Agent",
      slug: "sop-grounded-support-draft-agent",
      excerpt:
        "Bounded AI agent template that reads your internal SOPs, cites exact policy sections, and drafts replies for human review without auto-sending.",
      description:
        "Designed for operations and support teams who want faster response drafting without risking hallucinated policies.",
      template_type: "AI Agent Template",
      price_usd: 39,
      price_bdt: 4500,
      is_free: false,
      status: "published",
      featured: true,
      sort_order: 3,
      cover_image_url: "/og-image.png",
      included_items: [
        "Read-only retrieval tool definitions",
        "Citation verification prompt & guardrail rules",
        "Refusal fallback for undocumented edge cases",
        "Deployment & testing checklist",
      ],
      tools: ["TypeScript", "Typed Tools", "SOP Retrieval", "Guardrails"],
      seo_title: "SOP-Grounded Support Draft Agent Template | SpeedyLoop",
      meta_description:
        "Bounded AI agent template grounded in internal SOP documentation.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  settings: {
    company_name: "SpeedyLoop",
    tagline: "Practical AI automation, AI agents & web systems.",
    description:
      "SpeedyLoop researches operational bottlenecks and builds reliable AI automation, bounded AI agents, business process systems, and custom/WordPress websites.",
    contact_email: "hello@speedyloop.com",
    whatsapp_number: "8801540380805",
    location: "Remote-first · Working with teams globally",
    availability_note: "Currently accepting discovery conversations for workflow automation & AI agent builds.",
    social_links: {
      github: "https://github.com/speedyloop",
      linkedin: "https://linkedin.com/company/speedyloop",
      instagram: "https://instagram.com/speedyloop",
      facebook: "https://facebook.com/speedyloop",
    },
    seo_defaults: {
      title_template: "%s | SpeedyLoop",
      default_description:
        "Practical AI automation, AI agents, and business process automation built around real operational problems.",
      og_image_url: "/og-image.png",
    },
  },
  audit_logs: [
    {
      id: "audit-1",
      actor_id: "owner-1",
      actor_name: "System",
      action: "seed.initialized",
      entity_type: "system",
      metadata: { note: "Initial SpeedyLoop baseline content loaded" },
      created_at: now,
    },
  ],
  revisions: [],
};
