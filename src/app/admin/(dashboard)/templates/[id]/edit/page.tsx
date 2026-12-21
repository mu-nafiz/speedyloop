import { notFound } from "next/navigation";
import { getAllMedia, getTemplateById } from "@/lib/data/store";
import { TemplateForm } from "@/components/admin/TemplateForm";

export default async function EditTemplatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [template, media] = await Promise.all([
    getTemplateById(id),
    getAllMedia(),
  ]);

  if (!template) notFound();

  return <TemplateForm initial={template} media={media} />;
}
