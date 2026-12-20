"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, Loader2, Trash2, Upload } from "lucide-react";
import { formatBytes } from "@/lib/utils";
import type { MediaItem } from "@/types/cms";

export function MediaClient({ initial }: { initial: MediaItem[] }) {
  const router = useRouter();
  const [items, setItems] = useState(initial);
  const [altText, setAltText] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleUpload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const form = e.currentTarget;
    const fileInput = form.elements.namedItem("file") as HTMLInputElement;
    const file = fileInput?.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("alt_text", altText);

      const res = await fetch("/api/admin/media", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        setItems((prev) => [data.media, ...prev]);
        setAltText("");
        form.reset();
        router.refresh();
      }
    } catch {
      setError("Network error during upload");
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    setError(null);
    if (!window.confirm("Delete this media file?")) return;
    const res = await fetch("/api/admin/media", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.error || "Cannot delete media");
      return;
    }
    setItems((prev) => prev.filter((m) => m.id !== id));
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleUpload}
        className="flex flex-wrap items-end gap-4 rounded-xl border border-border bg-paper p-5"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-semibold text-muted">
            Select Image (PNG, JPEG, WebP, GIF, SVG · max 5 MB)
          </label>
          <input
            name="file"
            type="file"
            accept="image/*"
            required
            className="mt-1.5 block w-full text-xs text-ink"
          />
        </div>
        <div className="flex-1 min-w-[200px]">
          <label className="block text-xs font-semibold text-muted">
            Alt Text
          </label>
          <input
            type="text"
            value={altText}
            onChange={(e) => setAltText(e.target.value)}
            placeholder="Describe the image for accessibility"
            className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <button
          type="submit"
          disabled={uploading}
          className="btn-glossy btn-glossy-sm"
        >
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          Upload
        </button>
      </form>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <div
            key={item.id}
            className="overflow-hidden rounded-xl border border-border bg-paper"
          >
            <div className="aspect-[16/10] bg-surface">
              <img
                src={item.public_url}
                alt={item.alt_text}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="p-4 text-xs">
              <p className="truncate font-semibold text-ink">{item.file_name}</p>
              <p className="mt-0.5 text-muted">
                {formatBytes(item.file_size)} · Alt: {item.alt_text || "Missing"}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(item.public_url);
                    setCopiedId(item.id);
                    setTimeout(() => setCopiedId(null), 1500);
                  }}
                  className="inline-flex items-center gap-1 font-medium text-blue hover:underline"
                >
                  <Copy className="h-3.5 w-3.5" />
                  {copiedId === item.id ? "Copied!" : "Copy URL"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:text-red-800"
                  title="Delete media"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
