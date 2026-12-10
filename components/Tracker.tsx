"use client";

import { usePathname } from "next/navigation";
import { getConsent } from "@/lib/consent";
import { useEffect } from "react";

/**
 * Lightweight first-party analytics: page views + key clicks, no cookies, no
 * personal data. A random visitor id (localStorage) and session id
 * (sessionStorage) let the dashboard count unique visitors and sessions.
 */
const PROPERTY_PATH = /^\/(projects|resale-rentals)\/([a-z0-9-]+)$/;

function id(store: Storage, key: string) {
  try {
    let v = store.getItem(key);
    if (!v) {
      v = crypto.randomUUID();
      store.setItem(key, v);
    }
    return v;
  } catch {
    return "anon";
  }
}

/** Where this visit came from, decided once per session on the landing page. */
function sessionSource() {
  try {
    const saved = sessionStorage.getItem("bx-src");
    if (saved) return JSON.parse(saved);
  } catch {}
  const q = new URLSearchParams(location.search);
  const utm_source = q.get("utm_source") ?? "";
  const utm_medium = q.get("utm_medium") ?? "";
  const utm_campaign = q.get("utm_campaign") ?? "";
  const ref = document.referrer && !document.referrer.startsWith(location.origin) ? document.referrer : "";
  const hay = `${utm_source} ${ref}`.toLowerCase();
  const paid = /cpc|paid|ads?$/.test(utm_medium.toLowerCase()) || q.has("gclid") || q.has("fbclid");
  let source = "Direct";
  if (/instagram/.test(hay)) source = paid ? "Instagram Ads" : "Instagram";
  else if (/facebook|fb\./.test(hay)) source = paid ? "Facebook Ads" : "Facebook";
  else if (/google/.test(hay) || q.has("gclid")) source = paid ? "Google Ads" : "Google";
  else if (/whatsapp|wa\.me/.test(hay)) source = "WhatsApp";
  else if (/linkedin|lnkd/.test(hay)) source = "LinkedIn";
  else if (/bing|duckduckgo|yahoo/.test(hay)) source = "Other search";
  else if (utm_source) source = utm_source.slice(0, 30);
  else if (ref) source = "Referral";
  const info = { source, referrer: ref, utm_source, utm_medium, utm_campaign };
  try {
    sessionStorage.setItem("bx-src", JSON.stringify(info));
  } catch {}
  return info;
}

function send(payload: Record<string, unknown>) {
  if (getConsent() === "declined") return; // visitor turned analytics off
  const body = JSON.stringify(payload);
  if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
  else fetch("/api/track", { method: "POST", body, keepalive: true, headers: { "content-type": "application/json" } });
}

export default function Tracker() {
  const pathname = usePathname();

  // page views
  useEffect(() => {
    if (!pathname || pathname.startsWith("/admin")) return;
    const m = pathname.match(PROPERTY_PATH);
    send({
      kind: "view",
      path: pathname,
      property: m?.[2],
      visitor: id(localStorage, "bx-vid"),
      session: id(sessionStorage, "bx-sid"),
      device: matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop",
      ...sessionSource(),
    });
  }, [pathname]);

  // clicks on contact links and anything marked data-track="type"
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("a, button");
      if (!el || location.pathname.startsWith("/admin")) return;
      const href = el.getAttribute("href") ?? "";
      let type = el.dataset.track ?? "";
      if (!type) {
        if (href.includes("wa.me")) type = "whatsapp";
        else if (href.startsWith("tel:")) type = "call";
        else if (href.startsWith("mailto:")) type = "email";
        else if (/brochure/i.test(el.textContent ?? "")) type = "brochure_open";
        else if (/site visit|book a visit/i.test(el.textContent ?? "")) type = "visit_open";
        else if (/quote/i.test(el.textContent ?? "") && el.tagName === "BUTTON") type = "quote_open";
        else if (el.classList.contains("shortlist-btn")) type = "shortlist";
        else return;
      }
      const m = location.pathname.match(PROPERTY_PATH);
      send({
        kind: "event",
        type,
        label: (el.textContent ?? "").trim().slice(0, 80),
        path: location.pathname,
        property: m?.[2],
        visitor: id(localStorage, "bx-vid"),
        session: id(sessionStorage, "bx-sid"),
      });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
