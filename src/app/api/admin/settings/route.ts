import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { requireAdminSession } from "@/lib/auth/session";
import { getSiteSettings, updateSiteSettings } from "@/lib/data/store";
import { siteSettingsSchema } from "@/lib/validation/schemas";

export async function GET() {
  try {
    await requireAdminSession();
    const settings = await getSiteSettings();
    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await requireAdminSession();
    if (session.role !== "owner" && session.role !== "admin") {
      return NextResponse.json(
        { error: "Only owners or admins can update site settings." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const parsed = siteSettingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings" },
        { status: 400 }
      );
    }

    const saved = await updateSiteSettings(parsed.data, session.displayName);
    revalidatePath("/");
    revalidatePath("/contact");
    return NextResponse.json({ settings: saved });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
