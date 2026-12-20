import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getCategories,
  getPublishedProjects,
  getTags,
} from "@/lib/data/store";
import { cn } from "@/lib/utils";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore SpeedyLoop projects, internal builds, prototypes, and research experiments in AI automation and business process systems.",
};

export const dynamic = "force-dynamic";

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string }>;
}) {
  const { category, tag } = await searchParams;
  const [projects, categories, tags] = await Promise.all([
    getPublishedProjects({ categorySlug: category, tagSlug: tag }),
    getCategories(),
    getTags(),
  ]);

  const projectCategories = categories.filter(
    (c) => c.content_type === "all" || c.content_type === "project"
  );
  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

  return (
    <div className="bg-paper">
      <section className="border-b border-border bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted">
            Projects & Research
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Builds, prototypes & case studies
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Every entry is labeled honestly by its stage—from internal builds and
            research experiments to production deployments.
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link
              href="/projects"
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                !category && !tag
                  ? "border-ink bg-ink text-white"
                  : "border-border bg-paper text-ink hover:bg-surface"
              )}
            >
              All Projects
            </Link>
            {projectCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/projects?category=${cat.slug}`}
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
                  href={`/projects?tag=${t.slug}`}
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
          {projects.length === 0 ? (
            <div className="rounded-xl border border-border bg-surface p-12 text-center">
              <p className="text-base font-medium text-ink">
                No published projects match this filter yet.
              </p>
              <Link
                href="/projects"
                className="mt-3 inline-block text-sm font-semibold text-blue hover:underline"
              >
                Reset filters
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="group flex flex-col overflow-hidden rounded-xl border border-border bg-paper transition-colors hover:border-ink/30"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                    <img
                      src={project.cover_image_url || "/og-image.png"}
                      alt={project.title}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-xs font-semibold text-blue">
                          {project.project_type}
                        </span>
                        {project.industry && (
                          <span className="text-xs text-muted">
                            {project.industry}
                          </span>
                        )}
                      </div>
                      <h2 className="mt-3 text-lg font-bold text-ink group-hover:text-blue">
                        {project.title}
                      </h2>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                        {project.excerpt}
                      </p>
                      {project.category_ids.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.category_ids.map((cid) =>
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
                      View details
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
