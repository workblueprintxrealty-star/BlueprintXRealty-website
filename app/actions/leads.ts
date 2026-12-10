"use server";

import { after } from "next/server";
import { publicClient } from "@/lib/supabase/public";
import { notifyNewLead } from "@/lib/notify";

const SOURCES = ["enquiry", "brochure", "site-visit", "quote", "shortlist", "listing", "launch-circle"] as const;
type Source = (typeof SOURCES)[number];

const MAIN = ["name", "phone", "email", "project", "message", "page"] as const;
const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

/**
 * Saves a form submission from the public site into public.leads.
 * Runs on the server with the anonymous key; row-level security only allows inserts.
 */
export async function saveLead(source: string, data: Record<string, string>): Promise<{ ok: boolean }> {
  if (!SOURCES.includes(source as Source)) return { ok: false };
  const name = clip(data.name, 120);
  const phone = clip(data.phone, 30);
  if (!name || phone.replace(/\D/g, "").length < 8) return { ok: false };

  const details: Record<string, string> = {};
  for (const [k, v] of Object.entries(data)) {
    if (!(MAIN as readonly string[]).includes(k) && typeof v === "string" && v) details[k.slice(0, 40)] = v.slice(0, 500);
  }

  const lead = {
    source,
    name,
    phone,
    email: clip(data.email, 200) || null,
    project: clip(data.project, 200) || null,
    message: clip(data.message, 2000) || null,
    page: clip(data.page, 300) || null,
    details,
  };
  // email the team after the response is sent, so the visitor never waits on it
  after(() => notifyNewLead(lead));

  const db = publicClient();
  if (!db) {
    // Supabase not configured yet: keep the site working, just log it.
    console.info("[lead]", source, { name, phone, ...details });
    return { ok: true };
  }

  const { error } = await db.from("leads").insert(lead);
  if (error) console.error("[lead] insert failed:", error.message);
  return { ok: !error };
}
