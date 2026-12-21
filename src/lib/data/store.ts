import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { INITIAL_SEED_STATE } from "./seed";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type {
  AuditLog,
  Category,
  ContactInquiry,
  ContentRevision,
  DatabaseState,
  InquiryStatus,
  MediaItem,
  Post,
  Profile,
  Project,
  SiteSettings,
  Tag,
  Template,
} from "@/types/cms";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "speedyloop-db.json");

let writeQueue: Promise<void> = Promise.resolve();

async function ensureDbFile(): Promise<void> {
  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(
      DB_FILE,
      JSON.stringify(INITIAL_SEED_STATE, null, 2),
      "utf-8"
    );
  }
}

export async function readDb(): Promise<DatabaseState> {
  await ensureDbFile();
  const raw = await fs.readFile(DB_FILE, "utf-8");
  return JSON.parse(raw) as DatabaseState;
}

export async function writeDb(
  updater: (state: DatabaseState) => DatabaseState | Promise<DatabaseState>
): Promise<DatabaseState> {
  let resultState!: DatabaseState;
  writeQueue = writeQueue.then(async () => {
    const current = await readDb();
    const next = await updater(current);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(next, null, 2), "utf-8");
    resultState = next;
  });
  await writeQueue;
  return resultState;
}

export function newId(prefix: string): string {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

function appendAudit(
  state: DatabaseState,
  actorName: string,
  action: string,
  entityType: string,
  entityId?: string,
  metadata: Record<string, unknown> = {}
): AuditLog[] {
  const entry: AuditLog = {
    id: newId("audit"),
    actor_name: actorName,
    action,
    entity_type: entityType,
    entity_id: entityId ?? null,
    metadata,
    created_at: new Date().toISOString(),
  };
  return [entry, ...state.audit_logs].slice(0, 500);
}

async function logSupabaseAudit(
  actorName: string,
  action: string,
  entityType: string,
  entityId?: string,
  metadata: Record<string, unknown> = {}
) {
  const sb = createSupabaseAdminClient();
  if (!sb) return;
  await sb.from("audit_logs").insert({
    actor_name: actorName,
    action,
    entity_type: entityType,
    entity_id: entityId ?? null,
    metadata,
  });
}

function mapSupabaseProject(
  row: Record<string, unknown>,
  catIds: string[],
  tagIds: string[]
): Project {
  return {
    id: String(row.id),
    title: String(row.title),
    subtitle: (row.subtitle as string | null) ?? null,
    slug: String(row.slug),
    excerpt: String(row.excerpt),
    body: (row.body as Project["body"]) ?? null,
    project_type: (row.project_type as Project["project_type"]) ?? "Internal Build",
    industry: (row.industry as string | null) ?? null,
    status: (row.status as Project["status"]) ?? "draft",
    featured: Boolean(row.featured),
    sort_order: Number(row.sort_order ?? 0),
    cover_media_id: (row.cover_media_id as string | null) ?? null,
    cover_image_url: (row.cover_image_url as string | null) ?? null,
    problem_statement: (row.problem_statement as string | null) ?? null,
    goals: (row.goals as string | null) ?? null,
    constraints: (row.constraints as string | null) ?? null,
    proposed_solution: (row.proposed_solution as string | null) ?? null,
    architecture: (row.architecture as string | null) ?? null,
    implementation_notes: (row.implementation_notes as string | null) ?? null,
    testing_approach: (row.testing_approach as string | null) ?? null,
    tools: Array.isArray(row.tools) ? (row.tools as string[]) : [],
    results: Array.isArray(row.results) ? (row.results as string[]) : [],
    limitations: (row.limitations as string | null) ?? null,
    gallery_urls: Array.isArray(row.gallery_urls) ? (row.gallery_urls as string[]) : [],
    demo_url: (row.demo_url as string | null) ?? null,
    repository_url: (row.repository_url as string | null) ?? null,
    category_ids: catIds,
    tag_ids: tagIds,
    seo_title: (row.seo_title as string | null) ?? null,
    meta_description: (row.meta_description as string | null) ?? null,
    og_image_url: (row.og_image_url as string | null) ?? null,
    published_at: (row.published_at as string | null) ?? null,
    scheduled_at: (row.scheduled_at as string | null) ?? null,
    created_by: (row.created_by as string | null) ?? null,
    updated_by: (row.updated_by as string | null) ?? null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    deleted_at: (row.deleted_at as string | null) ?? null,
  };
}

function mapSupabasePost(
  row: Record<string, unknown>,
  catIds: string[],
  tagIds: string[]
): Post {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    excerpt: String(row.excerpt),
    body: (row.body as Post["body"]) ?? { type: "doc", content: [{ type: "paragraph" }] },
    status: (row.status as Post["status"]) ?? "draft",
    featured: Boolean(row.featured),
    cover_media_id: (row.cover_media_id as string | null) ?? null,
    cover_image_url: (row.cover_image_url as string | null) ?? null,
    author_id: (row.author_id as string | null) ?? null,
    author_name: String(row.author_name ?? "SpeedyLoop Research"),
    reading_time_minutes: Number(row.reading_time_minutes ?? 3),
    category_ids: catIds,
    tag_ids: tagIds,
    references_list: Array.isArray(row.references_list)
      ? (row.references_list as Post["references_list"])
      : [],
    seo_title: (row.seo_title as string | null) ?? null,
    meta_description: (row.meta_description as string | null) ?? null,
    canonical_url: (row.canonical_url as string | null) ?? null,
    og_image_url: (row.og_image_url as string | null) ?? null,
    published_at: (row.published_at as string | null) ?? null,
    scheduled_at: (row.scheduled_at as string | null) ?? null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    deleted_at: (row.deleted_at as string | null) ?? null,
  };
}

// Scheduled publishing promotion
export async function promoteDueScheduledContent(): Promise<{
  publishedProjects: number;
  publishedPosts: number;
}> {
  const sb = createSupabaseAdminClient();
  const nowIso = new Date().toISOString();

  if (sb) {
    const { data: dueProjects } = await sb
      .from("projects")
      .select("id")
      .eq("status", "scheduled")
      .is("deleted_at", null)
      .lte("scheduled_at", nowIso);

    const { data: duePosts } = await sb
      .from("posts")
      .select("id")
      .eq("status", "scheduled")
      .is("deleted_at", null)
      .lte("scheduled_at", nowIso);

    const projIds = (dueProjects ?? []).map((r) => r.id);
    const postIds = (duePosts ?? []).map((r) => r.id);

    if (projIds.length > 0) {
      await sb
        .from("projects")
        .update({ status: "published", published_at: nowIso, updated_at: nowIso })
        .in("id", projIds);
    }
    if (postIds.length > 0) {
      await sb
        .from("posts")
        .update({ status: "published", published_at: nowIso, updated_at: nowIso })
        .in("id", postIds);
    }
    if (projIds.length > 0 || postIds.length > 0) {
      await logSupabaseAudit("Scheduler", "content.scheduled_publish", "system", undefined, {
        publishedProjects: projIds.length,
        publishedPosts: postIds.length,
      });
    }
    return { publishedProjects: projIds.length, publishedPosts: postIds.length };
  }

  const now = new Date();
  let publishedProjects = 0;
  let publishedPosts = 0;

  const db = await readDb();
  const hasDueProject = db.projects.some(
    (p) =>
      !p.deleted_at &&
      p.status === "scheduled" &&
      p.scheduled_at &&
      new Date(p.scheduled_at) <= now
  );
  const hasDuePost = db.posts.some(
    (p) =>
      !p.deleted_at &&
      p.status === "scheduled" &&
      p.scheduled_at &&
      new Date(p.scheduled_at) <= now
  );

  if (!hasDueProject && !hasDuePost) {
    return { publishedProjects: 0, publishedPosts: 0 };
  }

  await writeDb((state) => {
    const projects = state.projects.map((p) => {
      if (
        !p.deleted_at &&
        p.status === "scheduled" &&
        p.scheduled_at &&
        new Date(p.scheduled_at) <= now
      ) {
        publishedProjects++;
        return {
          ...p,
          status: "published" as const,
          published_at: p.published_at ?? nowIso,
          updated_at: nowIso,
        };
      }
      return p;
    });

    const posts = state.posts.map((p) => {
      if (
        !p.deleted_at &&
        p.status === "scheduled" &&
        p.scheduled_at &&
        new Date(p.scheduled_at) <= now
      ) {
        publishedPosts++;
        return {
          ...p,
          status: "published" as const,
          published_at: p.published_at ?? nowIso,
          updated_at: nowIso,
        };
      }
      return p;
    });

    let audit_logs = state.audit_logs;
    if (publishedProjects > 0 || publishedPosts > 0) {
      audit_logs = appendAudit(
        state,
        "Scheduler",
        "content.scheduled_publish",
        "system",
        undefined,
        { publishedProjects, publishedPosts }
      );
    }

    return { ...state, projects, posts, audit_logs };
  });

  return { publishedProjects, publishedPosts };
}

// Public Queries (published only)
export async function getPublishedProjects(filters?: {
  categorySlug?: string;
  tagSlug?: string;
  featuredOnly?: boolean;
}): Promise<Project[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    let query = sb
      .from("projects")
      .select("*")
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true });

    if (filters?.featuredOnly) {
      query = query.eq("featured", true);
    }

    const [{ data: rows }, { data: pcRows }, { data: ptRows }, categories, tags] =
      await Promise.all([
        query,
        sb.from("project_categories").select("project_id, category_id"),
        sb.from("project_tags").select("project_id, tag_id"),
        getCategories(),
        getTags(),
      ]);

    const catByProj = new Map<string, string[]>();
    (pcRows ?? []).forEach((r) => {
      const list = catByProj.get(r.project_id) ?? [];
      list.push(r.category_id);
      catByProj.set(r.project_id, list);
    });
    const tagByProj = new Map<string, string[]>();
    (ptRows ?? []).forEach((r) => {
      const list = tagByProj.get(r.project_id) ?? [];
      list.push(r.tag_id);
      tagByProj.set(r.project_id, list);
    });

    let list = (rows ?? []).map((r) =>
      mapSupabaseProject(r, catByProj.get(r.id) ?? [], tagByProj.get(r.id) ?? [])
    );

    if (filters?.categorySlug) {
      const cat = categories.find((c) => c.slug === filters.categorySlug);
      list = cat ? list.filter((p) => p.category_ids.includes(cat.id)) : [];
    }
    if (filters?.tagSlug) {
      const tag = tags.find((t) => t.slug === filters.tagSlug);
      list = tag ? list.filter((p) => p.tag_ids.includes(tag.id)) : [];
    }
    return list;
  }

  const db = await readDb();
  let list = db.projects.filter(
    (p) => p.status === "published" && !p.deleted_at
  );

  if (filters?.featuredOnly) {
    list = list.filter((p) => p.featured);
  }
  if (filters?.categorySlug) {
    const cat = db.categories.find((c) => c.slug === filters.categorySlug);
    list = cat ? list.filter((p) => p.category_ids.includes(cat.id)) : [];
  }
  if (filters?.tagSlug) {
    const tag = db.tags.find((t) => t.slug === filters.tagSlug);
    list = tag ? list.filter((p) => p.tag_ids.includes(tag.id)) : [];
  }

  return list.sort((a, b) => a.sort_order - b.sort_order);
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<Project | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data: row } = await sb
      .from("projects")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .is("deleted_at", null)
      .maybeSingle();

    if (!row) return null;
    const [{ data: pcRows }, { data: ptRows }] = await Promise.all([
      sb.from("project_categories").select("category_id").eq("project_id", row.id),
      sb.from("project_tags").select("tag_id").eq("project_id", row.id),
    ]);
    return mapSupabaseProject(
      row,
      (pcRows ?? []).map((r) => r.category_id),
      (ptRows ?? []).map((r) => r.tag_id)
    );
  }

  const db = await readDb();
  return (
    db.projects.find(
      (p) => p.slug === slug && p.status === "published" && !p.deleted_at
    ) ?? null
  );
}

export async function getPublishedPosts(filters?: {
  categorySlug?: string;
  tagSlug?: string;
  featuredOnly?: boolean;
}): Promise<Post[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    let query = sb
      .from("posts")
      .select("*")
      .eq("status", "published")
      .is("deleted_at", null)
      .order("published_at", { ascending: false });

    if (filters?.featuredOnly) {
      query = query.eq("featured", true);
    }

    const [{ data: rows }, { data: pcRows }, { data: ptRows }, categories, tags] =
      await Promise.all([
        query,
        sb.from("post_categories").select("post_id, category_id"),
        sb.from("post_tags").select("post_id, tag_id"),
        getCategories(),
        getTags(),
      ]);

    const catByPost = new Map<string, string[]>();
    (pcRows ?? []).forEach((r) => {
      const list = catByPost.get(r.post_id) ?? [];
      list.push(r.category_id);
      catByPost.set(r.post_id, list);
    });
    const tagByPost = new Map<string, string[]>();
    (ptRows ?? []).forEach((r) => {
      const list = tagByPost.get(r.post_id) ?? [];
      list.push(r.tag_id);
      tagByPost.set(r.post_id, list);
    });

    let list = (rows ?? []).map((r) =>
      mapSupabasePost(r, catByPost.get(r.id) ?? [], tagByPost.get(r.id) ?? [])
    );

    if (filters?.categorySlug) {
      const cat = categories.find((c) => c.slug === filters.categorySlug);
      list = cat ? list.filter((p) => p.category_ids.includes(cat.id)) : [];
    }
    if (filters?.tagSlug) {
      const tag = tags.find((t) => t.slug === filters.tagSlug);
      list = tag ? list.filter((p) => p.tag_ids.includes(tag.id)) : [];
    }
    return list;
  }

  const db = await readDb();
  let list = db.posts.filter((p) => p.status === "published" && !p.deleted_at);

  if (filters?.featuredOnly) {
    list = list.filter((p) => p.featured);
  }
  if (filters?.categorySlug) {
    const cat = db.categories.find((c) => c.slug === filters.categorySlug);
    list = cat ? list.filter((p) => p.category_ids.includes(cat.id)) : [];
  }
  if (filters?.tagSlug) {
    const tag = db.tags.find((t) => t.slug === filters.tagSlug);
    list = tag ? list.filter((p) => p.tag_ids.includes(tag.id)) : [];
  }

  return list.sort(
    (a, b) =>
      new Date(b.published_at ?? b.created_at).getTime() -
      new Date(a.published_at ?? a.created_at).getTime()
  );
}

export async function getPublishedPostBySlug(
  slug: string
): Promise<Post | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data: row } = await sb
      .from("posts")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .is("deleted_at", null)
      .maybeSingle();

    if (!row) return null;
    const [{ data: pcRows }, { data: ptRows }] = await Promise.all([
      sb.from("post_categories").select("category_id").eq("post_id", row.id),
      sb.from("post_tags").select("tag_id").eq("post_id", row.id),
    ]);
    return mapSupabasePost(
      row,
      (pcRows ?? []).map((r) => r.category_id),
      (ptRows ?? []).map((r) => r.tag_id)
    );
  }

  const db = await readDb();
  return (
    db.posts.find(
      (p) => p.slug === slug && p.status === "published" && !p.deleted_at
    ) ?? null
  );
}

export async function getCategories(): Promise<Category[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("categories")
      .select("*")
      .order("name", { ascending: true });
    return (data ?? []) as Category[];
  }
  const db = await readDb();
  return db.categories;
}

export async function getTags(): Promise<Tag[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("tags")
      .select("*")
      .order("name", { ascending: true });
    return (data ?? []) as Tag[];
  }
  const db = await readDb();
  return db.tags;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("site_settings")
      .select("value")
      .eq("key", "default")
      .maybeSingle();
    if (data?.value) {
      return { ...INITIAL_SEED_STATE.settings, ...(data.value as Partial<SiteSettings>) };
    }
    return INITIAL_SEED_STATE.settings;
  }
  const db = await readDb();
  return db.settings;
}

// Admin Queries & Mutations
export async function getAllProjects(): Promise<Project[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const [{ data: rows }, { data: pcRows }, { data: ptRows }] = await Promise.all([
      sb
        .from("projects")
        .select("*")
        .is("deleted_at", null)
        .order("updated_at", { ascending: false }),
      sb.from("project_categories").select("project_id, category_id"),
      sb.from("project_tags").select("project_id, tag_id"),
    ]);

    const catByProj = new Map<string, string[]>();
    (pcRows ?? []).forEach((r) => {
      const list = catByProj.get(r.project_id) ?? [];
      list.push(r.category_id);
      catByProj.set(r.project_id, list);
    });
    const tagByProj = new Map<string, string[]>();
    (ptRows ?? []).forEach((r) => {
      const list = tagByProj.get(r.project_id) ?? [];
      list.push(r.tag_id);
      tagByProj.set(r.project_id, list);
    });

    return (rows ?? []).map((r) =>
      mapSupabaseProject(r, catByProj.get(r.id) ?? [], tagByProj.get(r.id) ?? [])
    );
  }

  const db = await readDb();
  return db.projects
    .filter((p) => !p.deleted_at)
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
}

export async function getProjectById(id: string): Promise<Project | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data: row } = await sb
      .from("projects")
      .select("*")
      .eq("id", id)
      .is("deleted_at", null)
      .maybeSingle();
    if (!row) return null;
    const [{ data: pcRows }, { data: ptRows }] = await Promise.all([
      sb.from("project_categories").select("category_id").eq("project_id", id),
      sb.from("project_tags").select("tag_id").eq("project_id", id),
    ]);
    return mapSupabaseProject(
      row,
      (pcRows ?? []).map((r) => r.category_id),
      (ptRows ?? []).map((r) => r.tag_id)
    );
  }

  const db = await readDb();
  return db.projects.find((p) => p.id === id && !p.deleted_at) ?? null;
}

export async function upsertProject(
  input: Omit<Project, "id" | "created_at" | "updated_at"> & { id?: string },
  actorName: string
): Promise<Project> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    const { category_ids, tag_ids, id, ...rest } = input;

    let existingPublishedAt: string | null = null;
    if (id) {
      const { data: existing } = await sb
        .from("projects")
        .select("published_at")
        .eq("id", id)
        .maybeSingle();
      existingPublishedAt = existing?.published_at ?? null;
    }

    const published_at =
      input.status === "published"
        ? existingPublishedAt ?? input.published_at ?? now
        : existingPublishedAt;

    const payload = {
      ...rest,
      published_at,
      updated_at: now,
    };

    const { data: savedRow, error } = id
      ? await sb.from("projects").update(payload).eq("id", id).select("*").single()
      : await sb.from("projects").insert(payload).select("*").single();

    if (error || !savedRow) {
      throw new Error(error?.message || "Failed to save project in Supabase");
    }

    await sb.from("project_categories").delete().eq("project_id", savedRow.id);
    if (category_ids.length > 0) {
      await sb.from("project_categories").insert(
        category_ids.map((cid) => ({ project_id: savedRow.id, category_id: cid }))
      );
    }

    await sb.from("project_tags").delete().eq("project_id", savedRow.id);
    if (tag_ids.length > 0) {
      await sb.from("project_tags").insert(
        tag_ids.map((tid) => ({ project_id: savedRow.id, tag_id: tid }))
      );
    }

    await logSupabaseAudit(
      actorName,
      id ? "project.updated" : "project.created",
      "project",
      savedRow.id,
      { title: savedRow.title, status: savedRow.status }
    );

    return mapSupabaseProject(savedRow, category_ids, tag_ids);
  }

  let saved!: Project;
  await writeDb((state) => {
    const now = new Date().toISOString();
    const existing = input.id
      ? state.projects.find((p) => p.id === input.id)
      : undefined;

    const slugConflict = state.projects.find(
      (p) => p.slug === input.slug && p.id !== input.id && !p.deleted_at
    );
    if (slugConflict) {
      throw new Error(`A project with slug "${input.slug}" already exists.`);
    }

    const published_at =
      input.status === "published"
        ? existing?.published_at ?? input.published_at ?? now
        : existing?.published_at ?? null;

    if (existing) {
      saved = {
        ...existing,
        ...input,
        id: existing.id,
        published_at,
        updated_at: now,
      };
      const rev: ContentRevision = {
        id: newId("rev"),
        entity_type: "project",
        entity_id: saved.id,
        title: existing.title,
        snapshot: existing,
        actor_name: actorName,
        created_at: now,
      };
      return {
        ...state,
        projects: state.projects.map((p) => (p.id === existing.id ? saved : p)),
        revisions: [rev, ...(state.revisions ?? [])].slice(0, 200),
        audit_logs: appendAudit(
          state,
          actorName,
          "project.updated",
          "project",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    } else {
      saved = {
        ...input,
        id: newId("proj"),
        published_at,
        created_at: now,
        updated_at: now,
      };
      return {
        ...state,
        projects: [saved, ...state.projects],
        audit_logs: appendAudit(
          state,
          actorName,
          "project.created",
          "project",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    }
  });
  return saved;
}

export async function deleteProject(
  id: string,
  actorName: string
): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    await sb
      .from("projects")
      .update({ deleted_at: now, status: "archived", updated_at: now })
      .eq("id", id);
    await logSupabaseAudit(actorName, "project.deleted", "project", id);
    return;
  }

  await writeDb((state) => {
    const target = state.projects.find((p) => p.id === id);
    if (!target) return state;
    const now = new Date().toISOString();
    return {
      ...state,
      projects: state.projects.map((p) =>
        p.id === id ? { ...p, deleted_at: now, status: "archived" } : p
      ),
      audit_logs: appendAudit(state, actorName, "project.deleted", "project", id, {
        title: target.title,
      }),
    };
  });
}

export async function getAllPosts(): Promise<Post[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const [{ data: rows }, { data: pcRows }, { data: ptRows }] = await Promise.all([
      sb
        .from("posts")
        .select("*")
        .is("deleted_at", null)
        .order("updated_at", { ascending: false }),
      sb.from("post_categories").select("post_id, category_id"),
      sb.from("post_tags").select("post_id, tag_id"),
    ]);

    const catByPost = new Map<string, string[]>();
    (pcRows ?? []).forEach((r) => {
      const list = catByPost.get(r.post_id) ?? [];
      list.push(r.category_id);
      catByPost.set(r.post_id, list);
    });
    const tagByPost = new Map<string, string[]>();
    (ptRows ?? []).forEach((r) => {
      const list = tagByPost.get(r.post_id) ?? [];
      list.push(r.tag_id);
      tagByPost.set(r.post_id, list);
    });

    return (rows ?? []).map((r) =>
      mapSupabasePost(r, catByPost.get(r.id) ?? [], tagByPost.get(r.id) ?? [])
    );
  }

  const db = await readDb();
  return db.posts
    .filter((p) => !p.deleted_at)
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
}

export async function getPostById(id: string): Promise<Post | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data: row } = await sb
      .from("posts")
      .select("*")
      .eq("id", id)
      .is("deleted_at", null)
      .maybeSingle();
    if (!row) return null;
    const [{ data: pcRows }, { data: ptRows }] = await Promise.all([
      sb.from("post_categories").select("category_id").eq("post_id", id),
      sb.from("post_tags").select("tag_id").eq("post_id", id),
    ]);
    return mapSupabasePost(
      row,
      (pcRows ?? []).map((r) => r.category_id),
      (ptRows ?? []).map((r) => r.tag_id)
    );
  }

  const db = await readDb();
  return db.posts.find((p) => p.id === id && !p.deleted_at) ?? null;
}

export async function upsertPost(
  input: Omit<Post, "id" | "created_at" | "updated_at"> & { id?: string },
  actorName: string
): Promise<Post> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    const { category_ids, tag_ids, id, ...rest } = input;

    let existingPublishedAt: string | null = null;
    if (id) {
      const { data: existing } = await sb
        .from("posts")
        .select("published_at")
        .eq("id", id)
        .maybeSingle();
      existingPublishedAt = existing?.published_at ?? null;
    }

    const published_at =
      input.status === "published"
        ? existingPublishedAt ?? input.published_at ?? now
        : existingPublishedAt;

    const payload = {
      ...rest,
      published_at,
      updated_at: now,
    };

    const { data: savedRow, error } = id
      ? await sb.from("posts").update(payload).eq("id", id).select("*").single()
      : await sb.from("posts").insert(payload).select("*").single();

    if (error || !savedRow) {
      throw new Error(error?.message || "Failed to save article in Supabase");
    }

    await sb.from("post_categories").delete().eq("post_id", savedRow.id);
    if (category_ids.length > 0) {
      await sb.from("post_categories").insert(
        category_ids.map((cid) => ({ post_id: savedRow.id, category_id: cid }))
      );
    }

    await sb.from("post_tags").delete().eq("post_id", savedRow.id);
    if (tag_ids.length > 0) {
      await sb.from("post_tags").insert(
        tag_ids.map((tid) => ({ post_id: savedRow.id, tag_id: tid }))
      );
    }

    await logSupabaseAudit(
      actorName,
      id ? "post.updated" : "post.created",
      "post",
      savedRow.id,
      { title: savedRow.title, status: savedRow.status }
    );

    return mapSupabasePost(savedRow, category_ids, tag_ids);
  }

  let saved!: Post;
  await writeDb((state) => {
    const now = new Date().toISOString();
    const existing = input.id
      ? state.posts.find((p) => p.id === input.id)
      : undefined;

    const slugConflict = state.posts.find(
      (p) => p.slug === input.slug && p.id !== input.id && !p.deleted_at
    );
    if (slugConflict) {
      throw new Error(`An article with slug "${input.slug}" already exists.`);
    }

    const published_at =
      input.status === "published"
        ? existing?.published_at ?? input.published_at ?? now
        : existing?.published_at ?? null;

    if (existing) {
      saved = {
        ...existing,
        ...input,
        id: existing.id,
        published_at,
        updated_at: now,
      };
      const rev: ContentRevision = {
        id: newId("rev"),
        entity_type: "post",
        entity_id: saved.id,
        title: existing.title,
        snapshot: existing,
        actor_name: actorName,
        created_at: now,
      };
      return {
        ...state,
        posts: state.posts.map((p) => (p.id === existing.id ? saved : p)),
        revisions: [rev, ...(state.revisions ?? [])].slice(0, 200),
        audit_logs: appendAudit(
          state,
          actorName,
          "post.updated",
          "post",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    } else {
      saved = {
        ...input,
        id: newId("post"),
        published_at,
        created_at: now,
        updated_at: now,
      };
      return {
        ...state,
        posts: [saved, ...state.posts],
        audit_logs: appendAudit(
          state,
          actorName,
          "post.created",
          "post",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    }
  });
  return saved;
}

export async function deletePost(id: string, actorName: string): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    await sb
      .from("posts")
      .update({ deleted_at: now, status: "archived", updated_at: now })
      .eq("id", id);
    await logSupabaseAudit(actorName, "post.deleted", "post", id);
    return;
  }

  await writeDb((state) => {
    const target = state.posts.find((p) => p.id === id);
    if (!target) return state;
    const now = new Date().toISOString();
    return {
      ...state,
      posts: state.posts.map((p) =>
        p.id === id ? { ...p, deleted_at: now, status: "archived" } : p
      ),
      audit_logs: appendAudit(state, actorName, "post.deleted", "post", id, {
        title: target.title,
      }),
    };
  });
}

export async function createCategory(
  input: Omit<Category, "id" | "created_at" | "updated_at">,
  actorName: string
): Promise<Category> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data, error } = await sb
      .from("categories")
      .insert(input)
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to create category");
    await logSupabaseAudit(actorName, "category.created", "category", data.id, {
      name: data.name,
    });
    return data as Category;
  }

  let created!: Category;
  await writeDb((state) => {
    if (state.categories.some((c) => c.slug === input.slug)) {
      throw new Error(`Category slug "${input.slug}" already exists.`);
    }
    const now = new Date().toISOString();
    created = { ...input, id: newId("cat"), created_at: now, updated_at: now };
    return {
      ...state,
      categories: [...state.categories, created],
      audit_logs: appendAudit(
        state,
        actorName,
        "category.created",
        "category",
        created.id,
        { name: created.name }
      ),
    };
  });
  return created;
}

export async function removeCategory(
  id: string,
  actorName: string
): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    await sb.from("categories").delete().eq("id", id);
    await logSupabaseAudit(actorName, "category.deleted", "category", id);
    return;
  }

  await writeDb((state) => ({
    ...state,
    categories: state.categories.filter((c) => c.id !== id),
    projects: state.projects.map((p) => ({
      ...p,
      category_ids: p.category_ids.filter((cid) => cid !== id),
    })),
    posts: state.posts.map((p) => ({
      ...p,
      category_ids: p.category_ids.filter((cid) => cid !== id),
    })),
    audit_logs: appendAudit(state, actorName, "category.deleted", "category", id),
  }));
}

export async function createTag(
  input: Omit<Tag, "id" | "created_at" | "updated_at">,
  actorName: string
): Promise<Tag> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data, error } = await sb.from("tags").insert(input).select("*").single();
    if (error || !data) throw new Error(error?.message || "Failed to create tag");
    await logSupabaseAudit(actorName, "tag.created", "tag", data.id, {
      name: data.name,
    });
    return data as Tag;
  }

  let created!: Tag;
  await writeDb((state) => {
    if (state.tags.some((t) => t.slug === input.slug)) {
      throw new Error(`Tag slug "${input.slug}" already exists.`);
    }
    const now = new Date().toISOString();
    created = { ...input, id: newId("tag"), created_at: now, updated_at: now };
    return {
      ...state,
      tags: [...state.tags, created],
      audit_logs: appendAudit(state, actorName, "tag.created", "tag", created.id, {
        name: created.name,
      }),
    };
  });
  return created;
}

export async function removeTag(id: string, actorName: string): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    await sb.from("tags").delete().eq("id", id);
    await logSupabaseAudit(actorName, "tag.deleted", "tag", id);
    return;
  }

  await writeDb((state) => ({
    ...state,
    tags: state.tags.filter((t) => t.id !== id),
    projects: state.projects.map((p) => ({
      ...p,
      tag_ids: p.tag_ids.filter((tid) => tid !== id),
    })),
    posts: state.posts.map((p) => ({
      ...p,
      tag_ids: p.tag_ids.filter((tid) => tid !== id),
    })),
    audit_logs: appendAudit(state, actorName, "tag.deleted", "tag", id),
  }));
}

export async function getAllMedia(): Promise<MediaItem[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("media")
      .select("*")
      .order("created_at", { ascending: false });
    return (data ?? []) as MediaItem[];
  }
  const db = await readDb();
  return db.media.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function addMediaItem(
  input: Omit<MediaItem, "id" | "created_at" | "updated_at">,
  actorName: string
): Promise<MediaItem> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data, error } = await sb
      .from("media")
      .insert(input)
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save media");
    await logSupabaseAudit(actorName, "media.uploaded", "media", data.id, {
      file_name: data.file_name,
    });
    return data as MediaItem;
  }

  let created!: MediaItem;
  await writeDb((state) => {
    const now = new Date().toISOString();
    created = { ...input, id: newId("media"), created_at: now, updated_at: now };
    return {
      ...state,
      media: [created, ...state.media],
      audit_logs: appendAudit(
        state,
        actorName,
        "media.uploaded",
        "media",
        created.id,
        { file_name: created.file_name }
      ),
    };
  });
  return created;
}

export async function updateMediaMeta(
  id: string,
  patch: { alt_text?: string; caption?: string | null; credit?: string | null },
  actorName: string
): Promise<MediaItem | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("media")
      .update({ ...patch, updated_at: new Date().toISOString() })
      .eq("id", id)
      .select("*")
      .maybeSingle();
    await logSupabaseAudit(actorName, "media.updated", "media", id);
    return (data as MediaItem) ?? null;
  }

  let updated: MediaItem | null = null;
  await writeDb((state) => {
    const now = new Date().toISOString();
    return {
      ...state,
      media: state.media.map((m) => {
        if (m.id === id) {
          updated = { ...m, ...patch, updated_at: now };
          return updated;
        }
        return m;
      }),
      audit_logs: appendAudit(state, actorName, "media.updated", "media", id),
    };
  });
  return updated;
}

export async function deleteMediaItem(
  id: string,
  actorName: string
): Promise<{ ok: boolean; reason?: string; storagePath?: string }> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data: target } = await sb
      .from("media")
      .select("*")
      .eq("id", id)
      .maybeSingle();
    if (!target) return { ok: false, reason: "Media item not found" };

    const [{ count: projCount }, { count: postCount }] = await Promise.all([
      sb
        .from("projects")
        .select("id", { count: "exact", head: true })
        .is("deleted_at", null)
        .or(`cover_media_id.eq.${id},cover_image_url.eq.${target.public_url}`),
      sb
        .from("posts")
        .select("id", { count: "exact", head: true })
        .is("deleted_at", null)
        .or(`cover_media_id.eq.${id},cover_image_url.eq.${target.public_url}`),
    ]);

    if ((projCount ?? 0) > 0 || (postCount ?? 0) > 0) {
      return {
        ok: false,
        reason:
          "This image is currently referenced by a project or article. Detach it before deleting.",
      };
    }

    await sb.from("media").delete().eq("id", id);
    await logSupabaseAudit(actorName, "media.deleted", "media", id, {
      file_name: target.file_name,
    });
    return { ok: true, storagePath: target.storage_path };
  }

  const db = await readDb();
  const target = db.media.find((m) => m.id === id);
  if (!target) return { ok: false, reason: "Media item not found" };

  const inUseByProject = db.projects.some(
    (p) =>
      !p.deleted_at &&
      (p.cover_media_id === id || p.cover_image_url === target.public_url)
  );
  const inUseByPost = db.posts.some(
    (p) =>
      !p.deleted_at &&
      (p.cover_media_id === id || p.cover_image_url === target.public_url)
  );

  if (inUseByProject || inUseByPost) {
    return {
      ok: false,
      reason:
        "This image is currently referenced by a project or article. Detach it before deleting.",
    };
  }

  await writeDb((state) => ({
    ...state,
    media: state.media.filter((m) => m.id !== id),
    audit_logs: appendAudit(state, actorName, "media.deleted", "media", id, {
      file_name: target.file_name,
    }),
  }));
  return { ok: true, storagePath: target.storage_path };
}

export async function createContactInquiry(
  input: Omit<ContactInquiry, "id" | "status" | "created_at" | "updated_at">
): Promise<ContactInquiry> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data, error } = await sb
      .from("contact_inquiries")
      .insert({ ...input, status: "new" })
      .select("*")
      .single();
    if (error || !data) throw new Error(error?.message || "Failed to save inquiry");
    return data as ContactInquiry;
  }

  let created!: ContactInquiry;
  await writeDb((state) => {
    const now = new Date().toISOString();
    created = {
      ...input,
      id: newId("inq"),
      status: "new",
      created_at: now,
      updated_at: now,
    };
    return {
      ...state,
      inquiries: [created, ...state.inquiries],
    };
  });
  return created;
}

export async function getAllInquiries(): Promise<ContactInquiry[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("contact_inquiries")
      .select("*")
      .order("created_at", { ascending: false });
    return (data ?? []) as ContactInquiry[];
  }

  const db = await readDb();
  return db.inquiries.sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
  notes: string | null | undefined,
  actorName: string
): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const patch: Record<string, unknown> = {
      status,
      updated_at: new Date().toISOString(),
    };
    if (notes !== undefined) patch.notes = notes;
    await sb.from("contact_inquiries").update(patch).eq("id", id);
    await logSupabaseAudit(actorName, "inquiry.status_updated", "inquiry", id, {
      status,
    });
    return;
  }

  await writeDb((state) => ({
    ...state,
    inquiries: state.inquiries.map((inq) =>
      inq.id === id
        ? {
            ...inq,
            status,
            notes: notes !== undefined ? notes : inq.notes,
            updated_at: new Date().toISOString(),
          }
        : inq
    ),
    audit_logs: appendAudit(
      state,
      actorName,
      "inquiry.status_updated",
      "inquiry",
      id,
      { status }
    ),
  }));
}

export async function updateSiteSettings(
  settings: SiteSettings,
  actorName: string
): Promise<SiteSettings> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    await sb.from("site_settings").upsert({
      key: "default",
      value: settings,
      updated_at: new Date().toISOString(),
    });
    await logSupabaseAudit(
      actorName,
      "settings.updated",
      "site_settings",
      "default"
    );
    return settings;
  }

  await writeDb((state) => ({
    ...state,
    settings,
    audit_logs: appendAudit(
      state,
      actorName,
      "settings.updated",
      "site_settings",
      "default"
    ),
  }));
  return settings;
}

export async function getAuditLogs(): Promise<AuditLog[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("audit_logs")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);
    return (data ?? []) as AuditLog[];
  }
  const db = await readDb();
  return db.audit_logs;
}

export async function getProfiles(): Promise<Profile[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("profiles")
      .select("*")
      .order("created_at", { ascending: true });
    return (data ?? []) as Profile[];
  }
  const db = await readDb();
  return db.profiles;
}

export async function getRevisions(
  entityType: "project" | "post",
  entityId: string
): Promise<ContentRevision[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    return [];
  }
  const db = await readDb();
  return (db.revisions ?? []).filter(
    (r) => r.entity_type === entityType && r.entity_id === entityId
  );
}

export async function restoreRevision(
  revisionId: string,
  actorName: string
): Promise<ContentRevision | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    return null;
  }
  let restored: ContentRevision | null = null;
  await writeDb((state) => {
    const rev = (state.revisions ?? []).find((r) => r.id === revisionId);
    if (!rev) return state;
    restored = rev;
    const now = new Date().toISOString();

    if (rev.entity_type === "project") {
      const snap = rev.snapshot as Project;
      return {
        ...state,
        projects: state.projects.map((p) =>
          p.id === rev.entity_id ? { ...snap, updated_at: now } : p
        ),
        audit_logs: appendAudit(
          state,
          actorName,
          "project.revision_restored",
          "project",
          rev.entity_id,
          { revision_id: rev.id }
        ),
      };
    } else {
      const snap = rev.snapshot as Post;
      return {
        ...state,
        posts: state.posts.map((p) =>
          p.id === rev.entity_id ? { ...snap, updated_at: now } : p
        ),
        audit_logs: appendAudit(
          state,
          actorName,
          "post.revision_restored",
          "post",
          rev.entity_id,
          { revision_id: rev.id }
        ),
      };
    }
  });
  return restored;
}

// =========================================================
// Templates Queries & Mutations
// =========================================================
function mapSupabaseTemplate(row: Record<string, unknown>): Template {
  return {
    id: String(row.id),
    title: String(row.title),
    slug: String(row.slug),
    excerpt: String(row.excerpt),
    description: (row.description as string | null) ?? null,
    template_type:
      (row.template_type as Template["template_type"]) ?? "Website Template",
    price_usd: Number(row.price_usd ?? 0),
    price_bdt: Number(row.price_bdt ?? 0),
    is_free: Boolean(row.is_free),
    status: (row.status as Template["status"]) ?? "draft",
    featured: Boolean(row.featured),
    sort_order: Number(row.sort_order ?? 0),
    cover_image_url: (row.cover_image_url as string | null) ?? null,
    preview_url: (row.preview_url as string | null) ?? null,
    included_items: Array.isArray(row.included_items)
      ? (row.included_items as string[])
      : [],
    tools: Array.isArray(row.tools) ? (row.tools as string[]) : [],
    seo_title: (row.seo_title as string | null) ?? null,
    meta_description: (row.meta_description as string | null) ?? null,
    published_at: (row.published_at as string | null) ?? null,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
    deleted_at: (row.deleted_at as string | null) ?? null,
  };
}

export async function getPublishedTemplates(filters?: {
  templateType?: string;
  featuredOnly?: boolean;
}): Promise<Template[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    let query = sb
      .from("templates")
      .select("*")
      .eq("status", "published")
      .is("deleted_at", null)
      .order("sort_order", { ascending: true });
    if (filters?.featuredOnly) query = query.eq("featured", true);
    if (filters?.templateType)
      query = query.eq("template_type", filters.templateType);
    const { data, error } = await query;
    if (error) return [];
    return (data ?? []).map(mapSupabaseTemplate);
  }

  const db = await readDb();
  let list = (db.templates ?? INITIAL_SEED_STATE.templates ?? []).filter(
    (t) => t.status === "published" && !t.deleted_at
  );
  if (filters?.featuredOnly) list = list.filter((t) => t.featured);
  if (filters?.templateType) {
    list = list.filter((t) => t.template_type === filters.templateType);
  }
  return list.sort((a, b) => a.sort_order - b.sort_order);
}

export async function getPublishedTemplateBySlug(
  slug: string
): Promise<Template | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("templates")
      .select("*")
      .eq("slug", slug)
      .eq("status", "published")
      .is("deleted_at", null)
      .maybeSingle();
    return data ? mapSupabaseTemplate(data) : null;
  }

  const db = await readDb();
  return (
    (db.templates ?? INITIAL_SEED_STATE.templates ?? []).find(
      (t) => t.slug === slug && t.status === "published" && !t.deleted_at
    ) ?? null
  );
}

export async function getAllTemplates(): Promise<Template[]> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data, error } = await sb
      .from("templates")
      .select("*")
      .is("deleted_at", null)
      .order("updated_at", { ascending: false });
    if (error) return [];
    return (data ?? []).map(mapSupabaseTemplate);
  }

  const db = await readDb();
  return (db.templates ?? INITIAL_SEED_STATE.templates ?? [])
    .filter((t) => !t.deleted_at)
    .sort(
      (a, b) =>
        new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime()
    );
}

export async function getTemplateById(id: string): Promise<Template | null> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const { data } = await sb
      .from("templates")
      .select("*")
      .eq("id", id)
      .is("deleted_at", null)
      .maybeSingle();
    return data ? mapSupabaseTemplate(data) : null;
  }

  const db = await readDb();
  return (
    (db.templates ?? INITIAL_SEED_STATE.templates ?? []).find(
      (t) => t.id === id && !t.deleted_at
    ) ?? null
  );
}

export async function upsertTemplate(
  input: Omit<Template, "id" | "created_at" | "updated_at"> & { id?: string },
  actorName: string
): Promise<Template> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    const { id, ...rest } = input;
    let existingPublishedAt: string | null = null;
    if (id) {
      const { data: existing } = await sb
        .from("templates")
        .select("published_at")
        .eq("id", id)
        .maybeSingle();
      existingPublishedAt = existing?.published_at ?? null;
    }
    const published_at =
      input.status === "published"
        ? existingPublishedAt ?? input.published_at ?? now
        : existingPublishedAt;

    const payload = { ...rest, published_at, updated_at: now };
    const { data: savedRow, error } = id
      ? await sb.from("templates").update(payload).eq("id", id).select("*").single()
      : await sb.from("templates").insert(payload).select("*").single();

    if (error || !savedRow) {
      throw new Error(error?.message || "Failed to save template in Supabase");
    }
    await logSupabaseAudit(
      actorName,
      id ? "template.updated" : "template.created",
      "template",
      savedRow.id,
      { title: savedRow.title, status: savedRow.status }
    );
    return mapSupabaseTemplate(savedRow);
  }

  let saved!: Template;
  await writeDb((state) => {
    const now = new Date().toISOString();
    const list = state.templates ?? INITIAL_SEED_STATE.templates ?? [];
    const existing = input.id ? list.find((t) => t.id === input.id) : undefined;
    const slugConflict = list.find(
      (t) => t.slug === input.slug && t.id !== input.id && !t.deleted_at
    );
    if (slugConflict) {
      throw new Error(`A template with slug "${input.slug}" already exists.`);
    }

    const published_at =
      input.status === "published"
        ? existing?.published_at ?? input.published_at ?? now
        : existing?.published_at ?? null;

    if (existing) {
      saved = {
        ...existing,
        ...input,
        id: existing.id,
        published_at,
        updated_at: now,
      };
      return {
        ...state,
        templates: list.map((t) => (t.id === existing.id ? saved : t)),
        audit_logs: appendAudit(
          state,
          actorName,
          "template.updated",
          "template",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    } else {
      saved = {
        ...input,
        id: newId("tpl"),
        published_at,
        created_at: now,
        updated_at: now,
      };
      return {
        ...state,
        templates: [saved, ...list],
        audit_logs: appendAudit(
          state,
          actorName,
          "template.created",
          "template",
          saved.id,
          { title: saved.title, status: saved.status }
        ),
      };
    }
  });
  return saved;
}

export async function deleteTemplate(
  id: string,
  actorName: string
): Promise<void> {
  const sb = createSupabaseAdminClient();
  if (sb) {
    const now = new Date().toISOString();
    await sb
      .from("templates")
      .update({ deleted_at: now, status: "archived", updated_at: now })
      .eq("id", id);
    await logSupabaseAudit(actorName, "template.deleted", "template", id);
    return;
  }

  await writeDb((state) => {
    const list = state.templates ?? INITIAL_SEED_STATE.templates ?? [];
    const target = list.find((t) => t.id === id);
    if (!target) return state;
    const now = new Date().toISOString();
    return {
      ...state,
      templates: list.map((t) =>
        t.id === id ? { ...t, deleted_at: now, status: "archived" } : t
      ),
      audit_logs: appendAudit(state, actorName, "template.deleted", "template", id, {
        title: target.title,
      }),
    };
  });
}
