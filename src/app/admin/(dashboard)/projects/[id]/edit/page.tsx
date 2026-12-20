import { notFound } from "next/navigation";
import {
  getAllMedia,
  getCategories,
  getProjectById,
  getTags,
} from "@/lib/data/store";
import { ProjectForm } from "@/components/admin/ProjectForm";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [project, categories, tags, media] = await Promise.all([
    getProjectById(id),
    getCategories(),
    getTags(),
    getAllMedia(),
  ]);

  if (!project) notFound();

  return (
    <ProjectForm
      initial={project}
      categories={categories}
      tags={tags}
      media={media}
    />
  );
}
