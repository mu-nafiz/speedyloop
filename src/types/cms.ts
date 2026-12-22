export type UserRole = "owner" | "admin" | "editor" | "contributor";
export type PublishStatus = "draft" | "scheduled" | "published" | "archived";
export type InquiryStatus = "new" | "in_progress" | "responded" | "archived" | "spam";

export interface Profile {
  id: string;
  display_name: string;
  email: string;
  role: UserRole;
  avatar_url?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string | null;
  content_type: "all" | "project" | "post";
  created_at: string;
  updated_at: string;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  created_at: string;
  updated_at: string;
}

export interface MediaItem {
  id: string;
  storage_path: string;
  public_url: string;
  file_name: string;
  mime_type: string;
  file_size: number;
  width?: number | null;
  height?: number | null;
  alt_text: string;
  caption?: string | null;
  credit?: string | null;
  uploaded_by?: string | null;
  created_at: string;
  updated_at: string;
}

export interface TipTapNode {
  type: string;
  attrs?: Record<string, unknown>;
  content?: TipTapNode[];
  marks?: Array<{
    type: string;
    attrs?: Record<string, unknown>;
  }>;
  text?: string;
}

export interface TipTapDoc {
  type: "doc";
  content: TipTapNode[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string | null;
  slug: string;
  excerpt: string;
  body?: TipTapDoc | null;
  project_type:
    | "Client Project"
    | "Internal Build"
    | "Prototype"
    | "Research Experiment"
    | "Case Study"
    | "Product Demo";
  industry?: string | null;
  status: PublishStatus;
  featured: boolean;
  sort_order: number;
  cover_media_id?: string | null;
  cover_image_url?: string | null;
  problem_statement?: string | null;
  goals?: string | null;
  constraints?: string | null;
  proposed_solution?: string | null;
  architecture?: string | null;
  implementation_notes?: string | null;
  testing_approach?: string | null;
  tools: string[];
  results: string[];
  limitations?: string | null;
  gallery_urls: string[];
  demo_url?: string | null;
  repository_url?: string | null;
  category_ids: string[];
  tag_ids: string[];
  seo_title?: string | null;
  meta_description?: string | null;
  og_image_url?: string | null;
  published_at?: string | null;
  scheduled_at?: string | null;
  created_by?: string | null;
  updated_by?: string | null;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  body: TipTapDoc;
  status: PublishStatus;
  featured: boolean;
  cover_media_id?: string | null;
  cover_image_url?: string | null;
  author_id?: string | null;
  author_name: string;
  reading_time_minutes: number;
  category_ids: string[];
  tag_ids: string[];
  references_list: Array<{ label: string; url: string }>;
  seo_title?: string | null;
  meta_description?: string | null;
  canonical_url?: string | null;
  og_image_url?: string | null;
  published_at?: string | null;
  scheduled_at?: string | null;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  company?: string | null;
  website?: string | null;
  project_type: string;
  preferred_platform?: string | null;
  budget?: string | null;
  timeline?: string | null;
  message: string;
  consent_at: string;
  status: InquiryStatus;
  notes?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Template {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  description?: string | null;
  template_type:
    | "Website Template"
    | "WordPress Theme"
    | "WordPress Plugin"
    | "UI Kit";
  price_usd: number;
  price_bdt: number;
  is_free: boolean;
  status: PublishStatus;
  featured: boolean;
  sort_order: number;
  cover_image_url?: string | null;
  preview_url?: string | null;
  included_items: string[];
  tools: string[];
  seo_title?: string | null;
  meta_description?: string | null;
  published_at?: string | null;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface SiteSettings {
  company_name: string;
  tagline: string;
  description: string;
  contact_email: string;
  whatsapp_number?: string;
  location: string;
  availability_note: string;
  social_links: {
    github?: string;
    linkedin?: string;
    instagram?: string;
    facebook?: string;
    x?: string;
    youtube?: string;
  };
  seo_defaults: {
    title_template: string;
    default_description: string;
    og_image_url: string;
  };
}

export interface AuditLog {
  id: string;
  actor_id?: string | null;
  actor_name: string;
  action: string;
  entity_type: string;
  entity_id?: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface ContentRevision {
  id: string;
  entity_type: "project" | "post";
  entity_id: string;
  title: string;
  snapshot: Project | Post;
  actor_name: string;
  created_at: string;
}

export interface DatabaseState {
  profiles: Profile[];
  categories: Category[];
  tags: Tag[];
  media: MediaItem[];
  projects: Project[];
  posts: Post[];
  templates?: Template[];
  inquiries: ContactInquiry[];
  settings: SiteSettings;
  audit_logs: AuditLog[];
  revisions?: ContentRevision[];
}
