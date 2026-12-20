import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { deletePost, getPostById, upsertPost } from "@/lib/data/store";
import { postInputSchema } from "@/lib/validation/schemas";
import { estimateReadingTime } from "@/lib/utils";
import type { TipTapDoc } from "@/types/cms";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdminSession();
    const { id } = await params;
    const post = await getPostById(id);
    if (!post) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
    return NextResponse.json({ post });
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
    const parsed = postInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid article data" },
        { status: 400 }
      );
    }

    const doc = parsed.data.body as TipTapDoc;
    const saved = await upsertPost(
      {
        ...parsed.data,
        id,
        body: doc,
        reading_time_minutes: estimateReadingTime(doc),
      },
      session.displayName
    );
    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath(`/insights/${saved.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: saved });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to update article";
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
    await deletePost(id, session.displayName);
    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
