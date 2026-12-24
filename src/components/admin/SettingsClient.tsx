"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import type { SiteSettings } from "@/types/cms";

export function SettingsClient({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [settings, setSettings] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMsg(null);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to update settings");
      } else {
        setMsg("Site settings saved.");
        router.refresh();
      }
    } catch {
      setError("Network error while saving settings");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-6 rounded-xl border border-border bg-paper p-6">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {msg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {msg}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-muted">
            Company Name
          </label>
          <input
            value={settings.company_name}
            onChange={(e) =>
              setSettings({ ...settings, company_name: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            Contact Email
          </label>
          <input
            type="email"
            value={settings.contact_email}
            onChange={(e) =>
              setSettings({ ...settings, contact_email: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            WhatsApp Number (for Template Orders)
          </label>
          <input
            type="text"
            placeholder="+8801700000000"
            value={settings.whatsapp_number ?? ""}
            onChange={(e) =>
              setSettings({ ...settings, whatsapp_number: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted">Tagline</label>
        <input
          value={settings.tagline}
          onChange={(e) => setSettings({ ...settings, tagline: e.target.value })}
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-muted">
          Footer Description
        </label>
        <textarea
          rows={3}
          value={settings.description}
          onChange={(e) =>
            setSettings({ ...settings, description: e.target.value })
          }
          className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-muted">
            Location Note
          </label>
          <input
            value={settings.location}
            onChange={(e) =>
              setSettings({ ...settings, location: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            Availability Note
          </label>
          <input
            value={settings.availability_note}
            onChange={(e) =>
              setSettings({ ...settings, availability_note: e.target.value })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-muted">
            GitHub URL
          </label>
          <input
            value={settings.social_links.github ?? ""}
            onChange={(e) =>
              setSettings({
                ...settings,
                social_links: {
                  ...settings.social_links,
                  github: e.target.value,
                },
              })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            LinkedIn URL
          </label>
          <input
            value={settings.social_links.linkedin ?? ""}
            onChange={(e) =>
              setSettings({
                ...settings,
                social_links: {
                  ...settings.social_links,
                  linkedin: e.target.value,
                },
              })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            Instagram URL
          </label>
          <input
            value={settings.social_links.instagram ?? ""}
            onChange={(e) =>
              setSettings({
                ...settings,
                social_links: {
                  ...settings.social_links,
                  instagram: e.target.value,
                },
              })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            Facebook URL
          </label>
          <input
            value={settings.social_links.facebook ?? ""}
            onChange={(e) =>
              setSettings({
                ...settings,
                social_links: {
                  ...settings.social_links,
                  facebook: e.target.value,
                },
              })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-muted">
            YouTube URL
          </label>
          <input
            value={settings.social_links.youtube ?? ""}
            onChange={(e) =>
              setSettings({
                ...settings,
                social_links: {
                  ...settings.social_links,
                  youtube: e.target.value,
                },
              })
            }
            className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="btn-glossy btn-glossy-sm"
      >
        {saving ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : (
          <Save className="h-3.5 w-3.5" />
        )}
        Save Settings
      </button>
    </form>
  );
}
