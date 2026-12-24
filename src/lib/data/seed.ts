import type { DatabaseState } from "@/types/cms";

const now = new Date().toISOString();

export const INITIAL_SEED_STATE: DatabaseState = {
  profiles: [
    {
      id: "owner-1",
      display_name: "KodexCanvas Owner",
      email: "admin@kodexcanvas.com",
      role: "owner",
      created_at: now,
      updated_at: now,
    },
  ],
  categories: [
    {
      id: "cat-custom-web",
      name: "Custom Web Development",
      slug: "custom-web-development",
      description: "Bespoke websites and web applications built with Next.js, React, and TypeScript.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-wordpress",
      name: "WordPress Development",
      slug: "wordpress-development",
      description: "Business, corporate, landing-page, and e-commerce websites powered by WordPress.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-redesign",
      name: "Website Redesign",
      slug: "website-redesign",
      description: "UI/UX, responsive structure, speed, and SEO-preserving website transformations.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
    {
      id: "cat-seo",
      name: "SEO & Performance",
      slug: "seo-performance",
      description: "Technical SEO, metadata structure, Core Web Vitals, and search visibility foundations.",
      content_type: "all",
      created_at: now,
      updated_at: now,
    },
  ],
  tags: [
    { id: "tag-nextjs", name: "Next.js", slug: "nextjs", created_at: now, updated_at: now },
    { id: "tag-wordpress", name: "WordPress", slug: "wordpress", created_at: now, updated_at: now },
    { id: "tag-uiux", name: "UI/UX Redesign", slug: "ui-ux-redesign", created_at: now, updated_at: now },
    { id: "tag-seo", name: "Technical SEO", slug: "technical-seo", created_at: now, updated_at: now },
    { id: "tag-cms", name: "CMS Architecture", slug: "cms-architecture", created_at: now, updated_at: now },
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
      alt_text: "KodexCanvas light social preview card",
      caption: "KodexCanvas brand preview",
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
      alt_text: "KodexCanvas dark social preview card",
      caption: "KodexCanvas dark brand preview",
      created_at: now,
      updated_at: now,
    },
  ],
  projects: [
    {
      id: "proj-1",
      title: "Studio Website & Dynamic CMS Architecture",
      subtitle: "A custom Next.js + Supabase web application built for fast publishing and clean SEO.",
      slug: "studio-website-dynamic-cms-architecture",
      excerpt:
        "An internal custom web development build combining a high-contrast editorial front end with a role-protected CMS, dynamic OG images, and structured case studies.",
      project_type: "Internal Build",
      industry: "Digital Services & Agencies",
      status: "published",
      featured: true,
      sort_order: 1,
      cover_image_url: "/og-image.png",
      problem_statement:
        "Many growing agencies rely on rigid templates where adding a new case study, service page, or template requires developer intervention and breaks visual consistency.",
      goals:
        "Build a fast, mobile-first custom web application where editors can publish structured projects, articles, and templates independently without touching code.",
      constraints:
        "Must support strict server-side validation, clean semantic HTML, dynamic Open Graph metadata, and fast page transitions across mobile and desktop.",
      proposed_solution:
        "A Next.js App Router + TypeScript application backed by PostgreSQL with reusable detail templates, TipTap rich-text rendering, and an integrated media library.",
      architecture:
        "1. Public site routes rendered via Next.js App Router with dynamic metadata.\n2. Admin CMS workspace protected by session + role-based RLS policies.\n3. Media assets stored in object storage with usage checks before deletion.\n4. Automated XML sitemap & canonical URLs updated on publish.",
      implementation_notes:
        "Built with centralized CSS design tokens supporting both light and dark modes, responsive drawers, and accessible keyboard focus states.",
      testing_approach:
        "Verified production build, TypeScript strict checking, responsive breakpoints (360px to 1440px), and permission boundaries.",
      tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase"],
      results: [
        "Unified public showcase and private CMS in a single maintainable codebase.",
        "Clean semantic structure with dynamic sitemap, robots.txt, and OG generation.",
        "Zero hard-coded content dependencies for projects, insights, or templates.",
      ],
      limitations:
        "Internal studio build; custom client engagements are tailored to each client's specific hosting, content, and integration needs.",
      gallery_urls: [],
      category_ids: ["cat-custom-web", "cat-seo"],
      tag_ids: ["tag-nextjs", "tag-cms", "tag-seo"],
      seo_title: "Studio Website & Dynamic CMS Architecture | KodexCanvas",
      meta_description:
        "How KodexCanvas engineered a custom Next.js web application with an integrated CMS and technical SEO foundations.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "proj-2",
      title: "Corporate WordPress Editorial & Lead Platform Concept",
      subtitle: "A maintainable WordPress architecture designed for non-technical marketing teams.",
      slug: "corporate-wordpress-editorial-platform-concept",
      excerpt:
        "A structured WordPress concept demonstrating clean block patterns, minimal plugin overhead, fast mobile loading, and straightforward content editing.",
      project_type: "Prototype",
      industry: "B2B & Professional Services",
      status: "published",
      featured: true,
      sort_order: 2,
      cover_image_url: "/og-image-dark.png",
      problem_statement:
        "Many WordPress business sites become slow and fragile because of bloated page builders, unvetted plugins, and inconsistent spacing across pages.",
      goals:
        "Deliver a clean WordPress setup where staff can launch landing pages and blog posts confidently while keeping layout consistency and fast page loads.",
      constraints:
        "Must avoid unnecessary third-party plugins, enforce consistent typography and color tokens, and include clear editor handover documentation.",
      proposed_solution:
        "A lightweight block-based WordPress theme architecture paired with custom post types for services and case studies, strict image sizing, and caching.",
      architecture:
        "1. Lightweight custom block theme with locked brand design tokens.\n2. Structured custom fields for case studies and service pages.\n3. Minimal security, backup, and SEO plugin baseline.\n4. Editor training checklist for day-to-day publishing.",
      implementation_notes:
        "Focused on clarity and maintainability so internal teams can update copy and pages without breaking mobile layouts.",
      testing_approach:
        "Evaluated mobile responsiveness, heading hierarchy, form validation, and asset payload budgets.",
      tools: ["WordPress", "Block Editor", "Custom Theme", "Technical SEO"],
      results: [
        "Predictable page layouts without heavy drag-and-drop builder bloat.",
        "Clear separation between brand design tokens and editable content.",
      ],
      limitations:
        "Concept blueprint; final plugin and hosting configuration depends on client traffic, e-commerce, and compliance requirements.",
      gallery_urls: [],
      category_ids: ["cat-wordpress"],
      tag_ids: ["tag-wordpress", "tag-seo"],
      seo_title: "Corporate WordPress Editorial Platform Concept | KodexCanvas",
      meta_description:
        "KodexCanvas blueprint for fast, maintainable WordPress websites without plugin bloat.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "proj-3",
      title: "Legacy Site Redesign & SEO Preservation Blueprint",
      subtitle: "Modernizing outdated UI/UX and mobile layouts without losing existing search equity.",
      slug: "legacy-site-redesign-seo-preservation",
      excerpt:
        "A structured website redesign framework covering information architecture cleanup, responsive UI overhaul, URL redirect mapping, and technical SEO checks.",
      project_type: "Case Study",
      industry: "Growing Brands & SMBs",
      status: "published",
      featured: true,
      sort_order: 3,
      cover_image_url: "/og-image.png",
      problem_statement:
        "Businesses often redesign their website only to see organic traffic drop because URLs changed without redirects, headings were flattened, or heavy assets slowed down mobile load.",
      goals:
        "Improve visual clarity, mobile usability, and conversion paths while preserving existing indexed URLs and technical SEO signals.",
      constraints:
        "Every legacy URL must be inventoried before launch, with 301 redirect rules and metadata parity verified prior to cutover.",
      proposed_solution:
        "A phased redesign workflow: content & URL audit first, wireframe & design system alignment second, responsive build third, and pre-launch SEO verification.",
      architecture:
        "1. Crawl existing site to map all active URLs, titles, and meta descriptions.\n2. Reorganize navigation and service pages around user intent.\n3. Build responsive templates with semantic headings and compressed media.\n4. Deploy 301 redirect map and verify sitemap/robots before launch.",
      implementation_notes:
        "Combines visual UI/UX modernization with disciplined technical checklists so nothing breaks during launch.",
      testing_approach:
        "Pre-launch link checking, canonical tag verification, 360px–1440px visual QA, and post-launch crawl checks.",
      tools: ["UI/UX Redesign", "Information Architecture", "301 Redirects", "Core Web Vitals"],
      results: [
        "Clearer service hierarchy and mobile-first navigation.",
        "Zero unmapped legacy URLs during site transition.",
      ],
      limitations:
        "Organic search performance also depends on domain authority, competition, and ongoing content quality—never guaranteed.",
      gallery_urls: [],
      category_ids: ["cat-redesign", "cat-seo"],
      tag_ids: ["tag-uiux", "tag-seo"],
      seo_title: "Legacy Site Redesign & SEO Preservation Blueprint | KodexCanvas",
      meta_description:
        "How KodexCanvas approaches website redesigns with UI/UX improvements and SEO preservation.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  posts: [
    {
      id: "post-1",
      title: "WordPress vs. Custom Next.js: How to Choose the Right Platform for Your Website",
      slug: "wordpress-vs-custom-nextjs-choosing-right-platform",
      excerpt:
        "Not every business needs a custom React application, and not every project fits a standard WordPress setup. Here is how we help clients decide honestly.",
      body: {
        type: "doc",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Start with requirements, not hype" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "At KodexCanvas, we build both WordPress websites and custom Next.js/React applications. That means we have no reason to push one stack when the other is a better fit for your budget, timeline, and team.",
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "When WordPress is the right choice" }],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "You want a familiar editorial dashboard for frequent blog and page updates." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Your site is primarily informational, corporate, or standard WooCommerce." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "You want faster initial delivery and straightforward non-developer maintenance." }],
                  },
                ],
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "When Custom Next.js / React makes sense" }],
          },
          {
            type: "bulletList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "You need bespoke interactive interfaces, calculators, or application workflows." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "You want tight integration with custom APIs, databases, or private portals." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Performance, tailored security boundaries, and long-term architectural control are top priorities." }],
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
      author_name: "KodexCanvas Editorial",
      reading_time_minutes: 3,
      category_ids: ["cat-custom-web", "cat-wordpress"],
      tag_ids: ["tag-nextjs", "tag-wordpress"],
      references_list: [],
      seo_title: "WordPress vs. Custom Next.js: Choosing the Right Platform | KodexCanvas",
      meta_description:
        "A practical guide to deciding between WordPress development and custom Next.js/React development.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "post-2",
      title: "Website Redesign Checklist: Protecting SEO While Modernizing UI/UX",
      slug: "website-redesign-checklist-protecting-seo",
      excerpt:
        "A visual refresh should never cost you your search visibility. Use this practical pre-launch checklist whenever you redesign an existing site.",
      body: {
        type: "doc",
        content: [
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Why redesigns accidentally hurt search traffic" }],
          },
          {
            type: "paragraph",
            content: [
              {
                type: "text",
                text: "Most traffic drops after a website redesign happen for preventable technical reasons: URLs change without 301 redirects, key headings are removed, or heavy unoptimized media slows mobile rendering.",
              },
            ],
          },
          {
            type: "heading",
            attrs: { level: 2 },
            content: [{ type: "text", text: "Four essentials before launch" }],
          },
          {
            type: "orderedList",
            content: [
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Map every old URL to its new destination with clean 301 redirects." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Audit title tags, meta descriptions, canonical URLs, and Open Graph tags." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Verify one clear H1 per page and logical H2/H3 structure." }],
                  },
                ],
              },
              {
                type: "listItem",
                content: [
                  {
                    type: "paragraph",
                    content: [{ type: "text", text: "Test mobile layouts, form delivery, and XML sitemap generation." }],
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
      author_name: "KodexCanvas Editorial",
      reading_time_minutes: 3,
      category_ids: ["cat-redesign", "cat-seo"],
      tag_ids: ["tag-uiux", "tag-seo"],
      references_list: [],
      seo_title: "Website Redesign Checklist: Protecting SEO | KodexCanvas",
      meta_description:
        "How to modernize your website UI/UX without losing search visibility during launch.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  inquiries: [],
  templates: [
    {
      id: "tpl-1",
      title: "Studio & Agency Next.js Starter",
      slug: "studio-agency-nextjs-starter",
      excerpt:
        "A modern, high-contrast Next.js + Tailwind CSS website template with light/dark mode, dynamic CMS structure, and responsive mobile drawer.",
      description:
        "Built for agencies, digital studios, and service businesses that want a fast, SEO-ready web presence with clean typography, structured case-study pages, and easy content management.",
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
      seo_title: "Studio & Agency Next.js Starter Template | KodexCanvas",
      meta_description:
        "Modern Next.js + Tailwind CSS website template for agencies and digital studios.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "tpl-2",
      title: "Corporate Clean WordPress Block Theme",
      slug: "corporate-clean-wordpress-block-theme",
      excerpt:
        "A lightweight, fast-loading WordPress block theme designed for B2B service companies, agencies, and consultants without heavy page-builder bloat.",
      description:
        "Includes pre-styled service sections, case-study layouts, FAQ blocks, and mobile-first responsive patterns ready for the native WordPress Block Editor.",
      template_type: "WordPress Theme",
      price_usd: 39,
      price_bdt: 4200,
      is_free: false,
      status: "published",
      featured: true,
      sort_order: 2,
      cover_image_url: "/og-image-dark.png",
      included_items: [
        "Installable WordPress theme (.zip) & child-theme starter",
        "Pre-built Home, Services, Portfolio, and Contact patterns",
        "Clean semantic HTML & SEO-friendly heading structure",
        "Installation & customization guide",
      ],
      tools: ["WordPress", "Block Editor", "theme.json", "Responsive CSS"],
      seo_title: "Corporate Clean WordPress Block Theme | KodexCanvas",
      meta_description:
        "Lightweight WordPress block theme for business and agency websites.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
    {
      id: "tpl-3",
      title: "KodexCanvas Studio UI Kit & Component System",
      slug: "kodexcanvas-studio-ui-kit",
      excerpt:
        "Reusable React + Tailwind UI component kit featuring glossy pill buttons, modern custom selects, dark/light toggles, FAQ accordions, and dashboard cards.",
      description:
        "Designed to speed up custom web application builds with accessible, consistent UI primitives ready to drop into any Next.js or React project.",
      template_type: "UI Kit",
      price_usd: 29,
      price_bdt: 3200,
      is_free: false,
      status: "published",
      featured: true,
      sort_order: 3,
      cover_image_url: "/og-image.png",
      included_items: [
        "25+ production-ready React + Tailwind components",
        "Light & Dark mode CSS variable token setup",
        "Accessible form controls, modals, and navigation drawer",
        "TypeScript types & usage examples",
      ],
      tools: ["React", "Tailwind CSS", "TypeScript", "Lucide Icons"],
      seo_title: "KodexCanvas Studio UI Kit | KodexCanvas",
      meta_description:
        "Modern React & Tailwind CSS UI component kit for web apps and dashboards.",
      published_at: now,
      created_at: now,
      updated_at: now,
    },
  ],
  settings: {
    company_name: "KodexCanvas",
    tagline: "Thoughtful design. Reliable development. Better digital experiences.",
    description:
      "KodexCanvas plans, designs, builds, redesigns, and optimizes websites and web applications—from custom Next.js/React builds to WordPress websites and SEO.",
    contact_email: "hello@kodexcanvas.com",
    whatsapp_number: "8801540380805",
    location: "Remote-first · Working with clients globally",
    availability_note:
      "Currently accepting discovery conversations for Custom Web Development, WordPress, Redesign, and SEO projects.",
    social_links: {
      github: "https://github.com/mu-nafiz",
      linkedin: "https://www.linkedin.com/in/mu-nafiz/",
      instagram: "https://www.instagram.com/mu.nafiz/",
      facebook: "https://www.facebook.com/kodexcanvas",
      youtube: "https://www.youtube.com/channel/UCUNghI5qTP_4i51x8mtlCDQ",
    },
    seo_defaults: {
      title_template: "%s | KodexCanvas",
      default_description:
        "KodexCanvas designs and develops custom Next.js/React web applications, WordPress websites, website redesigns, and technical SEO.",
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
      metadata: { note: "Initial KodexCanvas baseline content loaded" },
      created_at: now,
    },
  ],
  revisions: [],
};
