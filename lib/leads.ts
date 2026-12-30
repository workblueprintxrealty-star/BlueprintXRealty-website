import { saveLead } from "@/app/actions/leads";

/**
 * Single place every form on the site sends its lead through.
 * Saved to Supabase (public.leads) and shown in the admin panel under Leads.
 *
 * TODO: optional instant notification (email / WhatsApp) to the team on each new lead.
 */
export type LeadSource = "enquiry" | "brochure" | "site-visit" | "quote" | "shortlist" | "listing" | "launch-circle";

export async function submitLead(source: LeadSource, data: Record<string, string>) {
  const lead = { ...data, page: typeof window !== "undefined" ? window.location.pathname : "" };
  const { ok } = await saveLead(source, lead);
  if (!ok) console.warn("Lead could not be saved", source);
  return { source, ...lead };
}

export type LeadErrors = Partial<Record<"name" | "phone" | "email", string>>;

/** Shared validation for name / phone / optional email. */
export function validateLead(data: Record<string, string>): LeadErrors {
  const errors: LeadErrors = {};
  if (!data.name?.trim()) errors.name = "Please tell us your name.";
  if (!/^[+\d][\d\s-]{7,}$/.test(data.phone?.trim() ?? "")) errors.phone = "Please enter a valid phone number.";
  if (!data.email?.trim()) errors.email = "Please enter your email.";
  else if (!/^\S+@\S+\.\S+$/.test(data.email.trim())) errors.email = "Please check your email address.";
  return errors;
}
