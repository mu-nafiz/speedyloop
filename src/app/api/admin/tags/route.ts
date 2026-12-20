import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { createTag, getTags, removeTag } from "@/lib/data/store";
import { tagInputSchema } from "@/lib/validation/schemas";

export async function GET() {
  try {
    await requireAdminSession();
    const tags = await getTags();
    return NextResponse.json({ tags });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const body = await request.json();
    const parsed = tagInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid tag" },
        { status: 400 }
      );
    }
    const tag = await createTag(parsed.data, session.displayName);
    revalidatePath("/projects");
    revalidatePath("/insights");
    return NextResponse.json({ tag }, { status: 201 });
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
    await removeTag(id, session.displayName);
    revalidatePath("/projects");
    revalidatePath("/insights");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
