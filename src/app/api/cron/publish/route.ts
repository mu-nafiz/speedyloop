import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { promoteDueScheduledContent } from "@/lib/data/store";

export async function POST(request: Request) {
  const cronSecret = process.env.CRON_SECRET;
  if (cronSecret) {
    const authHeader = request.headers.get("authorization");
    if (authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  const result = await promoteDueScheduledContent();
  if (result.publishedProjects > 0 || result.publishedPosts > 0) {
    revalidatePath("/");
    revalidatePath("/projects");
    revalidatePath("/insights");
    revalidatePath("/sitemap.xml");
  }

  return NextResponse.json({ ok: true, ...result });
}

export async function GET(request: Request) {
  return POST(request);
}
