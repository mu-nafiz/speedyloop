import { getProfiles } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";

export default async function AdminUsersPage() {
  const profiles = await getProfiles();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Users & Roles</h1>
        <p className="mt-1 text-sm text-muted">
          Role-based access model (Owner, Admin, Editor, Contributor). Add
          additional users via Supabase Auth when deployed.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-5 py-3">Name</th>
              <th className="px-5 py-3">Email</th>
              <th className="px-5 py-3">Role</th>
              <th className="px-5 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {profiles.map((p) => (
              <tr key={p.id}>
                <td className="px-5 py-3.5 font-semibold text-ink">
                  {p.display_name}
                </td>
                <td className="px-5 py-3.5 text-muted">{p.email}</td>
                <td className="px-5 py-3.5">
                  <span className="rounded-full bg-blue-soft px-2.5 py-0.5 text-xs font-semibold text-blue capitalize">
                    {p.role}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-xs text-muted">
                  {formatDate(p.created_at)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
