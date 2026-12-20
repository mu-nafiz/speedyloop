import { NextResponse } from "next/server";
import { getPublishedPosts, getPublishedProjects } from "@/lib/data/store";

export const dynamic = "force-dynamic";

export async function GET() {
  const [projects, posts] = await Promise.all([
    getPublishedProjects(),
    getPublishedPosts(),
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
