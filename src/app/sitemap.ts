import type { MetadataRoute } from "next";
import {
  getPublishedPosts,
  getPublishedProjects,
  getPublishedTemplates,
} from "@/lib/data/store";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [projects, posts, templates] = await Promise.all([
    getPublishedProjects(),
    getPublishedPosts(),
    getPublishedTemplates(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/services",
    "/projects",
    "/templates",
    "/insights",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${baseUrl}/projects/${p.slug}`,
    lastModified: new Date(p.updated_at),
  }));

  const templateRoutes: MetadataRoute.Sitemap = templates.map((t) => ({
    url: `${baseUrl}/templates/${t.slug}`,
    lastModified: new Date(t.updated_at),
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${baseUrl}/insights/${p.slug}`,
    lastModified: new Date(p.updated_at),
  }));

  return [...staticRoutes, ...projectRoutes, ...templateRoutes, ...postRoutes];
}
