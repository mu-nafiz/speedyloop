import { NextResponse } from "next/server";
import { contactInquirySchema } from "@/lib/validation/schemas";
import { createContactInquiry } from "@/lib/data/store";

// Simple in-memory IP rate limit (5 requests per 10 minutes)
const rateMap = new Map<string, { count: number; resetAt: number }>();

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";
    const now = Date.now();
    const record = rateMap.get(ip);
    if (record && record.resetAt > now) {
      if (record.count >= 5) {
        return NextResponse.json(
          { error: "Too many submissions. Please wait a few minutes and try again." },
          { status: 429 }
        );
      }
      record.count += 1;
    } else {
      rateMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    }

    const body = await request.json();
    const parsed = contactInquirySchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid input";
      return NextResponse.json({ error: firstIssue }, { status: 400 });
    }

    if (parsed.data.honeypot && parsed.data.honeypot.length > 0) {
      return NextResponse.json({ ok: true });
    }

    const created = await createContactInquiry({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company ?? null,
      website: parsed.data.website ?? null,
      project_type: parsed.data.project_type,
      preferred_platform: parsed.data.preferred_platform ?? null,
      budget: parsed.data.budget ?? null,
      timeline: parsed.data.timeline ?? null,
      message: parsed.data.message,
      consent_at: new Date().toISOString(),
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to process your inquiry." },
      { status: 500 }
    );
  }
}
