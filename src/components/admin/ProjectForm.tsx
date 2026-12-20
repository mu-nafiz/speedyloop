"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, Image as ImageIcon, Loader2, Save, Trash2 } from "lucide-react";
import { slugify } from "@/lib/utils";
import { MediaPickerModal } from "./MediaPickerModal";
import { RevisionHistoryPanel } from "./RevisionHistoryPanel";
import type { Category, MediaItem, Project, PublishStatus, Tag } from "@/types/cms";

const PROJECT_TYPES: Project["project_type"][] = [
  "Client Project",
  "Internal Build",
  "Prototype",
  "Research Experiment",
  "Case Study",
  "Product Demo",
];

export function ProjectForm({
  initial,
  categories,
  tags,
  media,
}: {
  initial?: Project;
  categories: Category[];
  tags: Tag[];
  media: MediaItem[];
}) {
  const router = useRouter();
  const isEditing = Boolean(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [subtitle, setSubtitle] = useState(initial?.subtitle ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [projectType, setProjectType] = useState<Project["project_type"]>(
    initial?.project_type ?? "Internal Build"
  );
  const [industry, setIndustry] = useState(initial?.industry ?? "");
  const [status, setStatus] = useState<PublishStatus>(initial?.status ?? "draft");
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  const [sortOrder, setSortOrder] = useState(initial?.sort_order ?? 0);
  const [coverImageUrl, setCoverImageUrl] = useState(
    initial?.cover_image_url ?? "/og-image.png"
  );
  const [problemStatement, setProblemStatement] = useState(
    initial?.problem_statement ?? ""
  );
  const [goals, setGoals] = useState(initial?.goals ?? "");
  const [constraints, setConstraints] = useState(initial?.constraints ?? "");
  const [proposedSolution, setProposedSolution] = useState(
    initial?.proposed_solution ?? ""
  );
  const [architecture, setArchitecture] = useState(initial?.architecture ?? "");
  const [implementationNotes, setImplementationNotes] = useState(
    initial?.implementation_notes ?? ""
  );
  const [testingApproach, setTestingApproach] = useState(
    initial?.testing_approach ?? ""
  );
  const [toolsText, setToolsText] = useState((initial?.tools ?? []).join(", "));
  const [resultsText, setResultsText] = useState(
    (initial?.results ?? []).join("\n")
  );
  const [limitations, setLimitations] = useState(initial?.limitations ?? "");
  const [demoUrl, setDemoUrl] = useState(initial?.demo_url ?? "");
  const [repositoryUrl, setRepositoryUrl] = useState(
    initial?.repository_url ?? ""
  );
  const [categoryIds, setCategoryIds] = useState<string[]>(
    initial?.category_ids ?? []
  );
  const [tagIds, setTagIds] = useState<string[]>(initial?.tag_ids ?? []);
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [metaDescription, setMetaDescription] = useState(
    initial?.meta_description ?? ""
  );
  const [scheduledAt, setScheduledAt] = useState(
    initial?.scheduled_at ? initial.scheduled_at.slice(0, 16) : ""
  );

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [autosaveNote, setAutosaveNote] = useState<string | null>(null);

  const autosaveKey = `speedyloop-autosave-project-${initial?.id ?? "new"}`;

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(
          autosaveKey,
          JSON.stringify({ title, subtitle, slug, excerpt, problemStatement, goals, constraints, proposedSolution, architecture })
        );
        setAutosaveNote("Draft autosaved locally");
      } catch {
        // ignore storage quota errors
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [autosaveKey, title, subtitle, slug, excerpt, problemStatement, goals, constraints, proposedSolution, architecture]);

  const toggleId = (list: string[], id: string, setter: (v: string[]) => void) => {
    setter(list.includes(id) ? list.filter((i) => i !== id) : [...list, id]);
  };

  async function handleSave(overrideStatus?: PublishStatus) {
    setError(null);
    setSavedMsg(null);
    setSaving(true);
    const nextStatus = overrideStatus ?? status;

    try {
      const payload = {
        title,
        subtitle: subtitle || null,
        slug: slug || slugify(title),
        excerpt,
        project_type: projectType,
        industry: industry || null,
        status: nextStatus,
        featured,
        sort_order: Number(sortOrder) || 0,
        cover_image_url: coverImageUrl || null,
        problem_statement: problemStatement || null,
        goals: goals || null,
        constraints: constraints || null,
        proposed_solution: proposedSolution || null,
        architecture: architecture || null,
        implementation_notes: implementationNotes || null,
        testing_approach: testingApproach || null,
        tools: toolsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        results: resultsText
          .split("\n")
          .map((r) => r.trim())
          .filter(Boolean),
        limitations: limitations || null,
        demo_url: demoUrl || null,
        repository_url: repositoryUrl || null,
        category_ids: categoryIds,
        tag_ids: tagIds,
        seo_title: seoTitle || null,
        meta_description: metaDescription || null,
        scheduled_at:
          nextStatus === "scheduled" && scheduledAt
            ? new Date(scheduledAt).toISOString()
            : null,
      };

      const res = await fetch(
        isEditing ? `/api/admin/projects/${initial!.id}` : "/api/admin/projects",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save project");
      } else {
        setStatus(data.project.status);
        setSavedMsg("Project saved.");
        if (!isEditing) {
          router.push(`/admin/projects/${data.project.id}/edit`);
        } else {
          router.refresh();
        }
      }
    } catch {
      setError("Network error while saving project");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete() {
    if (!initial) return;
    if (!window.confirm(`Archive/delete "${initial.title}"?`)) return;
    setSaving(true);
    await fetch(`/api/admin/projects/${initial.id}`, { method: "DELETE" });
    router.push("/admin/projects");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/projects"
            className="text-xs font-medium text-muted hover:text-ink"
          >
            ← Back to Projects
          </Link>
          <h1 className="mt-1 text-2xl font-bold text-ink">
            {isEditing ? "Edit Project" : "New Project"}
          </h1>
          {autosaveNote && (
            <p className="mt-0.5 text-[11px] text-muted">{autosaveNote}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isEditing && (
            <Link
              href={`/admin/preview/project/${initial!.id}`}
              target="_blank"
              className="btn-glossy btn-glossy-secondary btn-glossy-sm"
            >
              <Eye className="h-3.5 w-3.5" />
              Preview
            </Link>
          )}
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave()}
            className="btn-glossy btn-glossy-secondary btn-glossy-sm"
          >
            {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
            Save
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => handleSave("published")}
            className="btn-glossy btn-glossy-sm"
          >
            Publish Now
          </button>
          {isEditing && (
            <button
              type="button"
              disabled={saving}
              onClick={handleDelete}
              className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {error}
        </div>
      )}
      {savedMsg && (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          {savedMsg}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main fields */}
        <div className="space-y-5 rounded-xl border border-border bg-paper p-6 lg:col-span-2">
          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                if (!isEditing) setSlug(slugify(e.target.value));
              }}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Slug *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 font-mono text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Project Type
              </label>
              <select
                value={projectType}
                onChange={(e) =>
                  setProjectType(e.target.value as Project["project_type"])
                }
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              >
                {PROJECT_TYPES.map((pt) => (
                  <option key={pt} value={pt}>
                    {pt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Subtitle
            </label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Short Summary *
            </label>
            <textarea
              rows={3}
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Problem Statement
            </label>
            <textarea
              rows={3}
              value={problemStatement}
              onChange={(e) => setProblemStatement(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Goals
              </label>
              <textarea
                rows={3}
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Constraints
              </label>
              <textarea
                rows={3}
                value={constraints}
                onChange={(e) => setConstraints(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Solution Design
            </label>
            <textarea
              rows={3}
              value={proposedSolution}
              onChange={(e) => setProposedSolution(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Architecture / Workflow Steps
            </label>
            <textarea
              rows={4}
              value={architecture}
              onChange={(e) => setArchitecture(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 font-mono text-xs"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Implementation Notes
              </label>
              <textarea
                rows={3}
                value={implementationNotes}
                onChange={(e) => setImplementationNotes(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-ink uppercase">
                Testing & Evaluation
              </label>
              <textarea
                rows={3}
                value={testingApproach}
                onChange={(e) => setTestingApproach(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Observed Results (one per line)
            </label>
            <textarea
              rows={3}
              value={resultsText}
              onChange={(e) => setResultsText(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-ink uppercase">
              Limitations & Scope Notes
            </label>
            <textarea
              rows={2}
              value={limitations}
              onChange={(e) => setLimitations(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-border px-3 py-2 text-sm"
            />
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          <div className="space-y-4 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Publishing</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as PublishStatus)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              >
                <option value="draft">Draft</option>
                <option value="scheduled">Scheduled</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            {status === "scheduled" && (
              <div>
                <label className="block text-xs font-semibold text-muted">
                  Schedule Date & Time
                </label>
                <input
                  type="datetime-local"
                  value={scheduledAt}
                  onChange={(e) => setScheduledAt(e.target.value)}
                  className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
                />
              </div>
            )}

            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 rounded border-border"
              />
              Featured on Home page
            </label>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Sort Order
              </label>
              <input
                type="number"
                value={sortOrder}
                onChange={(e) => setSortOrder(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-4 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Cover & Links</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Cover Image URL
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  className="w-full rounded-md border border-border px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setPickerOpen(true)}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-border bg-surface px-2.5 py-2 text-xs font-semibold text-ink hover:border-blue"
                >
                  <ImageIcon className="h-3.5 w-3.5" />
                  Pick
                </button>
              </div>
              {media.length > 0 && (
                <select
                  onChange={(e) => {
                    if (e.target.value) setCoverImageUrl(e.target.value);
                  }}
                  defaultValue=""
                  className="mt-2 w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-xs"
                >
                  <option value="">Quick select...</option>
                  {media.map((m) => (
                    <option key={m.id} value={m.public_url}>
                      {m.file_name}
                    </option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Industry
              </label>
              <input
                type="text"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Tools (comma-separated)
              </label>
              <input
                type="text"
                value={toolsText}
                onChange={(e) => setToolsText(e.target.value)}
                placeholder="TypeScript, Zod, PostgreSQL"
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Demo URL (optional)
              </label>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-muted">
                Repository URL (optional)
              </label>
              <input
                type="url"
                value={repositoryUrl}
                onChange={(e) => setRepositoryUrl(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">Categories & Tags</h2>
            <div className="space-y-1.5">
              {categories.map((c) => (
                <label key={c.id} className="flex items-center gap-2 text-xs">
                  <input
                    type="checkbox"
                    checked={categoryIds.includes(c.id)}
                    onChange={() => toggleId(categoryIds, c.id, setCategoryIds)}
                  />
                  {c.name}
                </label>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5 border-t border-border pt-3">
              {tags.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => toggleId(tagIds, t.id, setTagIds)}
                  className={`rounded-full border px-2.5 py-0.5 text-[11px] ${
                    tagIds.includes(t.id)
                      ? "border-blue bg-blue-soft font-semibold text-blue"
                      : "border-border text-muted"
                  }`}
                >
                  #{t.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-border bg-paper p-5">
            <h2 className="text-sm font-bold text-ink">SEO</h2>
            <div>
              <label className="block text-xs font-semibold text-muted">
                SEO Title
              </label>
              <input
                type="text"
                value={seoTitle}
                onChange={(e) => setSeoTitle(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-muted">
                Meta Description
              </label>
              <textarea
                rows={3}
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                className="mt-1 w-full rounded-md border border-border px-3 py-2 text-xs"
              />
            </div>
          </div>
          {isEditing && (
            <RevisionHistoryPanel entityType="project" entityId={initial!.id} />
          )}
        </div>
      </div>

      <MediaPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelect={({ url }) => setCoverImageUrl(url)}
      />
    </div>
  );
}
