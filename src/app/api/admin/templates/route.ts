import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { getAllTemplates, upsertTemplate } from "@/lib/data/store";
import { templateInputSchema } from "@/lib/validation/schemas";

export async function GET() {
  try {
    await requireAdminSession();
    const templates = await getAllTemplates();
    return NextResponse.json({ templates });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const body = await request.json();
    const parsed = templateInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid template data" },
        { status: 400 }
      );
    }

    const saved = await upsertTemplate(parsed.data, session.displayName);
    revalidatePath("/");
    revalidatePath("/templates");
    revalidatePath(`/templates/${saved.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ template: saved }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create template";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
