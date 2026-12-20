import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import {
  createCategory,
  getCategories,
  removeCategory,
} from "@/lib/data/store";
import { categoryInputSchema } from "@/lib/validation/schemas";

export async function GET() {
  try {
    await requireAdminSession();
    const categories = await getCategories();
    return NextResponse.json({ categories });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const body = await request.json();
    const parsed = categoryInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category" },
        { status: 400 }
      );
    }
    const category = await createCategory(parsed.data, session.displayName);
    revalidatePath("/projects");
    revalidatePath("/insights");
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await requireAdminSession();
    const { id } = (await request.json()) as { id?: string };
    if (!id) {
      return NextResponse.json({ error: "ID required" }, { status: 400 });
    }
    await removeCategory(id, session.displayName);
    revalidatePath("/projects");
    revalidatePath("/insights");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
