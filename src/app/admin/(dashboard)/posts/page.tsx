import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllPosts } from "@/lib/data/store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/utils";

export default async function AdminPostsPage() {
  const posts = await getAllPosts();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Insights / Blog</h1>
          <p className="mt-1 text-sm text-muted">
            Write, preview, schedule, and publish articles and research notes.
          </p>
        </div>
        <Link
          href="/admin/posts/new"
          className="btn-glossy btn-glossy-sm"
        >
          <Plus className="h-3.5 w-3.5" />
          New Article
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Author</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Updated</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {posts.map((p) => (
              <tr key={p.id} className="hover:bg-surface/40">
                <td className="px-5 py-3.5">
                  <Link
                    href={`/admin/posts/${p.id}/edit`}
                    className="font-semibold text-ink hover:text-blue"
                  >
                    {p.title}
                  </Link>
                  <p className="text-xs text-muted">/insights/{p.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">{p.author_name}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={p.status} />
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  {formatDate(p.updated_at)}
                </td>
                <td className="px-5 py-3.5 text-right text-xs">
                  <Link
                    href={`/admin/posts/${p.id}/edit`}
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
