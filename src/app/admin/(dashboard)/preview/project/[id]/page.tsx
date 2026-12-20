import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectById } from "@/lib/data/store";
import { TipTapRenderer } from "@/components/site/TipTapRenderer";

export default async function AdminProjectPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) notFound();

  return (
    <div className="mx-auto max-w-4xl space-y-6 rounded-xl border border-border bg-paper p-8">
      <div className="flex items-center justify-between rounded-lg bg-yellow/20 px-4 py-2 text-xs font-semibold text-ink">
        <span>PREVIEW MODE — Status: {project.status.toUpperCase()}</span>
        <Link href={`/admin/projects/${project.id}/edit`} className="underline">
          Back to Editor
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-ink">{project.title}</h1>
      {project.subtitle && <p className="text-lg text-muted">{project.subtitle}</p>}
      <p className="text-base text-ink/85">{project.excerpt}</p>
      {project.problem_statement && (
        <div>
          <h2 className="text-lg font-bold text-ink">Problem</h2>
          <p className="mt-1 text-sm text-ink/85">{project.problem_statement}</p>
        </div>
      )}
      {project.proposed_solution && (
        <div>
          <h2 className="text-lg font-bold text-ink">Solution</h2>
          <p className="mt-1 text-sm text-ink/85">{project.proposed_solution}</p>
        </div>
      )}
      {project.body && <TipTapRenderer doc={project.body} />}
    </div>
  );
}
