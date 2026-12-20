import { notFound } from "next/navigation";
import {
  getAllMedia,
  getCategories,
  getPostById,
  getTags,
} from "@/lib/data/store";
import { PostForm } from "@/components/admin/PostForm";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, categories, tags, media] = await Promise.all([
    getPostById(id),
    getCategories(),
    getTags(),
    getAllMedia(),
  ]);

  if (!post) notFound();

  return (
    <PostForm initial={post} categories={categories} tags={tags} media={media} />
  );
}
