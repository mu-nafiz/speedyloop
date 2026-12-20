import { getAllMedia, getCategories, getTags } from "@/lib/data/store";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function NewProjectPage() {
  const [categories, tags, media] = await Promise.all([
    getCategories(),
    getTags(),
    getAllMedia(),
  ]);
  return <ProjectForm categories={categories} tags={tags} media={media} />;
}
