import { getAllMedia, getCategories, getTags } from "@/lib/data/store";
import { PostForm } from "@/components/admin/PostForm";

export default async function NewPostPage() {
  const [categories, tags, media] = await Promise.all([
    getCategories(),
    getTags(),
    getAllMedia(),
  ]);
  return <PostForm categories={categories} tags={tags} media={media} />;
}
