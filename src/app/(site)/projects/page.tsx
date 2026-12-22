import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getCategories,
  getPublishedProjects,
  getTags,
} from "@/lib/data/store";
import { cn } from "@/lib/utils";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore selected web design, WordPress, custom development, and website improvement work from KodexCanvas.",
  alternates: { canonical: "/projects" },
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
          <span className="inline-block rounded-full border border-border bg-paper px-3 py-1 text-xs font-semibold text-muted uppercase">
            Selected Work & Case Studies
          </span>
          <h1 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Work shaped around real business needs.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Explore websites and digital experiences designed to solve specific
            problems. Each case study explains the context, approach, scope, and
            work delivered.
          </p>
          <p className="mt-3 text-xs font-medium text-muted">
            We publish projects with clear status labels so visitors can
            distinguish client engagements from internal concepts and
            experiments.
          </p>

          {/* Category Filters */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Link
              href="/projects"
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
                !category && !tag
                  ? "border-ink bg-ink text-paper"
                  : "border-border bg-paper text-ink hover:bg-surface"
              )}
            >
              All Work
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
              category || tag ? (
                <div className="rounded-2xl border border-border bg-surface p-10 text-center">
                  <h2 className="text-lg font-bold text-ink">
                    No projects in this category yet.
                  </h2>
                  <p className="mt-2 text-sm text-muted">
                    Try another category or view all published work.
                  </p>
                  <div className="mt-5">
                    <GlowButton href="/projects" size="sm">
                      View All Projects
                    </GlowButton>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-border bg-surface p-8 sm:p-12">
                  <h2 className="text-2xl font-bold text-ink">
                    We&apos;re preparing our first public case studies.
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
                    Every project deserves a clear explanation of the problem,
                    decisions, and work behind the final result. Our public
                    portfolio is being prepared with that standard in mind. In
                    the meantime, explore how we approach website strategy,
                    design, development, and launch.
                  </p>
                  <div className="mt-6">
                    <GlowButton href="/contact" size="md">
                      Discuss Your Project
                    </GlowButton>
                  </div>
                </div>
              )
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.map((project) => (
                  <Link
                    key={project.id}
                    href={`/projects/${project.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-paper transition-all duration-300 hover:-translate-y-1 hover:border-ink/30 hover:shadow-lg"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface">
                      <img
                        src={project.cover_image_url || "/og-image.png"}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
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
                        View Case Study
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
