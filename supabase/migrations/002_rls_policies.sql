-- SpeedyLoop Row-Level Security Policies

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Helper function to check role
CREATE OR REPLACE FUNCTION public.is_cms_member()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('owner', 'admin', 'editor', 'contributor')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

CREATE OR REPLACE FUNCTION public.is_admin_or_owner()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid()
      AND role IN ('owner', 'admin')
  );
$$ LANGUAGE sql SECURITY DEFINER STABLE;

-- Public read policies (published content only)
CREATE POLICY "Public can view published projects"
  ON public.projects FOR SELECT
  USING (status = 'published' AND deleted_at IS NULL);

CREATE POLICY "CMS members can manage projects"
  ON public.projects FOR ALL
  USING (public.is_cms_member());

CREATE POLICY "Public can view published posts"
  ON public.posts FOR SELECT
  USING (status = 'published' AND deleted_at IS NULL);

CREATE POLICY "CMS members can manage posts"
  ON public.posts FOR ALL
  USING (public.is_cms_member());

CREATE POLICY "Public can view categories"
  ON public.categories FOR SELECT
  USING (true);

CREATE POLICY "CMS members can manage categories"
  ON public.categories FOR ALL
  USING (public.is_cms_member());

CREATE POLICY "Public can view tags"
  ON public.tags FOR SELECT
  USING (true);

CREATE POLICY "CMS members can manage tags"
  ON public.tags FOR ALL
  USING (public.is_cms_member());

CREATE POLICY "Public can view media"
  ON public.media FOR SELECT
  USING (true);

CREATE POLICY "CMS members can manage media"
  ON public.media FOR ALL
  USING (public.is_cms_member());

CREATE POLICY "Public can view project joins"
  ON public.project_categories FOR SELECT USING (true);
CREATE POLICY "CMS members manage project categories"
  ON public.project_categories FOR ALL USING (public.is_cms_member());

CREATE POLICY "Public can view post joins"
  ON public.post_categories FOR SELECT USING (true);
CREATE POLICY "CMS members manage post categories"
  ON public.post_categories FOR ALL USING (public.is_cms_member());

CREATE POLICY "Public can view project tags"
  ON public.project_tags FOR SELECT USING (true);
CREATE POLICY "CMS members manage project tags"
  ON public.project_tags FOR ALL USING (public.is_cms_member());

CREATE POLICY "Public can view post tags"
  ON public.post_tags FOR SELECT USING (true);
CREATE POLICY "CMS members manage post tags"
  ON public.post_tags FOR ALL USING (public.is_cms_member());

-- Contact inquiries: public can insert only; admins/editors can read/update
CREATE POLICY "Anyone can submit contact inquiry"
  ON public.contact_inquiries FOR INSERT
  WITH CHECK (true);

CREATE POLICY "CMS members can view inquiries"
  ON public.contact_inquiries FOR SELECT
  USING (public.is_cms_member());

CREATE POLICY "Admins can update inquiries"
  ON public.contact_inquiries FOR UPDATE
  USING (public.is_admin_or_owner());

-- Site settings: public can read; owner/admin can write
CREATE POLICY "Public can read site settings"
  ON public.site_settings FOR SELECT
  USING (true);

CREATE POLICY "Admins can update site settings"
  ON public.site_settings FOR ALL
  USING (public.is_admin_or_owner());

-- Profiles & Audit logs: restricted
CREATE POLICY "Users can view own profile or admins view all"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id OR public.is_admin_or_owner());

CREATE POLICY "Owner/Admin can manage profiles"
  ON public.profiles FOR ALL
  USING (public.is_admin_or_owner());

CREATE POLICY "CMS members can insert audit logs"
  ON public.audit_logs FOR INSERT
  WITH CHECK (public.is_cms_member());

CREATE POLICY "Admins can view audit logs"
  ON public.audit_logs FOR SELECT
  USING (public.is_admin_or_owner());
