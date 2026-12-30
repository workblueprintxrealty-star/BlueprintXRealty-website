"use server";

import { headers } from "next/headers";
import { after } from "next/server";
import { publicClient } from "@/lib/supabase/public";
import { notifyNewLead } from "@/lib/notify";

const SOURCES = ["enquiry", "brochure", "site-visit", "quote", "shortlist", "listing", "launch-circle"] as const;
type Source = (typeof SOURCES)[number];

const MAIN = ["name", "phone", "email", "project", "message", "page"] as const;
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");
const EMAIL = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

/**
 * Best-effort flood guard per visitor IP (per server instance; the database enforces
 * hard limits per phone number and per hour as well, see supabase/migrations/002).
 */
const recent = new Map<string, number[]>();
function tooMany(ip: string, limit = 5, windowMs = 10 * 60_000) {
  const now = Date.now();
  const hits = (recent.get(ip) ?? []).filter((t) => now - t < windowMs);
  hits.push(now);
  recent.set(ip, hits);
  if (recent.size > 5000) recent.clear(); // keep memory bounded
  return hits.length > limit;
}

/**
 * Saves a form submission from the public site into public.leads.
 * Runs on the server with the anonymous key; row-level security only allows inserts.
 */
export async function saveLead(source: string, data: Record<string, string>): Promise<{ ok: boolean }> {
  if (!SOURCES.includes(source as Source) || !data || typeof data !== "object") return { ok: false };
  // bot trap filled in: pretend it worked so the bot moves on
  if (typeof data.website === "string" && data.website.trim()) return { ok: true };
  const h = await headers();
  const ip = (h.get("x-forwarded-for") ?? "").split(",")[0].trim() || h.get("x-real-ip") || "unknown";
  if (tooMany(ip)) return { ok: false };

  const name = clip(data.name, 120);
  const phone = clip(data.phone, 30);
  const digits = phone.replace(/\D/g, "").length;
  if (!name || digits < 8 || digits > 15 || !/^[+\d][\d\s()-]*$/.test(phone)) return { ok: false };
  const email = clip(data.email, 200);
  if (!EMAIL.test(email)) return { ok: false }; // required: every visitor gets an acknowledgement

  const details: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    if (Object.keys(details).length >= 15) break;
    if (k === "website" || (MAIN as readonly string[]).includes(k)) continue;
    if (/^[a-z][a-z0-9_-]{0,39}$/i.test(k) && typeof v === "string" && v) details[k] = v.slice(0, 500);
  }
  const page = clip(data.page, 300);

  const lead = {
    source,
    name,
    phone,
    email: email || null,
    project: clip(data.project, 200) || null,
    message: clip(data.message, 2000) || null,
    page: page.startsWith("/") && !page.startsWith("//") ? page : null,
    details,
  };
  const db = publicClient();
  if (!db) {
    // Supabase not configured yet: keep the site working, just log it.
    console.info("[lead]", source, { name, phone, ...details });
    return { ok: true };
  }

  const { error } = await db.from("leads").insert(lead);
  if (error) {
    console.error("[lead] insert failed:", error.message);
    return { ok: false };
  }
  // email the team only for leads that were actually saved, after the response is sent
  after(() => notifyNewLead(lead));
  return { ok: true };
}
