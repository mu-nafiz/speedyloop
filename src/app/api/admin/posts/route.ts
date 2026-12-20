import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { getAllPosts, upsertPost } from "@/lib/data/store";
import { postInputSchema } from "@/lib/validation/schemas";
import { estimateReadingTime } from "@/lib/utils";
import type { TipTapDoc } from "@/types/cms";

export async function GET() {
  try {
    await requireAdminSession();
    const posts = await getAllPosts();
    return NextResponse.json({ posts });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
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
        body: doc,
        reading_time_minutes: estimateReadingTime(doc),
      },
      session.displayName
    );
    revalidatePath("/");
    revalidatePath("/insights");
    revalidatePath(`/insights/${saved.slug}`);
    revalidatePath("/sitemap.xml");

    return NextResponse.json({ post: saved }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Failed to create article";
    const status = message === "Unauthorized" ? 401 : 400;
    return NextResponse.json({ error: message }, { status });
  }
}
