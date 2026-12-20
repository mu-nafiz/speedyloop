"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { formatDateTime } from "@/lib/utils";
import type { ContactInquiry, InquiryStatus } from "@/types/cms";

const STATUSES: InquiryStatus[] = [
  "new",
  "in_progress",
  "responded",
  "archived",
  "spam",
];

export function InquiriesClient({ initial }: { initial: ContactInquiry[] }) {
  const router = useRouter();
  const [inquiries, setInquiries] = useState(initial);

  async function updateStatus(id: string, status: InquiryStatus) {
    await fetch("/api/admin/inquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
    router.refresh();
  }

  if (inquiries.length === 0) {
    return (
      <div className="rounded-xl border border-border bg-paper p-10 text-center text-sm text-muted">
        No contact inquiries received yet. Submissions from <code>/contact</code>{" "}
        will appear here.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {inquiries.map((inq) => (
        <div
          key={inq.id}
          className="rounded-xl border border-border bg-paper p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-ink">
                {inq.name}{" "}
                {inq.company && (
                  <span className="font-normal text-muted">· {inq.company}</span>
                )}
              </h3>
              <p className="mt-0.5 text-xs text-muted">
                {inq.email} · {inq.project_type} · {formatDateTime(inq.created_at)}
              </p>
            </div>
            <select
              value={inq.status}
              onChange={(e) =>
                updateStatus(inq.id, e.target.value as InquiryStatus)
              }
              className="rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-ink capitalize"
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s.replace("_", " ")}
                </option>
              ))}
            </select>
          </div>
          <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-ink/85">
            {inq.message}
          </p>
        </div>
      ))}
    </div>
  );
}
