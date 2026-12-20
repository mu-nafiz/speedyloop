"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import type { Category } from "@/types/cms";

export function CategoriesClient({ initial }: { initial: Category[] }) {
  const router = useRouter();
  const [categories, setCategories] = useState(initial);
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [contentType, setContentType] = useState<"all" | "project" | "post">("all");
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        slug: slug || slugify(name),
        content_type: contentType,
        description: description || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Failed to add category");
      return;
    }
    setCategories((prev) => [...prev, data.category]);
    setName("");
    setSlug("");
    setDescription("");
    router.refresh();
  }

  async function handleDelete(id: string) {
    if (!window.confirm("Delete this category?")) return;
    await fetch("/api/admin/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setCategories((prev) => prev.filter((c) => c.id !== id));
    router.refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-xl border border-border bg-paper p-5"
      >
        <h2 className="text-sm font-bold text-ink">Add Category</h2>
        {error && (
          <p className="rounded bg-red-50 px-3 py-2 text-xs text-red-700">{error}</p>
        )}
        <div>
          <label className="block text-xs font-semibold text-muted">Name</label>
          <input
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(slugify(e.target.value));
            }}
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">Slug</label>
          <input
            required
            value={slug}
            onChange={(e) => setSlug(slugify(e.target.value))}
            className="mt-1 w-full rounded-md border border-border px-3 py-2 font-mono text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">Applies To</label>
          <select
            value={contentType}
            onChange={(e) =>
              setContentType(e.target.value as "all" | "project" | "post")
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          >
            <option value="all">Projects & Articles</option>
            <option value="project">Projects Only</option>
            <option value="post">Articles Only</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            Description
          </label>
          <textarea
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <button
          type="submit"
          className="btn-glossy btn-glossy-sm"
        >
          <Plus className="h-3.5 w-3.5" />
          Create Category
        </button>
      </form>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper lg:col-span-2">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Scope</th>
              <th className="px-4 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {categories.map((c) => (
              <tr key={c.id}>
                <td className="px-4 py-3 font-medium text-ink">{c.name}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted">{c.slug}</td>
                <td className="px-4 py-3 text-xs text-muted capitalize">
                  {c.content_type}
                </td>
                <td className="px-4 py-3 text-right">
                  <button
                    type="button"
                    onClick={() => handleDelete(c.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Delete category"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
