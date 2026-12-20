import { getAuditLogs } from "@/lib/data/store";
import { formatDateTime } from "@/lib/utils";

export default async function AdminAuditLogPage() {
  const logs = await getAuditLogs();

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Audit Log</h1>
        <p className="mt-1 text-sm text-muted">
          Chronological record of administrative changes and scheduled
          publishing events.
        </p>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border bg-paper">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-surface text-xs font-semibold text-muted uppercase">
            <tr>
              <th className="px-5 py-3">Time</th>
              <th className="px-5 py-3">Actor</th>
              <th className="px-5 py-3">Action</th>
              <th className="px-5 py-3">Entity</th>
              <th className="px-5 py-3">Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {logs.map((log) => (
              <tr key={log.id}>
                <td className="px-5 py-3 text-xs text-muted">
                  {formatDateTime(log.created_at)}
                </td>
                <td className="px-5 py-3 text-xs font-semibold text-ink">
                  {log.actor_name}
                </td>
                <td className="px-5 py-3 font-mono text-xs text-blue">
                  {log.action}
                </td>
                <td className="px-5 py-3 text-xs text-muted">
                  {log.entity_type}
                  {log.entity_id ? ` (${log.entity_id})` : ""}
                </td>
                <td className="px-5 py-3 font-mono text-xs text-muted">
                  {Object.keys(log.metadata).length > 0
                    ? JSON.stringify(log.metadata)
                    : "—"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
