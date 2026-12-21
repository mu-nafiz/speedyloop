import { NextResponse } from "next/server";
import {
  getPublishedPosts,
  getPublishedProjects,
  getPublishedTemplates,
} from "@/lib/data/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const [projects, posts, templates] = await Promise.all([
    getPublishedProjects(),
    getPublishedPosts(),
    getPublishedTemplates(),
  ]);

  const items = [
    ...projects.map((p) => ({
      id: p.id,
      type: "project" as const,
      title: p.title,
      excerpt: p.excerpt,
      badge: p.project_type,
      href: `/projects/${p.slug}`,
    })),
    ...templates.map((t) => ({
      id: t.id,
      type: "template" as const,
      title: t.title,
      excerpt: t.excerpt,
      badge: t.is_free ? `${t.template_type} · Free` : `${t.template_type} · $${t.price_usd}`,
      href: `/templates/${t.slug}`,
    })),
    ...posts.map((p) => ({
      id: p.id,
      type: "post" as const,
      title: p.title,
      excerpt: p.excerpt,
      badge: `${p.reading_time_minutes} min read`,
      href: `/insights/${p.slug}`,
    })),
  ];

  return NextResponse.json({ items });
}
