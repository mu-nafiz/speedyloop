"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, Image as ImageIcon, Loader2, Save, Trash2 } from "lucide-react";
import { TipTapEditor } from "@/components/admin/TipTapEditor";
import { MediaPickerModal } from "./MediaPickerModal";
import { RevisionHistoryPanel } from "./RevisionHistoryPanel";
import { slugify } from "@/lib/utils";
import type {
  Category,
  MediaItem,
  Post,
  PublishStatus,
  Tag,
  TipTapDoc,
} from "@/types/cms";

const EMPTY_DOC: TipTapDoc = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

export function PostForm({
  initial,
  categories,
  tags,
  media,
}: {
  initial?: Post;
  categories: Category[];
  tags: Tag[];
  media: MediaItem[];
}) {
  const router = useRouter();
  const isEditing = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [body, setBody] = useState<TipTapDoc>(initial?.body ?? EMPTY_DOC);
  const [status, setStatus] = useState<PublishStatus>(initial?.status ?? "draft");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [authorName, setAuthorName] = useState(
    initial?.author_name ?? "SpeedyLoop Research"
  );
  const [coverImageUrl, setCoverImageUrl] = useState(
    initial?.cover_image_url ?? "/og-image.png"
  );
  const [categoryIds, setCategoryIds] = useState<string[]>(
    initial?.category_ids ?? []
  );
  const [tagIds, setTagIds] = useState<string[]>(initial?.tag_ids ?? []);
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [metaDescription, setMetaDescription] = useState(
    initial?.meta_description ?? ""
  );
  const [canonicalUrl, setCanonicalUrl] = useState(initial?.canonical_url ?? "");
  const [scheduledAt, setScheduledAt] = useState(
    initial?.scheduled_at ? initial.scheduled_at.slice(0, 16) : ""
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [autosaveNote, setAutosaveNote] = useState<string | null>(null);

  const autosaveKey = `speedyloop-autosave-post-${initial?.id ?? "new"}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(
          autosaveKey,
          JSON.stringify({ title, slug, excerpt, body })
        );
        setAutosaveNote("Draft autosaved locally");
      } catch {
        // ignore storage quota errors
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [autosaveKey, title, slug, excerpt, body]);

  const toggleId = (list: string[], id: string, setter: (v: string[]) => void) => {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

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
        body,
        status: nextStatus,
        featured,
        author_name: authorName,
        cover_image_url: coverImageUrl || null,
        category_ids: categoryIds,
        tag_ids: tagIds,
        references_list: initial?.references_list ?? [],
        seo_title: seoTitle || null,
        meta_description: metaDescription || null,
        canonical_url: canonicalUrl || null,
        scheduled_at:
          nextStatus === "scheduled" && scheduledAt
            ? new Date(scheduledAt).toISOString()
            : null,
      };

      const res = await fetch(
        isEditing ? `/api/admin/posts/${initial!.id}` : "/api/admin/posts",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save article");
      } else {
        setStatus(data.post.status);
        setSavedMsg("Article saved.");
        if (!isEditing) {
          router.push(`/admin/posts/${data.post.id}/edit`);
        } else {
          router.refresh();
        }
      }
    } catch {
      setError("Network error while saving article");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Archive/delete "${initial.title}"?`)) return;
    setSaving(true);
    await fetch(`/api/admin/posts/${initial.id}`, { method: "DELETE" });
    router.push("/admin/posts");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/posts"
            className="text-xs font-medium text-muted hover:text-ink"
          >
            ← Back to Insights / Blog
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-ink">
            {isEditing ? "Edit Article" : "New Article"}
          </h1>
          {autosaveNote && (
            <p className="mt-0.5 text-[11px] text-muted">{autosaveNote}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isEditing && (
            <Link
              href={`/admin/preview/post/${initial!.id}`}
              target="_blank"
              className="btn-glossy btn-glossy-secondary btn-glossy-sm"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </Link>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave()}
            className="btn-glossy btn-glossy-secondary btn-glossy-sm"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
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
                Author Name
              </label>
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Excerpt *
            </label>
            <textarea
              rows={2}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold text-ink uppercase">
              Article Body
            </label>
            <TipTapEditor value={body} onChange={setBody} />
          </div>
        </div>

        <div className="space-y-5">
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
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {status === "scheduled" && (
              <div>
                <label className="block text-xs font-semibold text-muted">
                  Schedule Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
                />
              </div>
            )}

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              Featured article
            </label>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Featured Image</h2>
            <div className="flex gap-2">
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
                className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs"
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

          <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Categories & Tags</h2>
            <div className="space-y-1.5">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={categoryIds.includes(c.id)}
                    onChange={() => toggleId(categoryIds, c.id, setCategoryIds)}
                  />
                  {c.name}
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
              {tags.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleId(tagIds, t.id, setTagIds)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                    tagIds.includes(t.id)
                      ? "border-blue bg-blue-soft font-semibold text-blue"
                      : "border-border text-muted"
                  }`}
                >
                  #{t.name}
                </button>
              ))}
            </div>
          </div>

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
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Canonical URL (optional)
              </label>
              <input
                type="text"
                value={canonicalUrl}
                onChange={(e) => setCanonicalUrl(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
          </div>
          {isEditing && (
            <RevisionHistoryPanel entityType="post" entityId={initial!.id} />
          )}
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
