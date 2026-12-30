import { publicClient } from "@/lib/supabase/public";

/**
 * Receives anonymous page views and click events from components/Tracker.tsx
 * (sent with navigator.sendBeacon) and stores them for the admin dashboard.
 */
const s = (v: unknown, n: number) => (typeof v === "string" && v ? v.slice(0, n) : null);

export async function POST(request: Request) {
  const db = publicClient();
  if (!db) return new Response(null, { status: 204 });

  // only accept beacons from our own pages, and only small ones
  const origin = request.headers.get("origin");
  if (origin) {
    let host = "";
    try {
      host = new URL(origin).host;
    } catch {}
    if (host !== new URL(request.url).host) return new Response(null, { status: 403 });
  }
  if (Number(request.headers.get("content-length") ?? 0) > 4096) return new Response(null, { status: 413 });

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return new Response(null, { status: 400 });
  }

  const base = {
    path: s(body.path, 300),
    property_slug: s(body.property, 120),
    visitor_id: s(body.visitor, 64),
    session_id: s(body.session, 64),
  };
  if (!base.path) return new Response(null, { status: 400 });

  if (body.kind === "event") {
    await db.from("events").insert({ ...base, type: s(body.type, 40) ?? "click", label: s(body.label, 200) });
  } else {
    await db.from("page_views").insert({
      ...base,
      source: s(body.source, 40),
      referrer: s(body.referrer, 300),
      utm_source: s(body.utm_source, 100),
      utm_medium: s(body.utm_medium, 100),
      utm_campaign: s(body.utm_campaign, 100),
      device: s(body.device, 20),
    });
  }
  return new Response(null, { status: 204 });
}
