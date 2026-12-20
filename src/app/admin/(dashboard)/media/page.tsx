import { getAllMedia } from "@/lib/data/store";
import { MediaClient } from "@/components/admin/MediaClient";

export default async function AdminMediaPage() {
  const media = await getAllMedia();
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Media Library</h1>
        <p className="mt-1 text-sm text-muted">
          Upload images, manage alt text, and reuse assets across projects and
          articles. Deletion is blocked while an image is referenced.
        </p>
      </div>
      <MediaClient initial={media} />
    </div>
  );
}
