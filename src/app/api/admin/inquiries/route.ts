import { NextResponse } from "next/server";
import { requireAdminSession } from "@/lib/auth/session";
import { getAllInquiries, updateInquiryStatus } from "@/lib/data/store";
import type { InquiryStatus } from "@/types/cms";

export async function GET() {
  try {
    await requireAdminSession();
    const inquiries = await getAllInquiries();
    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireAdminSession();
    const { id, status, notes } = (await request.json()) as {
      id?: string;
      status?: InquiryStatus;
      notes?: string | null;
    };
    if (!id || !status) {
      return NextResponse.json(
        { error: "ID and status are required" },
        { status: 400 }
      );
    }
    await updateInquiryStatus(id, status, notes, session.displayName);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
