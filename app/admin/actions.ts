"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { sampleRows, type PropertyImage, type PropertyKind } from "@/lib/content";
import { requireAdmin } from "@/lib/supabase/server";

/* ------------------------------------------------------------------ helpers */

const text = (f: FormData, k: string, max = 500) => {
  const v = f.get(k);
  return typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;
};
const lines = (f: FormData, k: string) =>
  (text(f, k, 4000) ?? "")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, 30);
/** "a | b | c" per line -> objects with the given keys (for flat types and facts). */
const piped = <K extends string>(f: FormData, k: string, keys: K[]) =>
  lines(f, k).map((l) => {
    const parts = l.split("|").map((x) => x.trim());
    return Object.fromEntries(keys.map((key, i) => [key, (parts[i] ?? "").slice(0, 80)])) as Record<K, string>;
  });
const num = (f: FormData, k: string) => {
  const v = text(f, k, 40);
  const n = v ? Number(v) : NaN;
  return Number.isFinite(n) ? n : null;
};

const slugify = async (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

/** Deletes files from ImageKit (best effort; the database row is the source of truth). */
async function deleteFromImageKit(fileIds: string[]) {
  const key = process.env.IMAGEKIT_PRIVATE_KEY;
  if (!key || !fileIds.length) return;
  const auth = "Basic " + Buffer.from(key + ":").toString("base64");
  await Promise.all(
    fileIds.map((id) =>
      fetch(`https://api.imagekit.io/v1/files/${encodeURIComponent(id)}`, { method: "DELETE", headers: { Authorization: auth } }).catch(() => null)
    )
  );
}

/* --------------------------------------------------------------- properties */

export type SaveState = { error?: string; ok?: boolean };

export async function saveProperty(_prev: SaveState, form: FormData): Promise<SaveState> {
  const { db } = await requireAdmin();

  const id = text(form, "id", 60);
  const kind = text(form, "kind", 20) as PropertyKind | null;
  if (!kind || !["primary", "resale", "rental"].includes(kind)) return { error: "Choose a property type." };
  const name = text(form, "name", 160);
  if (!name) return { error: "Name is required." };
  const slug = (await slugify(text(form, "slug", 100) ?? name)) || (await slugify(name));
  if (!slug) return { error: "Could not make a web address from the name." };

  let images: PropertyImage[] = [];
  try {
    const parsed = JSON.parse(text(form, "images", 20000) ?? "[]");
    if (Array.isArray(parsed)) images = parsed.filter((i) => i && typeof i.url === "string").slice(0, 40);
  } catch {
    return { error: "Photos could not be read. Please try again." };
  }
  const removed = (text(form, "removed_file_ids", 4000) ?? "").split(",").filter(Boolean);

  const row = {
    kind,
    slug,
    name,
    developer: kind === "primary" ? text(form, "developer", 80) : null,
    location: kind === "primary" ? text(form, "location", 80) : null,
    area: text(form, "area", 80),
    city: text(form, "city", 40) ?? "Mumbai",
    address: text(form, "address", 200),
    status: kind === "primary" ? text(form, "status", 40) : null,
    configurations: text(form, "configurations", 80),
    carpet: text(form, "carpet", 80),
    possession: text(form, "possession", 60),
    price: text(form, "price", 60),
    rera: text(form, "rera", 60),
    tagline: text(form, "tagline", 160),
    summary: text(form, "summary", 400),
    description: text(form, "description", 4000),
    highlights: lines(form, "highlights"),
    amenities: lines(form, "amenities"),
    units: piped(form, "units", ["type", "carpet", "price"]),
    facts: piped(form, "facts", ["label", "value"]),
    floor: text(form, "floor", 40),
    furnishing: text(form, "furnishing", 40),
    parking: text(form, "parking", 40),
    facing: text(form, "facing", 60),
    images,
    ribbon: text(form, "ribbon", 40),
    featured: form.get("featured") === "on",
    published: form.get("published") === "on",
    lat: num(form, "lat"),
    lng: num(form, "lng"),
    sort: num(form, "sort") ?? 0,
  };

  const { error } = id ? await db.from("properties").update(row).eq("id", id) : await db.from("properties").insert(row);
  if (error) {
    if (error.code === "23505") return { error: `The web address "${slug}" is already used by another property. Change the slug.` };
    return { error: error.message };
  }

  await deleteFromImageKit(removed);
  updateTag("properties");
  redirect(`/admin/properties?kind=${kind}&saved=1`);
}

export async function setPublished(id: string, published: boolean) {
  const { db } = await requireAdmin();
  await db.from("properties").update({ published }).eq("id", id);
  updateTag("properties");
}

export async function deleteProperty(id: string) {
  const { db } = await requireAdmin();
  const { data } = await db.from("properties").select("images").eq("id", id).single();
  const { error } = await db.from("properties").delete().eq("id", id);
  if (!error) {
    const ids = ((data?.images ?? []) as PropertyImage[]).map((i) => i.fileId).filter((x): x is string => !!x);
    await deleteFromImageKit(ids);
  }
  updateTag("properties");
}

/** Copies the sample content from lib/data.ts into Supabase (skips slugs that already exist). */
export async function importSampleContent(): Promise<{ added: number; error?: string }> {
  const { db } = await requireAdmin();
  const { data: existing } = await db.from("properties").select("slug");
  const have = new Set((existing ?? []).map((r) => r.slug));
  const rows = sampleRows().filter((r) => !have.has(r.slug));
  if (!rows.length) return { added: 0 };
  const { error } = await db.from("properties").insert(rows);
  if (error) return { added: 0, error: error.message };
  updateTag("properties");
  return { added: rows.length };
}

/* -------------------------------------------------------------------- leads */

export async function updateLead(id: string, patch: { status?: "new" | "contacted" | "closed"; notes?: string }) {
  const { db } = await requireAdmin();
  const clean: Record<string, string> = {};
  if (patch.status && ["new", "contacted", "closed"].includes(patch.status)) clean.status = patch.status;
  if (typeof patch.notes === "string") clean.notes = patch.notes.slice(0, 2000);
  if (Object.keys(clean).length) await db.from("leads").update(clean).eq("id", id);
}

export async function deleteLead(id: string) {
  const { db } = await requireAdmin();
  await db.from("leads").delete().eq("id", id);
}
