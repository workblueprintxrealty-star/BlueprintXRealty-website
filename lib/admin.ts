/** Labels and small formatters shared by the admin pages (server and client). */

export const LEAD_SOURCES: { key: string; label: string }[] = [
  { key: "enquiry", label: "Enquiries" },
  { key: "brochure", label: "Brochure requests" },
  { key: "site-visit", label: "Site visits" },
  { key: "quote", label: "Quote requests" },
  { key: "shortlist", label: "Shortlists" },
  { key: "launch-circle", label: "Blueprint Circle" },
  { key: "listing", label: "Listing enquiries" },
];

export const sourceLabel = (key: string) => LEAD_SOURCES.find((s) => s.key === key)?.label ?? key;

export const KIND_LABEL: Record<string, string> = {
  primary: "Primary",
  resale: "Resale",
  rental: "Rental",
};

export const EVENT_LABEL: Record<string, string> = {
  whatsapp: "WhatsApp taps",
  call: "Call taps",
  email: "Email taps",
  brochure_open: "Brochure opens",
  visit_open: "Site visit opens",
  quote_open: "Quote opens",
  shortlist: "Shortlist taps",
};

export type LeadRow = {
  id: string;
  source: string;
  name: string;
  phone: string;
  email: string | null;
  project: string | null;
  message: string | null;
  details: Record<string, string>;
  page: string | null;
  status: "new" | "contacted" | "closed";
  notes: string | null;
  created_at: string;
};

export const fmtNum = (n: number) => new Intl.NumberFormat("en-IN").format(n);

export const fmtDate = (iso: string) =>
  new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

export const RANGES = [
  { key: "7", label: "7 days" },
  { key: "30", label: "30 days" },
  { key: "90", label: "90 days" },
] as const;
