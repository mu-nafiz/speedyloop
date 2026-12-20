import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllProjects } from "@/lib/data/store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/utils";

export default async function AdminProjectsPage() {
  const projects = await getAllProjects();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Projects</h1>
          <p className="mt-1 text-sm text-muted">
            Create, preview, schedule, and publish case studies and prototypes.
          </p>
        </div>
        <Link
          href="/admin/projects/new"
          className="btn-glossy btn-glossy-sm"
        >
          <Plus className="h-3.5 w-3.5" />
          New Project
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Updated</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {projects.map((p) => (
              <tr key={p.id} className="hover:bg-surface/40">
                <td className="px-5 py-3.5">
                  <Link
                    href={`/admin/projects/${p.id}/edit`}
                    className="font-semibold text-ink hover:text-blue"
                  >
                    {p.title}
                  </Link>
                  <p className="text-xs text-muted">/projects/{p.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">{p.project_type}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  {formatDate(p.updated_at)}
                </td>
                <td className="px-5 py-3.5 text-right text-xs">
                  <Link
                    href={`/admin/projects/${p.id}/edit`}
                    className="font-semibold text-blue hover:underline"
                  >
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
