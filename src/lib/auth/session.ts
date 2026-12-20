import crypto from "crypto";
import { cookies } from "next/headers";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import type { UserRole } from "@/types/cms";

export interface AdminSession {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
  mode: "supabase" | "demo";
}

const DEMO_COOKIE_NAME = "speedyloop_admin_session";

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET || "speedyloop-local-dev-secret-key"
  );
}

export function signDemoToken(payload: {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
  exp: number;
}): string {
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

export function verifyDemoToken(token: string): {
  userId: string;
  email: string;
  displayName: string;
  role: UserRole;
  exp: number;
} | null {
  try {
    const [data, sig] = token.split(".");
    if (!data || !sig) return null;
    const expected = crypto
      .createHmac("sha256", getSessionSecret())
      .update(data)
      .digest("base64url");
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(data, "base64url").toString("utf-8"));
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return null;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return null;

    const { data: profile } = await supabase
      .from("profiles")
      .select("display_name, role")
      .eq("id", user.id)
      .single();

    const role = (profile?.role as UserRole) || "editor";
    return {
      userId: user.id,
      email: user.email ?? "",
      displayName: profile?.display_name ?? user.email ?? "Admin",
      role,
      mode: "supabase",
    };
  }

  const cookieStore = await cookies();
  const token = cookieStore.get(DEMO_COOKIE_NAME)?.value;
  if (!token) return null;
  const payload = verifyDemoToken(token);
  if (!payload) return null;

  return {
    userId: payload.userId,
    email: payload.email,
    displayName: payload.displayName,
    role: payload.role,
    mode: "demo",
  };
}

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("Unauthorized");
  }
  return session;
}

export function getDemoCookieName(): string {
  return DEMO_COOKIE_NAME;
}
