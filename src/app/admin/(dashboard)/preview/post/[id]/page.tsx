import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostById } from "@/lib/data/store";
import { TipTapRenderer } from "@/components/site/TipTapRenderer";

export default async function AdminPostPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) notFound();

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-xl border border-border bg-paper p-8">
      <div className="flex items-center justify-between rounded-lg bg-yellow/20 px-4 py-2 text-xs font-semibold text-ink">
        <span>PREVIEW MODE — Status: {post.status.toUpperCase()}</span>
        <Link href={`/admin/posts/${post.id}/edit`} className="underline">
          Back to Editor
        </Link>
      </div>
      <h1 className="text-3xl font-bold text-ink">{post.title}</h1>
      <p className="text-base text-muted">{post.excerpt}</p>
      <TipTapRenderer doc={post.body} />
    </div>
  );
}
