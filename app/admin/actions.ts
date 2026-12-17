"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession, type AdminSession } from "@/lib/cms/auth";
import { CMS_TAG } from "@/lib/cms/content";
import { SURFACES, getCollection, type Collection } from "@/lib/cms/schema";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createSessionClient } from "@/lib/supabase/server";

export type ActionState = { ok: boolean; message: string } | null;

const MAX_LENGTH = 5000;

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------

export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  if (!isSupabaseConfigured) return { ok: false, message: "Supabase is not configured yet." };

  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { ok: false, message: "Enter your email and password." };

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: error.message };

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSessionClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Content
// ---------------------------------------------------------------------------

type Guard =
  | { error: string }
  | { error?: undefined; collection: Collection; session: AdminSession };

/** Every content action starts here: valid collection + signed-in admin. */
async function guard(collectionKey: unknown): Promise<Guard> {
  const collection = getCollection(String(collectionKey ?? ""));
  if (!collection) return { error: "Unknown content type." };

  const session = await getAdminSession();
  if (!session) return { error: "Your session has expired. Sign in again." };
  if (!session.isAdmin) return { error: "Your account does not have admin access." };

  return { collection, session };
}

/** Reads and validates the submitted fields against the collection schema. */
function parseFields(
  collection: Collection,
  formData: FormData
): { values: Record<string, unknown> } | { error: string } {
  const values: Record<string, unknown> = {};

  for (const field of collection.fields) {
    if (field.type === "readonly") continue;
    if (field.type === "toggle") {
      // An unticked checkbox is left out of the form data entirely.
      values[field.name] = formData.get(field.name) === "on";
      continue;
    }
    const raw = String(formData.get(field.name) ?? "").trim();

    if (raw.length > MAX_LENGTH) return { error: `${field.label} is too long.` };
    if (field.required && !raw) return { error: `${field.label} is required.` };

    switch (field.type) {
      case "tags":
        values[field.name] = raw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        break;
      case "surface":
        values[field.name] = (SURFACES as readonly string[]).includes(raw) ? raw : "epoxy";
        break;
      case "rating": {
        const n = Number.parseInt(raw, 10);
        values[field.name] = Number.isFinite(n) ? Math.min(5, Math.max(1, n)) : 5;
        break;
      }
      case "image":
        if (raw && !raw.startsWith("/") && !raw.startsWith("https://")) {
          return { error: `${field.label} must be an uploaded image or a path like /images/photo.jpg.` };
        }
        values[field.name] = raw || null;
        break;
      case "email":
        if (raw && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) {
          return { error: `${field.label} is not a valid email address.` };
        }
        values[field.name] = raw;
        break;
      default:
        values[field.name] = raw;
    }
  }

  values.updated_at = new Date().toISOString();
  return { values };
}

export async function saveItem(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const g = await guard(formData.get("_collection"));
  if (g.error !== undefined) return { ok: false, message: g.error };
  const { collection, session } = g;

  const parsed = parseFields(collection, formData);
  if ("error" in parsed) return { ok: false, message: parsed.error };
  const { values } = parsed;

  const table = session.supabase.from(collection.table);
  const id = String(formData.get("_id") ?? "");
  let error: { message: string } | null = null;

  if (collection.singleton) {
    ({ error } = await table.upsert({ id: 1, ...values }));
  } else if (id) {
    ({ error } = await table.update(values).eq("id", id));
  } else if (collection.fixed) {
    return { ok: false, message: "New items can't be added here." };
  } else {
    const { data: last } = await session.supabase
      .from(collection.table)
      .select("sort_order")
      .order("sort_order", { ascending: false })
      .limit(1)
      .maybeSingle();
    const sortOrder = (Number(last?.sort_order) || 0) + 10;
    ({ error } = await table.insert({ ...values, sort_order: sortOrder }));
  }

  if (error) return { ok: false, message: error.message };

  updateTag(CMS_TAG);
  return { ok: true, message: id || collection.singleton ? "Saved." : "Added." };
}

export async function deleteItem(collectionKey: string, id: number): Promise<ActionState> {
  const g = await guard(collectionKey);
  if (g.error !== undefined) return { ok: false, message: g.error };
  if (g.collection.singleton || g.collection.fixed) {
    return { ok: false, message: "Items can't be deleted here." };
  }

  const { error } = await g.session.supabase.from(g.collection.table).delete().eq("id", id);
  if (error) return { ok: false, message: error.message };

  updateTag(CMS_TAG);
  return { ok: true, message: "Deleted." };
}

export async function moveItem(
  collectionKey: string,
  id: number,
  direction: "up" | "down"
): Promise<ActionState> {
  const g = await guard(collectionKey);
  if (g.error !== undefined) return { ok: false, message: g.error };
  const { collection, session } = g;
  if (collection.singleton || collection.fixed) return null;

  const { data: rows, error } = await session.supabase
    .from(collection.table)
    .select("id, sort_order")
    .order("sort_order")
    .order("id");
  if (error) return { ok: false, message: error.message };

  const order = rows.map((r) => Number(r.id));
  const from = order.indexOf(id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= order.length) return null;
  [order[from], order[to]] = [order[to], order[from]];

  // Renumber in steps of 10, writing only rows whose position changed.
  const current = new Map(rows.map((r) => [Number(r.id), Number(r.sort_order)]));
  const updates = order
    .map((rowId, i) => ({ rowId, sortOrder: (i + 1) * 10 }))
    .filter(({ rowId, sortOrder }) => current.get(rowId) !== sortOrder)
    .map(({ rowId, sortOrder }) =>
      session.supabase.from(collection.table).update({ sort_order: sortOrder }).eq("id", rowId)
    );

  const results = await Promise.all(updates);
  const failed = results.find((r) => r.error);
  if (failed?.error) return { ok: false, message: failed.error.message };

  updateTag(CMS_TAG);
  return { ok: true, message: "Moved." };
}
