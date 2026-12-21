import { getAllMedia } from "@/lib/data/store";
import { TemplateForm } from "@/components/admin/TemplateForm";

export default async function NewTemplatePage() {
  const media = await getAllMedia();
  return <TemplateForm media={media} />;
}
