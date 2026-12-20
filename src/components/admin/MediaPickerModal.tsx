"use client";

import { useEffect, useState } from "react";
import { Check, Loader2, Upload, X } from "lucide-react";
import type { MediaItem } from "@/types/cms";

export function MediaPickerModal({
  open,
  onClose,
  onSelect,
}: {
  open: boolean;
  onClose: () => void;
  onSelect: (item: { url: string; alt: string }) => void;
}) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [altText, setAltText] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setLoading(true);
    fetch("/api/admin/media")
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.media)) setItems(data.media);
      })
      .finally(() => setLoading(false));
  }, [open]);

  if (!open) return null;

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const input = form.elements.namedItem("file") as HTMLInputElement;
    const file = input?.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", altText || file.name);
      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        setItems((prev) => [data.media, ...prev]);
        setAltText("");
        form.reset();
        onSelect({
          url: data.media.public_url,
          alt: data.media.alt_text || data.media.file_name,
        });
        onClose();
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Media Picker"
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-border bg-paper shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <h2 className="text-base font-bold text-ink">
            Select or Upload Media
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted hover:bg-surface hover:text-ink"
            aria-label="Close modal"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Upload */}
        <form
          onSubmit={handleUpload}
          className="flex flex-wrap items-end gap-3 border-b border-border bg-surface/60 px-6 py-4"
        >
          <div className="flex-1 min-w-[180px]">
            <label className="block text-[11px] font-semibold text-muted">
              Upload new image
            </label>
            <input
              name="file"
              type="file"
              accept="image/*"
              required
              className="mt-1 block w-full text-xs text-ink"
            />
          </div>
          <div className="flex-1 min-w-[160px]">
            <label className="block text-[11px] font-semibold text-muted">
              Alt Text
            </label>
            <input
              type="text"
              value={altText}
              onChange={(e) => setAltText(e.target.value)}
              placeholder="Image description"
              className="mt-1 w-full rounded-md border border-border bg-paper px-2.5 py-1.5 text-xs"
            />
          </div>
          <button
            type="submit"
            disabled={uploading}
            className="btn-glossy btn-glossy-sm"
          >
            {uploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Upload className="h-3.5 w-3.5" />
            )}
            Upload & Insert
          </button>
        </form>

        {error && (
          <div className="bg-red-50 px-6 py-2 text-xs text-red-700">{error}</div>
        )}

        {/* Gallery */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <p className="py-10 text-center text-sm text-muted">
              Loading media library...
            </p>
          ) : items.length === 0 ? (
            <p className="py-10 text-center text-sm text-muted">
              No media uploaded yet.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-3">
              {items.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onSelect({
                      url: item.public_url,
                      alt: item.alt_text || item.file_name,
                    });
                    onClose();
                  }}
                  className="group overflow-hidden rounded-xl border border-border bg-paper text-left transition-all hover:border-blue hover:shadow-md"
                >
                  <div className="relative aspect-[16/10] bg-surface">
                    <img
                      src={item.public_url}
                      alt={item.alt_text}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute right-2 bottom-2 hidden items-center gap-1 rounded-full bg-blue px-2 py-0.5 text-[10px] font-semibold text-white group-hover:inline-flex">
                      <Check className="h-3 w-3" /> Select
                    </span>
                  </div>
                  <p className="truncate px-3 py-2 text-xs font-medium text-ink">
                    {item.file_name}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
