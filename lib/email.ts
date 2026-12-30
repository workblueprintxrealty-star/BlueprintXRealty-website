import "server-only";
import { site } from "@/lib/site";

/** Sends one email through Resend's REST API. Server only. Returns false (and logs) on failure. */
export async function sendEmail(msg: { to: string[]; subject: string; html: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key || !msg.to.length) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.RESEND_FROM_EMAIL || `${site.name} <hello@blueprintxrealty.in>`,
        to: msg.to,
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
        ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      }),
    });
    if (!res.ok) console.error("[email] Resend error", res.status, await res.text());
    return res.ok;
  } catch (e) {
    console.error("[email] Resend request failed", e);
    return false;
  }
}

export const esc = (v: string) =>
  v.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Navy header + white body card used by every email the site sends. */
export const emailShell = (eyebrow: string, title: string, body: string) => `<!doctype html><html><body style="margin:0;background:#f5f1ea;font-family:Arial,Helvetica,sans-serif">
<div style="max-width:600px;margin:0 auto;padding:28px 16px">
  <div style="background:#0a1930;color:#f5f1ea;padding:22px 24px">
    <div style="font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:#e9d6b0">${esc(eyebrow)}</div>
    <div style="font-size:22px;margin-top:6px">${esc(title)}</div>
  </div>
  <div style="background:#ffffff">${body}</div>
  <div style="padding:14px 4px;color:#8a8273;font-size:11px;line-height:1.6">${esc(site.name)} · Mumbai, India · MahaRERA Agent Reg. No. ${esc(site.rera)}</div>
</div></body></html>`;
