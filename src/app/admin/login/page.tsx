"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Lock } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@speedyloop.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Sign in failed");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error while signing in");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface px-4">
      <div className="w-full max-w-md rounded-2xl border border-border bg-paper p-8 shadow-sm">
        <div className="flex items-center justify-between">
          <img
            src="/brand/logo-horizontal-color.svg"
            alt="KodexCanvas"
            className="h-6 w-auto"
          />
          <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-muted">
            <Lock className="h-3 w-3" />
            Admin
          </span>
        </div>

        <h1 className="mt-6 text-2xl font-bold text-ink">Sign in to CMS</h1>
        <p className="mt-1.5 text-sm text-muted">
          Private workspace for managing KodexCanvas projects, templates,
          articles, and inquiries.
        </p>

        {error && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-ink">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-ink">
              Password
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-1.5 w-full rounded-md border border-border bg-paper px-3.5 py-2.5 text-sm text-ink focus:border-blue focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-glossy w-full"
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="mt-6 rounded-lg border border-border bg-surface p-3.5 text-xs text-muted">
          <p className="font-semibold text-ink">Local Demo Credentials</p>
          <p className="mt-1">
            Email: <code>admin@speedyloop.com</code> · Password:{" "}
            <code>speedyloop-admin</code> (when Supabase env vars are not set).
          </p>
        </div>

        <div className="mt-5 text-center">
          <Link href="/" className="text-xs font-medium text-muted hover:text-ink">
            ← Return to public website
          </Link>
        </div>
      </div>
    </div>
  );
}
