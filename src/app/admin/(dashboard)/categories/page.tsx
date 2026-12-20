import { getCategories } from "@/lib/data/store";
import { CategoriesClient } from "@/components/admin/CategoriesClient";

export default async function AdminCategoriesPage() {
  const categories = await getCategories();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Categories</h1>
        <p className="mt-1 text-sm text-muted">
          Organize projects and articles into clear topic pillars.
        </p>
      </div>
      <CategoriesClient initial={categories} />
    </div>
  );
}
