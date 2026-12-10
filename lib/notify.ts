import { site } from "@/lib/site";

/**
 * Emails the team when someone submits a form on the website, using Resend's REST API.
 * Server only. If RESEND_API_KEY is not set, it does nothing (the lead is still saved).
 */

const FORM_LABEL: Record<string, string> = {
  enquiry: "Enquiry",
  brochure: "Brochure request",
  "site-visit": "Site visit request",
  quote: "Quote request",
  shortlist: "Shortlist enquiry",
  listing: "Property listing (sell / rent out)",
  "launch-circle": "Blueprint Circle sign-up",
};

const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const pretty = (k: string) => k.replace(/[-_]/g, " ").replace(/^\w/, (c) => c.toUpperCase());

export type LeadForEmail = {
  source: string;
  name: string;
  phone: string;
  email: string | null;
  project: string | null;
  message: string | null;
  page: string | null;
  details: Record<string, string>;
};

export async function notifyNewLead(lead: LeadForEmail) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return;

  const to = (process.env.LEAD_NOTIFY_EMAIL || site.contact.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.RESEND_FROM_EMAIL || "Blueprint X Website <onboarding@resend.dev>";
  const form = FORM_LABEL[lead.source] ?? pretty(lead.source);
  const phoneDigits = lead.phone.replace(/[^\d+]/g, "");
  const waDigits = phoneDigits.replace(/^\+/, "");

  const rows: [string, string][] = [
    ["Form", form],
    ["Name", lead.name],
    ["Phone", lead.phone],
  ];
  if (lead.email) rows.push(["Email", lead.email]);
  if (lead.project) rows.push(["Property", lead.project]);
  for (const [k, v] of Object.entries(lead.details)) rows.push([pretty(k), v]);
  if (lead.message) rows.push(["Message", lead.message]);
  if (lead.page) rows.push(["Submitted on", site.url.replace(/\/$/, "") + lead.page]);
  rows.push(["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST"]);

  const table = rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #e6e1d8;color:#6b6457;font-size:12px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:10px 14px;border-bottom:1px solid #e6e1d8;color:#0a1930;font-size:15px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("");

  const btn = (href: string, label: string) =>
    `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;background:#0a1930;color:#f5f1ea;text-decoration:none;font-size:12px;letter-spacing:.12em;text-transform:uppercase">${label}</a>`;

  const html = `<!doctype html><html><body style="margin:0;background:#f5f1ea;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:28px 16px">
  <div style="background:#0a1930;color:#f5f1ea;padding:22px 24px">
    <div style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#e9d6b0">New lead</div>
    <div style="font-size:22px;margin-top:6px">${esc(form)}: ${esc(lead.name)}</div>
  </div>
  <table style="width:100%;border-collapse:collapse;background:#ffffff">${table}</table>
  <div style="background:#ffffff;padding:18px 14px 10px">
    ${btn(`tel:${phoneDigits}`, "Call")}
    ${btn(`https://wa.me/${waDigits}`, "WhatsApp")}
    ${lead.email ? btn(`mailto:${lead.email}`, "Email") : ""}
    ${btn(`${site.url.replace(/\/$/, "")}/admin/leads`, "Open in admin")}
  </div>
</div></body></html>`;

  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        subject: `New ${form.toLowerCase()}: ${lead.name}${lead.project ? ` (${lead.project})` : ""}`,
        html,
        text,
        ...(lead.email ? { reply_to: lead.email } : {}),
      }),
    });
    if (!res.ok) console.error("[notify] Resend error", res.status, await res.text());
  } catch (e) {
    console.error("[notify] Resend request failed", e);
  }
}
