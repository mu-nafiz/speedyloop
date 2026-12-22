"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Image as ImageIcon, Loader2, Save, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import { MediaPickerModal } from "./MediaPickerModal";
import type { MediaItem, PublishStatus, Template } from "@/types/cms";

const TEMPLATE_TYPES: Template["template_type"][] = [
  "Website Template",
  "WordPress Theme",
  "WordPress Plugin",
  "UI Kit",
];

export function TemplateForm({
  initial,
  media,
}: {
  initial?: Template;
  media: MediaItem[];
}) {
  const router = useRouter();
  const isEditing = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [templateType, setTemplateType] = useState<Template["template_type"]>(
    initial?.template_type ?? "Website Template"
  );
  const [priceUsd, setPriceUsd] = useState(initial?.price_usd ?? 29);
  const [priceBdt, setPriceBdt] = useState(initial?.price_bdt ?? 3200);
  const [isFree, setIsFree] = useState(initial?.is_free ?? false);
  const [status, setStatus] = useState<PublishStatus>(initial?.status ?? "draft");
  const [featured, setFeatured] = useState(initial?.featured ?? true);
  const [sortOrder, setSortOrder] = useState(initial?.sort_order ?? 0);
  const [coverImageUrl, setCoverImageUrl] = useState(
    initial?.cover_image_url ?? "/og-image.png"
  );
  const [previewUrl, setPreviewUrl] = useState(initial?.preview_url ?? "");
  const [includedText, setIncludedText] = useState(
    (initial?.included_items ?? []).join("\n")
  );
  const [toolsText, setToolsText] = useState((initial?.tools ?? []).join(", "));
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [metaDescription, setMetaDescription] = useState(
    initial?.meta_description ?? ""
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);

  async function handleSave(overrideStatus?: PublishStatus) {
    setError(null);
    setSavedMsg(null);
    setSaving(true);
    const nextStatus = overrideStatus ?? status;

    try {
      const payload = {
        title,
        slug: slug || slugify(title),
        excerpt,
        description: description || null,
        template_type: templateType,
        price_usd: isFree ? 0 : Number(priceUsd) || 0,
        price_bdt: isFree ? 0 : Math.round(Number(priceBdt) || 0),
        is_free: isFree,
        status: nextStatus,
        featured,
        sort_order: Number(sortOrder) || 0,
        cover_image_url: coverImageUrl || null,
        preview_url: previewUrl || null,
        included_items: includedText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        tools: toolsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        seo_title: seoTitle || null,
        meta_description: metaDescription || null,
      };

      const res = await fetch(
        isEditing
          ? `/api/admin/templates/${initial!.id}`
          : "/api/admin/templates",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save template");
      } else {
        setStatus(data.template.status);
        setSavedMsg("Template saved.");
        if (!isEditing) {
          router.push(`/admin/templates/${data.template.id}/edit`);
        } else {
          router.refresh();
        }
      }
    } catch {
      setError("Network error while saving template");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Archive/delete "${initial.title}"?`)) return;
    setSaving(true);
    await fetch(`/api/admin/templates/${initial.id}`, { method: "DELETE" });
    router.push("/admin/templates");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/templates"
            className="text-xs font-medium text-muted hover:text-ink"
          >
            ← Back to Templates
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-ink">
            {isEditing ? "Edit Template" : "New Template"}
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave()}
            className="btn-glossy btn-glossy-secondary btn-glossy-sm"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            Save
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave("published")}
            className="btn-glossy btn-glossy-sm"
          >
            Publish Now
          </button>
          {isEditing && (
            <button
              type="button"
              disabled={saving}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {savedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-5 rounded-xl border border-border bg-paper p-6 lg:col-span-2">
          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!isEditing) setSlug(slugify(e.target.value));
              }}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Slug *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Template Category
              </label>
              <select
                value={templateType}
                onChange={(e) =>
                  setTemplateType(e.target.value as Template["template_type"])
                }
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              >
                {TEMPLATE_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Short Summary *
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Detailed Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              What&apos;s Included (one item per line)
            </label>
            <textarea
              rows={4}
              value={includedText}
              onChange={(e) => setIncludedText(e.target.value)}
              placeholder="Full Next.js source code&#10;Setup documentation&#10;n8n workflow JSON"
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="space-y-5">
          {/* Pricing */}
          <div className="space-y-4 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Pricing (USD & BDT)</h2>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={isFree}
                onChange={(e) => setIsFree(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              Free Template
            </label>
            {!isFree && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-muted">
                    Price (USD $)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={priceUsd}
                    onChange={(e) => setPriceUsd(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted">
                    Price (BDT ৳)
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={priceBdt}
                    onChange={(e) => setPriceBdt(Number(e.target.value))}
                    className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Publishing */}
          <div className="space-y-4 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Publishing</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              Featured on Home page
            </label>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* Media & Links */}
          <div className="space-y-4 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Cover & Stack</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Cover Image URL
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  className="w-full rounded-md border border-border px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-2 text-xs font-semibold text-ink hover:border-blue"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Pick
                </button>
              </div>
              {media.length > 0 && (
                <select
                  onChange={(e) => {
                    if (e.target.value) setCoverImageUrl(e.target.value);
                  }}
                  defaultValue=""
                  className="mt-2 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs"
                >
                  <option value="">Quick select...</option>
                  {media.map((m) => (
                    <option key={m.id} value={m.public_url}>
                      {m.file_name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Live Preview URL (optional)
              </label>
              <input
                type="text"
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
                placeholder="https://... or /"
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Tools / Stack (comma-separated)
              </label>
              <input
                type="text"
                value={toolsText}
                onChange={(e) => setToolsText(e.target.value)}
                placeholder="Next.js, TypeScript, n8n"
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
          </div>

          {/* SEO */}
          <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">SEO</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">
                SEO Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Meta Description
              </label>
              <textarea
                rows={2}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
          </div>
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={({ url }) => setCoverImageUrl(url)}
      />
    </div>
  );
}
