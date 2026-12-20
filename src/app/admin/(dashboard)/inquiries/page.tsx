import { getAllInquiries } from "@/lib/data/store";
import { InquiriesClient } from "@/components/admin/InquiriesClient";

export default async function AdminInquiriesPage() {
  const inquiries = await getAllInquiries();
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-ink">Contact Inquiries</h1>
        <p className="mt-1 text-sm text-muted">
          Review and track incoming discovery conversations.
        </p>
      </div>
      <InquiriesClient initial={inquiries} />
    </div>
  );
}
