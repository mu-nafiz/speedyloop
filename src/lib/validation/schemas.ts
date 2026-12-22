import { z } from "zod";

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .nullable()
  .refine(
    (val) => {
      if (!val) return true;
      if (val.startsWith("/")) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "http:" || parsed.protocol === "https:";
      } catch {
        return false;
      }
    },
    { message: "Must be a valid http(s) URL or relative path" }
  );

export const publishStatusSchema = z.enum([
  "draft",
  "scheduled",
  "published",
  "archived",
]);

export const projectInputSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(160),
  subtitle: z.string().trim().max(220).optional().nullable(),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  excerpt: z.string().trim().min(10, "Summary must be at least 10 characters").max(400),
  body: z.any().optional().nullable(),
  project_type: z.enum([
    "Client Project",
    "Internal Build",
    "Prototype",
    "Research Experiment",
    "Case Study",
    "Product Demo",
  ]),
  industry: z.string().trim().max(120).optional().nullable(),
  status: publishStatusSchema,
  featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).max(9999).default(0),
  cover_media_id: z.string().optional().nullable(),
  cover_image_url: optionalUrl,
  problem_statement: z.string().trim().optional().nullable(),
  goals: z.string().trim().optional().nullable(),
  constraints: z.string().trim().optional().nullable(),
  proposed_solution: z.string().trim().optional().nullable(),
  architecture: z.string().trim().optional().nullable(),
  implementation_notes: z.string().trim().optional().nullable(),
  testing_approach: z.string().trim().optional().nullable(),
  tools: z.array(z.string().trim().min(1)).default([]),
  results: z.array(z.string().trim().min(1)).default([]),
  limitations: z.string().trim().optional().nullable(),
  gallery_urls: z.array(z.string().trim()).default([]),
  demo_url: optionalUrl,
  repository_url: optionalUrl,
  category_ids: z.array(z.string()).default([]),
  tag_ids: z.array(z.string()).default([]),
  seo_title: z.string().trim().max(120).optional().nullable(),
  meta_description: z.string().trim().max(200).optional().nullable(),
  og_image_url: optionalUrl,
  scheduled_at: z.string().optional().nullable(),
});

export const postInputSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(180),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  excerpt: z.string().trim().min(10, "Excerpt must be at least 10 characters").max(400),
  body: z.object({
    type: z.literal("doc"),
    content: z.array(z.any()),
  }),
  status: publishStatusSchema,
  featured: z.boolean().default(false),
  cover_media_id: z.string().optional().nullable(),
  cover_image_url: optionalUrl,
  author_name: z.string().trim().min(2).max(100).default("SpeedyLoop Research"),
  category_ids: z.array(z.string()).default([]),
  tag_ids: z.array(z.string()).default([]),
  references_list: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        url: z.string().trim().url(),
      })
    )
    .default([]),
  seo_title: z.string().trim().max(120).optional().nullable(),
  meta_description: z.string().trim().max(200).optional().nullable(),
  canonical_url: optionalUrl,
  og_image_url: optionalUrl,
  scheduled_at: z.string().optional().nullable(),
});

export const categoryInputSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/),
  description: z.string().trim().max(240).optional().nullable(),
  content_type: z.enum(["all", "project", "post"]).default("all"),
});

export const tagInputSchema = z.object({
  name: z.string().trim().min(2).max(60),
  slug: z
    .string()
    .trim()
    .min(2)
    .regex(/^[a-z0-9-]+$/),
});

export const contactInquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address").max(140),
  company: z.string().trim().max(120).optional().nullable(),
  website: optionalUrl,
  project_type: z.string().trim().min(2, "Please select a service").max(100),
  preferred_platform: z.string().trim().max(80).optional().nullable(),
  budget: z.string().trim().max(80).optional().nullable(),
  timeline: z.string().trim().max(80).optional().nullable(),
  message: z
    .string()
    .trim()
    .min(20, "Please share a bit more detail (at least 20 characters)")
    .max(4000),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm consent so we can respond" }),
  }),
  honeypot: z.string().max(0).optional(),
});

export const siteSettingsSchema = z.object({
  company_name: z.string().trim().min(2).max(80),
  tagline: z.string().trim().min(4).max(160),
  description: z.string().trim().min(10).max(400),
  contact_email: z.string().trim().email(),
  whatsapp_number: z.string().trim().max(30).optional(),
  location: z.string().trim().min(2).max(120),
  availability_note: z.string().trim().max(200),
  social_links: z.object({
    github: optionalUrl.transform((v) => v ?? undefined),
    linkedin: optionalUrl.transform((v) => v ?? undefined),
    instagram: optionalUrl.transform((v) => v ?? undefined),
    facebook: optionalUrl.transform((v) => v ?? undefined),
    x: optionalUrl.transform((v) => v ?? undefined),
    youtube: optionalUrl.transform((v) => v ?? undefined),
  }),
  seo_defaults: z.object({
    title_template: z.string().trim().min(2).max(120),
    default_description: z.string().trim().min(10).max(240),
    og_image_url: z.string().trim().min(1),
  }),
});

export const templateInputSchema = z.object({
  title: z.string().trim().min(2, "Title is required").max(160),
  slug: z
    .string()
    .trim()
    .min(2, "Slug is required")
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers, and hyphens"),
  excerpt: z.string().trim().min(10, "Summary must be at least 10 characters").max(400),
  description: z.string().trim().optional().nullable(),
  template_type: z.enum([
    "Website Template",
    "WordPress Theme",
    "WordPress Plugin",
    "UI Kit",
  ]),
  price_usd: z.number().min(0).max(100000).default(0),
  price_bdt: z.number().int().min(0).max(10000000).default(0),
  is_free: z.boolean().default(false),
  status: publishStatusSchema,
  featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).max(9999).default(0),
  cover_image_url: optionalUrl,
  preview_url: optionalUrl,
  included_items: z.array(z.string().trim().min(1)).default([]),
  tools: z.array(z.string().trim().min(1)).default([]),
  seo_title: z.string().trim().max(120).optional().nullable(),
  meta_description: z.string().trim().max(200).optional().nullable(),
});
