import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import {
  deleteTemplate,
  getTemplateById,
  upsertTemplate,
} from "@/lib/data/store";
import { templateInputSchema } from "@/lib/validation/schemas";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await params;
    const template = await getTemplateById(id);
    if (!template) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ template });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAdminSession();
    const { id } = await params;
    const body = await request.json();
    const parsed = templateInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid template data" },
        { status: 400 }
      );
    }

    const saved = await upsertTemplate(
      { ...parsed.data, id },
      session.displayName
    );
    revalidatePath("/");
    revalidatePath("/templates");
    revalidatePath(`/templates/${saved.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ template: saved });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to update template";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireAdminSession();
    const { id } = await params;
    await deleteTemplate(id, session.displayName);
    revalidatePath("/");
    revalidatePath("/templates");
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
