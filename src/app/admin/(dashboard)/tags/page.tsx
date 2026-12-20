import { getTags } from "@/lib/data/store";
import { TagsClient } from "@/components/admin/TagsClient";

export default async function AdminTagsPage() {
  const tags = await getTags();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Tags</h1>
        <p className="mt-1 text-sm text-muted">
          Cross-cutting labels for filtering projects and insights.
        </p>
      </div>
      <TagsClient initial={tags} />
    </div>
  );
}
