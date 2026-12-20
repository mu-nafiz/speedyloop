"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { History, RotateCcw } from "lucide-react";
import { formatDateTime } from "@/lib/utils";
import type { ContentRevision } from "@/types/cms";

export function RevisionHistoryPanel({
  entityType,
  entityId,
}: {
  entityType: "project" | "post";
  entityId: string;
}) {
  const router = useRouter();
  const [revisions, setRevisions] = useState<ContentRevision[]>([]);
  const [restoringId, setRestoringId] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/admin/revisions?entityType=${entityType}&entityId=${entityId}`)
      .then((r) => r.json())
      .then((data) => {
        if (Array.isArray(data.revisions)) setRevisions(data.revisions);
      })
      .catch(() => {});
  }, [entityType, entityId]);

  async function handleRestore(revId: string) {
    if (!window.confirm("Restore this previous version? Current unsaved edits will be replaced.")) {
      return;
    }
    setRestoringId(revId);
    try {
      const res = await fetch("/api/admin/revisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ revisionId: revId }),
      });
      if (res.ok) {
        router.refresh();
        window.location.reload();
      }
    } finally {
      setRestoringId(null);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
      <div className="flex items-center gap-2">
        <History className="h-4 w-4 text-blue" />
        <h2 className="text-sm font-bold text-ink">Revision History</h2>
      </div>
      {revisions.length === 0 ? (
        <p className="text-xs text-muted">
          Previous snapshots appear here each time you save updates.
        </p>
      ) : (
        <ul className="max-h-56 space-y-2 overflow-y-auto pr-1">
          {revisions.slice(0, 8).map((rev) => (
            <li
              key={rev.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface/60 px-3 py-2 text-xs"
            >
              <div className="min-w-0">
                <p className="truncate font-semibold text-ink">{rev.title}</p>
                <p className="text-[11px] text-muted">
                  {rev.actor_name} · {formatDateTime(rev.created_at)}
                </p>
              </div>
              <button
                type="button"
                disabled={restoringId === rev.id}
                onClick={() => handleRestore(rev.id)}
                className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-paper px-2 py-1 text-[11px] font-semibold text-ink hover:border-blue hover:text-blue"
              >
                <RotateCcw className="h-3 w-3" />
                {restoringId === rev.id ? "..." : "Restore"}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
