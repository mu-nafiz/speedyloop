import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getCategories,
  getPublishedPosts,
  getTags,
} from "@/lib/data/store";
import { cn, formatDate } from "@/lib/utils";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Engineering notes, workflow research, and practical articles on AI automation, bounded AI agents, and business process systems.",
};

export const dynamic = "force-dynamic";

export default async function InsightsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string }>;
}) {
  const { category, tag } = await searchParams;
  const [posts, categories, tags] = await Promise.all([
    getPublishedPosts({ categorySlug: category, tagSlug: tag }),
    getCategories(),
    getTags(),
  ]);

  const postCategories = categories.filter(
    (c) => c.content_type === "all" || c.content_type === "post"
  );
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  return (
    <div className="bg-paper">
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
            Insights & Research
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Articles & field notes
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Practical observations on designing reliable automations, evaluating
            AI agents, and keeping humans in control.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link
              href="/insights"
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                !category && !tag
                  ? "border-ink bg-ink text-white"
                  : "border-border bg-paper text-ink hover:bg-surface"
              )}
            >
              All Articles
            </Link>
            {postCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/insights?category=${cat.slug}`}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                  category === cat.slug
                    ? "border-blue bg-blue text-white"
                    : "border-border bg-paper text-ink hover:bg-surface"
                )}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {tags.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {tags.map((t) => (
                <Link
                  key={t.id}
                  href={`/insights?tag=${t.slug}`}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    tag === t.slug
                      ? "bg-blue-soft text-blue"
                      : "text-muted hover:bg-paper hover:text-ink"
                  )}
                >
                  #{t.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <ScrollReveal>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-12 text-center">
              <p className="text-base font-medium text-ink">
                No published articles match this filter yet.
              </p>
              <Link
                href="/insights"
                className="mt-3 inline-block text-sm font-semibold text-blue hover:underline"
              >
                Reset filters
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/insights/${post.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-paper transition-colors hover:border-ink/30"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                    <img
                      src={post.cover_image_url || "/og-image.png"}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-muted">
                        <span>{formatDate(post.published_at)}</span>
                        <span>·</span>
                        <span>{post.reading_time_minutes} min read</span>
                      </div>
                      <h2 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                        {post.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                        {post.excerpt}
                      </p>
                      {post.category_ids.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {post.category_ids.map((cid) =>
                            categoryMap.get(cid) ? (
                              <span
                                key={cid}
                                className="rounded bg-surface px-2 py-0.5 text-[11px] font-medium text-muted"
                              >
                                {categoryMap.get(cid)}
                              </span>
                            ) : null
                          )}
                        </div>
                      )}
                    </div>
                    <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-ink group-hover:text-blue">
                      Read article
                      <ArrowRight className="h-4 w-4" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
