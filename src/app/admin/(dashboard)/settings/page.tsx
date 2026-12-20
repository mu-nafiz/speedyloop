import { getSiteSettings } from "@/lib/data/store";
import { SettingsClient } from "@/components/admin/SettingsClient";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Site Settings</h1>
        <p className="mt-1 text-sm text-muted">
          Manage company contact details, footer copy, social links, and SEO
          defaults.
        </p>
      </div>
      <SettingsClient initial={settings} />
    </div>
  );
}
