import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { getRevisions, restoreRevision } from "@/lib/data/store";

export async function GET(request: Request) {
  try {
    await requireAdminSession();
    const { searchParams } = new URL(request.url);
    const entityType = searchParams.get("entityType") as "project" | "post" | null;
    const entityId = searchParams.get("entityId");
    if (!entityType || !entityId) {
      return NextResponse.json(
        { error: "entityType and entityId are required" },
        { status: 400 }
      );
    }
    const revisions = await getRevisions(entityType, entityId);
    return NextResponse.json({ revisions });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const { revisionId } = (await request.json()) as { revisionId?: string };
    if (!revisionId) {
      return NextResponse.json(
        { error: "revisionId is required" },
        { status: 400 }
      );
    }
    const restored = await restoreRevision(revisionId, session.displayName);
    if (!restored) {
      return NextResponse.json({ error: "Revision not found" }, { status: 404 });
    }
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/insights");
    return NextResponse.json({ ok: true, restored });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
