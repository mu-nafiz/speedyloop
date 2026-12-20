import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { requireAdminSession } from "@/lib/auth/session";
import {
  addMediaItem,
  deleteMediaItem,
  getAllMedia,
  updateMediaMeta,
} from "@/lib/data/store";
import {
  createSupabaseAdminClient,
  getSupabaseStorageBucket,
} from "@/lib/supabase/admin";

const ALLOWED_MIME = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);
const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export async function GET() {
  try {
    await requireAdminSession();
    const media = await getAllMedia();
    return NextResponse.json({ media });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await requireAdminSession();
    const formData = await request.formData();
    const file = formData.get("file");
    const altText = String(formData.get("alt_text") || "").trim();
    const caption = String(formData.get("caption") || "").trim();

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "File is required" }, { status: 400 });
    }
    if (!ALLOWED_MIME.has(file.type)) {
      return NextResponse.json(
        { error: "Unsupported file type. Allowed: PNG, JPEG, WebP, GIF, SVG." },
        { status: 400 }
      );
    }
    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 5 MB limit." },
        { status: 400 }
      );
    }

    const ext = path.extname(file.name) || ".png";
    const safeName = `${Date.now()}-${crypto.randomUUID().slice(0, 6)}${ext}`;
    const bytes = Buffer.from(await file.arrayBuffer());

    const sb = createSupabaseAdminClient();
    let storagePath = `/uploads/${safeName}`;
    let publicUrl = `/uploads/${safeName}`;

    if (sb) {
      const bucket = getSupabaseStorageBucket();
      const objectPath = `uploads/${safeName}`;
      const { error: uploadError } = await sb.storage
        .from(bucket)
        .upload(objectPath, bytes, {
          contentType: file.type,
          upsert: false,
        });

      if (uploadError) {
        return NextResponse.json(
          { error: `Supabase storage upload failed: ${uploadError.message}` },
          { status: 500 }
        );
      }

      const { data: urlData } = sb.storage.from(bucket).getPublicUrl(objectPath);
      storagePath = objectPath;
      publicUrl = urlData.publicUrl;
    } else {
      const uploadsDir = path.join(process.cwd(), "public", "uploads");
      await fs.mkdir(uploadsDir, { recursive: true });
      await fs.writeFile(path.join(uploadsDir, safeName), bytes);
    }

    const item = await addMediaItem(
      {
        storage_path: storagePath,
        public_url: publicUrl,
        file_name: file.name,
        mime_type: file.type,
        file_size: file.size,
        alt_text: altText || file.name,
        caption: caption || null,
        uploaded_by: session.mode === "supabase" ? session.userId : null,
      },
      session.displayName
    );

    return NextResponse.json({ media: item }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Upload failed";
    return NextResponse.json(
      { error: message },
      { status: message === "Unauthorized" ? 401 : 400 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const session = await requireAdminSession();
    const { id, alt_text, caption, credit } = (await request.json()) as {
      id?: string;
      alt_text?: string;
      caption?: string | null;
      credit?: string | null;
    };
    if (!id) {
      return NextResponse.json({ error: "Media ID required" }, { status: 400 });
    }
    const updated = await updateMediaMeta(
      id,
      { alt_text, caption, credit },
      session.displayName
    );
    return NextResponse.json({ media: updated });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await requireAdminSession();
    const { id } = (await request.json()) as { id?: string };
    if (!id) {
      return NextResponse.json({ error: "Media ID required" }, { status: 400 });
    }
    const result = await deleteMediaItem(id, session.displayName);
    if (!result.ok) {
      return NextResponse.json({ error: result.reason }, { status: 409 });
    }

    const sb = createSupabaseAdminClient();
    if (sb && result.storagePath) {
      const bucket = getSupabaseStorageBucket();
      await sb.storage.from(bucket).remove([result.storagePath]);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
}
