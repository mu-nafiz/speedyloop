import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ExternalLink } from "lucide-react";
import { GlowButton } from "@/components/site/GlowButton";
import { ScrollReveal } from "@/components/site/ScrollReveal";
import {
  getCategories,
  getPublishedProjectBySlug,
  getPublishedProjects,
  getTags,
} from "@/lib/data/store";
import { TipTapRenderer } from "@/components/site/TipTapRenderer";
import { formatDate, sanitizeUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  const dynamicOg = `/api/og?title=${encodeURIComponent(
    project.title
  )}&badge=${encodeURIComponent(project.project_type)}`;

  return {
    title: project.seo_title || project.title,
    description: project.meta_description || project.excerpt,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: project.seo_title || project.title,
      description: project.meta_description || project.excerpt,
      images: [project.og_image_url || dynamicOg],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, allProjects, categories, tags] = await Promise.all([
    getPublishedProjectBySlug(slug),
    getPublishedProjects(),
    getCategories(),
    getTags(),
  ]);

  if (!project) {
    notFound();
  }

  const categoryMap = new Map(categories.map((c) => [c.id, c.name]));
  const tagMap = new Map(tags.map((t) => [t.id, t.name]));
  const related = allProjects
    .filter((p) => p.id !== project.id)
    .slice(0, 2);

  const demoUrl = sanitizeUrl(project.demo_url);
  const repoUrl = sanitizeUrl(project.repository_url);

  return (
    <article className="bg-paper">
      {/* Header */}
      <header className="border-b border-border bg-surface py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue">
              {project.project_type}
            </span>
            {project.industry && (
              <span className="rounded-full border border-border bg-paper px-3 py-1 text-xs font-medium text-muted">
                {project.industry}
              </span>
            )}
            {project.published_at && (
              <span className="text-xs text-muted">
                Published {formatDate(project.published_at)}
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="mt-4 text-lg leading-relaxed text-muted sm:text-xl">
              {project.subtitle}
            </p>
          )}

          {(demoUrl || repoUrl) && (
            <div className="mt-6 flex flex-wrap gap-3">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue px-4 py-2 text-sm font-semibold text-white hover:bg-blue-hover"
                >
                  View Demo
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-border bg-paper px-4 py-2 text-sm font-semibold text-ink hover:bg-surface"
                >
                  Public Repository
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      {/* Cover Image */}
      {project.cover_image_url && (
        <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6 lg:px-8">
          <div className="aspect-[16/9] overflow-hidden rounded-xl border border-border bg-surface">
            <img
              src={project.cover_image_url}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Structured Case Study Content */}
      <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
        <ScrollReveal>
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-bold text-ink">Overview</h2>
            <p className="mt-3 text-base leading-relaxed text-ink/85">
              {project.excerpt}
            </p>
          </section>

          {project.problem_statement && (
            <section className="rounded-xl border border-border bg-surface p-6">
              <h2 className="text-lg font-bold text-ink">Business Problem</h2>
              <p className="mt-2.5 text-base leading-relaxed text-ink/85">
                {project.problem_statement}
              </p>
            </section>
          )}

          {(project.goals || project.constraints) && (
            <div className="grid gap-6 sm:grid-cols-2">
              {project.goals && (
                <section className="rounded-xl border border-border p-6">
                  <h2 className="text-base font-bold text-ink">Goals</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.goals}
                  </p>
                </section>
              )}
              {project.constraints && (
                <section className="rounded-xl border border-border p-6">
                  <h2 className="text-base font-bold text-ink">Constraints</h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.constraints}
                  </p>
                </section>
              )}
            </div>
          )}

          {project.proposed_solution && (
            <section>
              <h2 className="text-xl font-bold text-ink">Solution Design</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/85">
                {project.proposed_solution}
              </p>
            </section>
          )}

          {project.architecture && (
            <section>
              <h2 className="text-xl font-bold text-ink">Workflow & Architecture</h2>
              <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-border bg-dark-surface p-6 font-mono text-sm leading-relaxed text-white/90">
                {project.architecture}
              </pre>
            </section>
          )}

          {project.implementation_notes && (
            <section>
              <h2 className="text-xl font-bold text-ink">Implementation Notes</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/85">
                {project.implementation_notes}
              </p>
            </section>
          )}

          {project.testing_approach && (
            <section>
              <h2 className="text-xl font-bold text-ink">Testing & Evaluation</h2>
              <p className="mt-3 text-base leading-relaxed text-ink/85">
                {project.testing_approach}
              </p>
            </section>
          )}

          {project.results.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-ink">
                Observed Results & Behavior
              </h2>
              <ul className="mt-4 space-y-2.5">
                {project.results.map((res) => (
                  <li key={res} className="flex items-start gap-2.5 text-base text-ink/85">
                    <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-blue" />
                    <span>{res}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.limitations && (
            <section className="rounded-xl border border-yellow/60 bg-yellow/10 p-6">
              <h2 className="text-base font-bold text-ink">
                Limitations & Scope Notes
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/85">
                {project.limitations}
              </p>
            </section>
          )}

          {project.body && <TipTapRenderer doc={project.body} />}

          {/* Tools & Metadata */}
          {(project.tools.length > 0 ||
            project.category_ids.length > 0 ||
            project.tag_ids.length > 0) && (
            <section className="border-t border-border pt-8">
              {project.tools.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-muted uppercase">
                    Tools & Stack
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-border bg-surface px-3 py-1 text-xs font-medium text-ink"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {(project.category_ids.length > 0 || project.tag_ids.length > 0) && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.category_ids.map((cid) =>
                    categoryMap.get(cid) ? (
                      <span
                        key={cid}
                        className="rounded-full bg-blue-soft px-3 py-1 text-xs font-semibold text-blue"
                      >
                        {categoryMap.get(cid)}
                      </span>
                    ) : null
                  )}
                  {project.tag_ids.map((tid) =>
                    tagMap.get(tid) ? (
                      <span
                        key={tid}
                        className="rounded-full border border-border px-3 py-1 text-xs text-muted"
                      >
                        #{tagMap.get(tid)}
                      </span>
                    ) : null
                  )}
                </div>
              )}
            </section>
          )}
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section className="mt-16 border-t border-border pt-12">
            <h2 className="text-xl font-bold text-ink">More Projects</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="rounded-xl border border-border p-5 transition-colors hover:border-ink/30"
                >
                  <span className="text-xs font-semibold text-blue">
                    {item.project_type}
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

        {/* CTA */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 rounded-xl bg-dark-surface p-8 text-white sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold">
              Solving a similar operational problem?
            </h3>
            <p className="mt-1 text-sm text-white/75">
              Tell us about your current workflow and constraints.
            </p>
          </div>
          <GlowButton href="/contact" className="shrink-0">
            Get in Touch
          </GlowButton>
        </div>
        </ScrollReveal>
      </div>
    </article>
  );
}
