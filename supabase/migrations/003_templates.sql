-- SpeedyLoop Templates Table Migration
-- Run this in Supabase SQL Editor

CREATE TABLE IF NOT EXISTS public.templates (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT NOT NULL,
  description TEXT,
  template_type TEXT NOT NULL DEFAULT 'Website Template',
  price_usd NUMERIC(10, 2) NOT NULL DEFAULT 0,
  price_bdt INTEGER NOT NULL DEFAULT 0,
  is_free BOOLEAN NOT NULL DEFAULT false,
  status publish_status NOT NULL DEFAULT 'draft',
  featured BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 0,
  cover_image_url TEXT,
  preview_url TEXT,
  included_items JSONB NOT NULL DEFAULT '[]'::jsonb,
  tools JSONB NOT NULL DEFAULT '[]'::jsonb,
  seo_title TEXT,
  meta_description TEXT,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX IF NOT EXISTS idx_templates_status_sort
  ON public.templates(status, sort_order)
  WHERE deleted_at IS NULL;

ALTER TABLE public.templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view published templates"
  ON public.templates FOR SELECT
  USING (status = 'published' AND deleted_at IS NULL);

CREATE POLICY "CMS members can manage templates"
  ON public.templates FOR ALL
  USING (public.is_cms_member());
