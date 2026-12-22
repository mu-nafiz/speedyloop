import Link from "next/link";
import { Plus } from "lucide-react";
import { getAllTemplates } from "@/lib/data/store";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { formatDate } from "@/lib/utils";

export default async function AdminTemplatesPage() {
  const templates = await getAllTemplates();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink">Templates</h1>
          <p className="mt-1 text-sm text-muted">
            Manage Website Templates, WordPress Themes, WordPress Plugins, and UI
            Kits with USD & BDT pricing.
          </p>
        </div>
        <Link href="/admin/templates/new" className="btn-glossy btn-glossy-sm">
          <Plus className="h-3.5 w-3.5" />
          New Template
        </Link>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Category</th>
              <th className="px-5 py-3">Price</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Updated</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {templates.map((t) => (
              <tr key={t.id} className="hover:bg-surface/40">
                <td className="px-5 py-3.5">
                  <Link
                    href={`/admin/templates/${t.id}/edit`}
                    className="font-semibold text-ink hover:text-blue"
                  >
                    {t.title}
                  </Link>
                  <p className="text-xs text-muted">/templates/{t.slug}</p>
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  {t.template_type}
                </td>
                <td className="px-5 py-3.5 font-mono text-xs text-ink">
                  {t.is_free
                    ? "Free"
                    : `$${t.price_usd} / ৳${t.price_bdt.toLocaleString("en-US")}`}
                </td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  {formatDate(t.updated_at)}
                </td>
                <td className="px-5 py-3.5 text-right text-xs">
                  <Link
                    href={`/admin/templates/${t.id}/edit`}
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
