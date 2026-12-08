import { sourceLabel } from "@/lib/admin";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/supabase/env";

/** CSV export of leads (respects the same source / status / search filters as the page). */
export async function GET(request: Request) {
  if (!supabaseConfigured) return new Response("Supabase is not set up.", { status: 500 });
  const db = await serverClient();
  const {
    data: { user },
  } = await db.auth.getUser();
  const { data: isAdmin } = user ? await db.rpc("is_admin") : { data: false };
  if (!user || !isAdmin) return new Response("Not authorised.", { status: 401 });

  const sp = new URL(request.url).searchParams;
  let query = db.from("leads").select("*").order("created_at", { ascending: false }).limit(5000);
  if (sp.get("source")) query = query.eq("source", sp.get("source")!);
  if (sp.get("status")) query = query.eq("status", sp.get("status")!);
  const q = sp.get("q")?.trim().slice(0, 80);
  if (q) {
    const like = `%${q.replace(/[%_,()]/g, " ")}%`;
    query = query.or(`name.ilike.${like},phone.ilike.${like},email.ilike.${like},project.ilike.${like}`);
  }
  const { data, error } = await query;
  if (error) return new Response(error.message, { status: 500 });

  const cell = (v: unknown) => {
    const s = v == null ? "" : String(v);
    // guard against spreadsheet formula injection, then CSV-escape
    const safe = /^[=+\-@]/.test(s) ? `'${s}` : s;
    return `"${safe.replace(/"/g, '""')}"`;
  };
  const header = ["Received", "Form", "Name", "Phone", "Email", "Property", "Status", "Details", "Message", "Notes", "Page"];
  const rows = (data ?? []).map((l) =>
    [
      new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
      sourceLabel(l.source),
      l.name,
      l.phone,
      l.email,
      l.project,
      l.status,
      Object.entries(l.details ?? {})
        .map(([k, v]) => `${k}: ${v}`)
        .join("; "),
      l.message,
      l.notes,
      l.page,
    ]
      .map(cell)
      .join(",")
  );
  const csv = "﻿" + [header.map(cell).join(","), ...rows].join("\r\n");
  const stamp = new Date().toISOString().slice(0, 10);
  return new Response(csv, {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": `attachment; filename="blueprintx-leads-${stamp}.csv"`,
      "cache-control": "no-store",
    },
  });
}
