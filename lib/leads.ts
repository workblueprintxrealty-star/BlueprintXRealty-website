/**
 * Single place every form on the site sends its lead through.
 * Front-end only for now: it logs and resolves.
 *
 * TODO(backend): POST to /api/leads, then push to the CRM / Google Sheet and
 * notify the team on WhatsApp and email.
 */
export type LeadSource = "enquiry" | "brochure" | "site-visit" | "quote" | "shortlist" | "listing" | "launch-circle";

export async function submitLead(source: LeadSource, data: Record<string, string>) {
  const lead = { source, ...data, page: typeof window !== "undefined" ? window.location.pathname : "" };
  console.info("Lead (not yet sent anywhere):", lead);
  await new Promise((r) => setTimeout(r, 600));
  return lead;
}

export type LeadErrors = Partial<Record<"name" | "phone" | "email", string>>;

/** Shared validation for name / phone / optional email. */
export function validateLead(data: Record<string, string>): LeadErrors {
  const errors: LeadErrors = {};
  if (!data.name?.trim()) errors.name = "Please tell us your name.";
  if (!/^[+\d][\d\s-]{7,}$/.test(data.phone?.trim() ?? "")) errors.phone = "Please enter a valid phone number.";
  if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) errors.email = "Please check your email address.";
  return errors;
}
