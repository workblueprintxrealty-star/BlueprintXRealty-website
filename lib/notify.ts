import "server-only";
import { emailShell, esc, sendEmail } from "@/lib/email";
import { site, whatsappLink } from "@/lib/site";

/**
 * Two emails for every saved form submission:
 *  1. the team (LEAD_NOTIFY_EMAIL, comma separated) gets the full lead;
 *  2. the visitor, if they gave an email, gets an acknowledgement.
 * If RESEND_API_KEY is not set, nothing is sent (the lead is still saved).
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

/** What the visitor asked for, in the words of the acknowledgement email. */
const ACK_LINE: Record<string, string> = {
  enquiry: "Thank you for your enquiry",
  brochure: "Thank you for requesting the brochure",
  "site-visit": "Thank you for requesting a site visit",
  quote: "Thank you for requesting a quote",
  shortlist: "Thank you for sending us your shortlist",
  listing: "Thank you for sharing your property with us",
  "launch-circle": "Welcome to the Blueprint Circle",
};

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

const teamList = () =>
  (process.env.LEAD_NOTIFY_EMAIL || site.contact.email)
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

const tableHtml = (rows: [string, string][]) =>
  `<table style="width:100%;border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="padding:10px 14px;border-bottom:1px solid #e6e1d8;color:#6b6457;font-size:12px;letter-spacing:.08em;text-transform:uppercase;white-space:nowrap;vertical-align:top">${esc(k)}</td>` +
        `<td style="padding:10px 14px;border-bottom:1px solid #e6e1d8;color:#0a1930;font-size:15px;white-space:pre-wrap">${esc(v)}</td></tr>`,
    )
    .join("")}</table>`;

const btn = (href: string, label: string) =>
  `<a href="${esc(href)}" style="display:inline-block;margin:0 8px 8px 0;padding:11px 18px;background:#0a1930;color:#f5f1ea;text-decoration:none;font-size:12px;letter-spacing:.12em;text-transform:uppercase">${esc(label)}</a>`;

export async function notifyNewLead(lead: LeadForEmail) {
  await Promise.all([notifyTeam(lead), acknowledge(lead)]);
}

async function notifyTeam(lead: LeadForEmail) {
  const form = FORM_LABEL[lead.source] ?? pretty(lead.source);
  const phoneDigits = lead.phone.replace(/[^\d+]/g, "");
  const base = site.url.replace(/\/$/, "");

  const rows: [string, string][] = [
    ["Form", form],
    ["Name", lead.name],
    ["Phone", lead.phone],
  ];
  if (lead.email) rows.push(["Email", lead.email]);
  if (lead.project) rows.push(["Property", lead.project]);
  for (const [k, v] of Object.entries(lead.details)) rows.push([pretty(k), v]);
  if (lead.message) rows.push(["Message", lead.message]);
  if (lead.page) rows.push(["Submitted on", base + lead.page]);
  rows.push(["Received", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST"]);

  const buttons =
    btn(`tel:${phoneDigits}`, "Call") +
    btn(`https://wa.me/${phoneDigits.replace(/^\+/, "")}`, "WhatsApp") +
    (lead.email ? btn(`mailto:${lead.email}`, "Email") : "") +
    btn(`${base}/admin/leads`, "Open in admin");

  await sendEmail({
    to: teamList(),
    subject: `New ${form.toLowerCase()}: ${lead.name}${lead.project ? ` (${lead.project})` : ""}`,
    html: emailShell("New lead", `${form}: ${lead.name}`, tableHtml(rows) + `<div style="padding:18px 14px 10px">${buttons}</div>`),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    ...(lead.email ? { replyTo: lead.email } : {}),
  });
}

async function acknowledge(lead: LeadForEmail) {
  if (!lead.email) return;
  const first = lead.name.split(/\s+/)[0];
  const thanks = ACK_LINE[lead.source] ?? "Thank you for getting in touch";
  const about = lead.project ? ` for ${lead.project}` : "";
  const c = site.contact;

  const summary: [string, string][] = [];
  if (lead.project) summary.push(["Property", lead.project]);
  for (const [k, v] of Object.entries(lead.details)) summary.push([pretty(k), v]);
  if (lead.message) summary.push(["Your message", lead.message]);

  const body = `
  <div style="padding:22px 24px 8px;color:#0a1930;font-size:15px;line-height:1.65">
    <p style="margin:0 0 14px">Dear ${esc(first)},</p>
    <p style="margin:0 0 14px">${esc(thanks)}${esc(about)}. We have received your details and one of our advisors will call you on ${esc(lead.phone)} shortly, usually within a few working hours (${esc(c.hours)}).</p>
    <p style="margin:0 0 14px">If you would like to speak to us sooner, call or WhatsApp us on ${esc(c.phoneDisplay)}.</p>
  </div>
  ${summary.length ? `<div style="padding:0 10px 8px">${tableHtml(summary)}</div>` : ""}
  <div style="padding:16px 24px 8px">${btn(`tel:${c.phoneHref}`, "Call us")}${btn(whatsappLink(`Hi, I just sent an enquiry${about} on your website.`), "WhatsApp us")}</div>
  <div style="padding:8px 24px 22px;color:#6b6457;font-size:12px;line-height:1.6">
    You are receiving this because you submitted a form on ${esc(site.url.replace(/^https?:\/\//, "").replace(/\/$/, ""))}. If this wasn't you, or you'd like us to stop contacting you, simply reply to this email.
    See our <a href="${esc(site.url.replace(/\/$/, ""))}/privacy-policy" style="color:#6b6457">Privacy Policy</a>.
  </div>`;

  const text = [
    `Dear ${first},`,
    "",
    `${thanks}${about}. We have received your details and one of our advisors will call you on ${lead.phone} shortly, usually within a few working hours (${c.hours}).`,
    `If you would like to speak to us sooner, call or WhatsApp us on ${c.phoneDisplay}.`,
    "",
    ...summary.map(([k, v]) => `${k}: ${v}`),
    "",
    `${site.name}`,
  ].join("\n");

  await sendEmail({
    to: [lead.email],
    subject: `${thanks}${about} | ${site.name}`,
    html: emailShell(site.name, `${thanks}`, body),
    text,
    replyTo: c.email,
  });
}
