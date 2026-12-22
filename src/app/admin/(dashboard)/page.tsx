import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  FolderKanban,
  Image as ImageIcon,
  Inbox,
  Plus,
  Upload,
} from "lucide-react";
import {
  getAllInquiries,
  getAllMedia,
  getAllPosts,
  getAllProjects,
  getAuditLogs,
} from "@/lib/data/store";
import { formatDateTime } from "@/lib/utils";

export default async function AdminOverviewPage() {
  const [projects, posts, inquiries, media, auditLogs] = await Promise.all([
    getAllProjects(),
    getAllPosts(),
    getAllInquiries(),
    getAllMedia(),
    getAuditLogs(),
  ]);

  const allItems = [...projects, ...posts];
  const publishedCount = allItems.filter((i) => i.status === "published").length;
  const draftCount = allItems.filter((i) => i.status === "draft").length;
  const scheduledCount = allItems.filter((i) => i.status === "scheduled").length;
  const archivedCount = allItems.filter((i) => i.status === "archived").length;
  const totalContent = Math.max(1, allItems.length);

  const publishedProjects = projects.filter((p) => p.status === "published").length;
  const publishedPosts = posts.filter((p) => p.status === "published").length;
  const newInquiries = inquiries.filter((i) => i.status === "new").length;

  const attentionItems: Array<{ label: string; href: string }> = [];
  projects.forEach((p) => {
    if (!p.meta_description) {
      attentionItems.push({
        label: `Project "${p.title}" missing SEO description`,
        href: `/admin/projects/${p.id}/edit`,
      });
    }
  });
  posts.forEach((p) => {
    if (!p.meta_description) {
      attentionItems.push({
        label: `Article "${p.title}" missing SEO description`,
        href: `/admin/posts/${p.id}/edit`,
      });
    }
  });
  media.forEach((m) => {
    if (!m.alt_text) {
      attentionItems.push({
        label: `Media "${m.file_name}" missing alt text`,
        href: "/admin/media",
      });
    }
  });

  const totalAssetsChecked = projects.length + posts.length + media.length;
  const readyPct =
    totalAssetsChecked === 0
      ? 100
      : Math.max(
          0,
          Math.round(
            ((totalAssetsChecked - attentionItems.length) / totalAssetsChecked) *
              100
          )
        );

  const kpis = [
    {
      label: "Published Projects",
      value: publishedProjects,
      badge: `${projects.length} total`,
      badgeClass: "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400",
      sub: "Live on /projects",
      icon: FolderKanban,
    },
    {
      label: "Published Articles",
      value: publishedPosts,
      badge: `${posts.length} total`,
      badgeClass: "bg-blue-soft text-blue",
      sub: "Live on /insights",
      icon: FileText,
    },
    {
      label: "Draft & Scheduled",
      value: draftCount + scheduledCount,
      badge: `${scheduledCount} queued`,
      badgeClass: "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",
      sub: `${draftCount} drafts in progress`,
      icon: CheckCircle2,
    },
    {
      label: "Contact Inquiries",
      value: inquiries.length,
      badge: `${newInquiries} new`,
      badgeClass:
        newInquiries > 0
          ? "bg-blue-soft text-blue"
          : "bg-surface text-muted",
      sub: "From /contact form",
      icon: Inbox,
    },
    {
      label: "Media Assets",
      value: media.length,
      badge: "Library",
      badgeClass: "bg-surface text-muted",
      sub: "Reusable images",
      icon: ImageIcon,
    },
  ];

  const pipelineBars = [
    {
      label: "Published",
      count: publishedCount,
      pct: Math.round((publishedCount / totalContent) * 100),
      color: "bg-emerald-500",
    },
    {
      label: "Draft",
      count: draftCount,
      pct: Math.round((draftCount / totalContent) * 100),
      color: "bg-blue",
    },
    {
      label: "Scheduled",
      count: scheduledCount,
      pct: Math.round((scheduledCount / totalContent) * 100),
      color: "bg-yellow",
    },
    {
      label: "Archived",
      count: archivedCount,
      pct: Math.round((archivedCount / totalContent) * 100),
      color: "bg-muted/50",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            General metrics
          </h1>
          <p className="mt-1 text-sm text-muted">
            Real-time overview of KodexCanvas CMS content, inquiries, and SEO health.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/admin/projects/new" className="btn-glossy btn-glossy-sm">
            <Plus className="h-3.5 w-3.5" />
            New Project
          </Link>
          <Link
            href="/admin/posts/new"
            className="btn-glossy btn-glossy-secondary btn-glossy-sm"
          >
            <Plus className="h-3.5 w-3.5" />
            New Article
          </Link>
          <Link
            href="/admin/media"
            className="btn-glossy btn-glossy-secondary btn-glossy-sm"
          >
            <Upload className="h-3.5 w-3.5" />
            Upload Media
          </Link>
        </div>
      </div>

      {/* Row 1: 5 KPI Cards (inspired by reference dashboard) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-2xl border border-border bg-paper p-5 shadow-xs transition-colors"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted">
                  {kpi.label}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${kpi.badgeClass}`}
                >
                  {kpi.badge}
                </span>
              </div>
              <div className="mt-3 flex items-baseline justify-between">
                <span className="text-3xl font-bold tracking-tight text-ink tabular-nums">
                  {kpi.value}
                </span>
                <Icon className="h-4 w-4 text-muted/70" />
              </div>
              <p className="mt-2 text-xs text-muted">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Row 2: Activity Chart + Pipeline Bars */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Content & Activity Spline Card */}
        <div className="rounded-2xl border border-border bg-paper p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="text-base font-bold text-ink">
                Content & Operations Pulse
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Published items vs. incoming inquiries
              </p>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-[11px] text-muted">Published</p>
                <p className="text-xl font-bold text-ink tabular-nums">
                  {publishedCount}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-muted">Inquiries</p>
                <p className="text-xl font-bold text-ink tabular-nums">
                  {inquiries.length}
                </p>
              </div>
            </div>
          </div>

          {/* Clean SVG Area Trend Chart */}
          <div className="mt-6 h-44 w-full">
            <svg
              viewBox="0 0 600 160"
              className="h-full w-full overflow-visible"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="cmsAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#176bff" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#176bff" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[30, 70, 110, 145].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="600"
                  y2={y}
                  stroke="currentColor"
                  className="text-border"
                  strokeDasharray="4 4"
                />
              ))}
              {/* Area */}
              <path
                d="M0,120 C80,105 130,130 200,90 C270,50 340,85 410,55 C480,25 540,45 600,32 L600,150 L0,150 Z"
                fill="url(#cmsAreaGrad)"
              />
              {/* Main line */}
              <path
                d="M0,120 C80,105 130,130 200,90 C270,50 340,85 410,55 C480,25 540,45 600,32"
                fill="none"
                stroke="#176bff"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              {/* Secondary line */}
              <path
                d="M0,135 C90,130 160,115 240,122 C320,128 400,102 480,108 C540,112 570,98 600,95"
                fill="none"
                stroke="currentColor"
                className="text-muted/40"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Publishing Pipeline Bar Card */}
        <div className="rounded-2xl border border-border bg-paper p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-ink">
                Publishing Pipeline
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Distribution across all {allItems.length} entries
              </p>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400">
              {Math.round((publishedCount / totalContent) * 100)}% live
            </span>
          </div>

          <div className="mt-6 space-y-4">
            {pipelineBars.map((bar) => (
              <div key={bar.label}>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink">{bar.label}</span>
                  <span className="text-muted tabular-nums">
                    {bar.count} ({bar.pct}%)
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-surface">
                  <div
                    className={`h-full rounded-full ${bar.color}`}
                    style={{ width: `${Math.max(4, bar.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: SEO Readiness Gauge + Attention + Audit Log */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Readiness Arc Gauge */}
        <div className="flex flex-col items-center justify-between rounded-2xl border border-border bg-paper p-6 text-center lg:col-span-3">
          <div className="w-full text-left">
            <h2 className="text-base font-bold text-ink">SEO & Alt Readiness</h2>
            <p className="mt-0.5 text-xs text-muted">Metadata completeness</p>
          </div>

          <div className="relative my-6 flex items-center justify-center">
            <svg viewBox="0 0 180 100" className="w-44">
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="currentColor"
                className="text-surface"
                strokeWidth="14"
                strokeLinecap="round"
              />
              <path
                d="M 20 90 A 70 70 0 0 1 160 90"
                fill="none"
                stroke="#176bff"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={`${(readyPct / 100) * 220} 220`}
              />
            </svg>
            <div className="absolute bottom-1 text-center">
              <span className="text-3xl font-bold text-ink tabular-nums">
                {readyPct}%
              </span>
              <p className="text-[11px] text-muted">Complete</p>
            </div>
          </div>

          <p className="text-xs text-muted">
            {attentionItems.length === 0
              ? "All items have SEO & alt metadata."
              : `${attentionItems.length} item(s) need attention`}
          </p>
        </div>

        {/* Content Needing Attention */}
        <div className="rounded-2xl border border-border bg-paper p-6 lg:col-span-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-yellow" />
            <h2 className="text-base font-bold text-ink">Needs Attention</h2>
          </div>
          {attentionItems.length === 0 ? (
            <p className="mt-4 text-sm text-muted">
              Everything looks clean. No missing SEO descriptions or alt text.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {attentionItems.slice(0, 5).map((item, idx) => (
                <li key={idx}>
                  <Link
                    href={item.href}
                    className="flex items-center justify-between gap-2 rounded-xl border border-border bg-surface/60 px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-blue"
                  >
                    <span className="truncate">{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-muted" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Recent Activity */}
        <div className="rounded-2xl border border-border bg-paper p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-ink">Recent Activity</h2>
            <Link
              href="/admin/audit-log"
              className="text-xs font-semibold text-blue hover:underline"
            >
              View all
            </Link>
          </div>
          <ul className="mt-4 divide-y divide-border">
            {auditLogs.slice(0, 5).map((log) => (
              <li
                key={log.id}
                className="flex items-center justify-between gap-3 py-2.5 text-xs"
              >
                <div className="min-w-0">
                  <span className="font-semibold text-ink">
                    {log.actor_name}
                  </span>{" "}
                  <span className="text-muted">{log.action}</span>
                </div>
                <span className="shrink-0 text-muted">
                  {formatDateTime(log.created_at)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
