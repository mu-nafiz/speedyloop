import { cn } from "@/lib/utils";
import type { PublishStatus } from "@/types/cms";

const STYLES: Record<PublishStatus, string> = {
  published: "bg-emerald-50 text-emerald-700 border-emerald-200",
  draft: "bg-surface text-muted border-border",
  scheduled: "bg-blue-soft text-blue border-blue/20",
  archived: "bg-amber-50 text-amber-800 border-amber-200",
};

export function StatusBadge({ status }: { status: PublishStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize",
        STYLES[status]
      )}
    >
      {status}
    </span>
  );
}
