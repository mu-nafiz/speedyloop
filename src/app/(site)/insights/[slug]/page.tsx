import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import {
  getCategories,
  getPublishedPostBySlug,
  getPublishedPosts,
  getTags,
} from "@/lib/data/store";
import { TipTapRenderer } from "@/components/site/TipTapRenderer";
import { formatDate, slugify } from "@/lib/utils";
import { ArticleToc, type TocHeading } from "@/components/site/ArticleToc";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  const dynamicOg = `/api/og?title=${encodeURIComponent(
    post.title
  )}&badge=${encodeURIComponent("KodexCanvas Insights")}`;

  return {
    title: post.seo_title || post.title,
    description: post.meta_description || post.excerpt,
    alternates: {
      canonical: post.canonical_url || `/insights/${post.slug}`,
    },
    openGraph: {
      type: "article",
      title: post.seo_title || post.title,
      description: post.meta_description || post.excerpt,
      publishedTime: post.published_at ?? undefined,
      modifiedTime: post.updated_at,
      images: [post.og_image_url || dynamicOg],
    },
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [post, allPosts, categories, tags] = await Promise.all([
    getPublishedPostBySlug(slug),
    getPublishedPosts(),
    getCategories(),
    getTags(),
  ]);

  if (!post) {
    notFound();
  }

  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const tagMap = new Map(tags.map((t) => [t.id, t.name]));
  const related = allPosts.filter((p) => p.id !== post.id).slice(0, 2);

  const tocHeadings: TocHeading[] = (post.body?.content ?? [])
    .filter((node) => node.type === "heading" && [2, 3].includes(Number(node.attrs?.level ?? 2)))
    .map((node, idx) => {
      const text = node.content?.map((c) => c.text ?? "").join("") ?? "";
      return {
        id: slugify(text) || `section-${idx}`,
        text,
        level: Number(node.attrs?.level ?? 2),
      };
    })
    .filter((h) => h.text.length > 0);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at ?? post.created_at,
    dateModified: post.updated_at,
    author: {
      "@type": "Person",
      name: post.author_name,
    },
    publisher: {
      "@type": "Organization",
      name: "KodexCanvas",
    },
  };

  return (
    <article className="bg-paper">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <header className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 text-xs text-muted">
            <span className="font-semibold text-ink">{post.author_name}</span>
            <span>·</span>
            <span>{formatDate(post.published_at)}</span>
            <span>·</span>
            <span>{post.reading_time_minutes} min read</span>
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {post.excerpt}
          </p>

          {(post.category_ids.length > 0 || post.tag_ids.length > 0) && (
            <div className="mt-6 flex flex-wrap gap-2">
              {post.category_ids.map((cid) =>
                categoryMap.get(cid) ? (
                  <span
                    key={cid}
                    className="rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue"
                  >
                    {categoryMap.get(cid)}
                  </span>
                ) : null
              )}
              {post.tag_ids.map((tid) =>
                tagMap.get(tid) ? (
                  <span
                    key={tid}
                    className="rounded-full border border-border bg-paper px-3 py-1 text-xs text-muted"
                  >
                    #{tagMap.get(tid)}
                  </span>
                ) : null
              )}
            </div>
          )}
        </div>
      </header>

      {post.cover_image_url && (
        <div className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface">
            <img
              src={post.cover_image_url}
              alt={post.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
        <TipTapRenderer doc={post.body} />

        {post.references_list.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="text-base font-bold text-ink">References</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {post.references_list.map((ref) => (
                <li key={ref.url}>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue hover:underline"
                  >
                    {ref.label}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section className="mt-14 border-t border-border pt-10">
            <h2 className="text-xl font-bold text-ink">Related Articles</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/insights/${item.slug}`}
                  className="rounded-xl border border-border p-5 transition-colors hover:border-ink/30"
                >
                  <span className="text-xs text-muted">
                    {formatDate(item.published_at)}
                  </span>
                  <h3 className="mt-2 font-bold text-ink">{item.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl bg-dark-surface p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">Want to discuss this topic?</h3>
            <p className="mt-1 text-sm text-white/75">
              Reach out if you&apos;re planning a website, redesign, or SEO upgrade.
            </p>
          </div>
          <GlowButton href="/contact" className="shrink-0">
            Contact Us
          </GlowButton>
        </div>
          </div>
          {tocHeadings.length > 0 && (
            <div className="hidden lg:col-span-4 lg:block">
              <div className="sticky top-24">
                <ArticleToc headings={tocHeadings} />
              </div>
            </div>
          )}
        </div>
        </ScrollReveal>
      </div>
    </article>
  );
}
