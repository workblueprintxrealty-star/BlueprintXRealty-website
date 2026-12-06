"use client";

import { useId, useState, type FormEvent } from "react";
import { Arrow } from "./Icons";

type Props = {
  /** Pre-selects the project the visitor is enquiring about. */
  project?: string;
  dark?: boolean;
  compact?: boolean;
  submitLabel?: string;
  /** Pre-selects the "Interested in" option. */
  interest?: string;
};

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

/**
 * Lead capture form. Front-end only for now: on submit it validates and
 * shows a confirmation. Wire `submitLead` to the CRM / API in the backend phase.
 */
async function submitLead(data: Record<string, string>) {
  // TODO(backend): POST to /api/leads, push to CRM, trigger WhatsApp / email.
  console.info("Lead (not yet sent anywhere):", data);
  await new Promise((r) => setTimeout(r, 600));
}

export default function EnquiryForm({ project, dark, compact, submitLabel = "Request a call back", interest = "New launch" }: Props) {
  const uid = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next: Errors = {};
    if (!data.name?.trim()) next.name = "Please tell us your name.";
    if (!/^[+\d][\d\s-]{7,}$/.test(data.phone?.trim() ?? "")) next.phone = "Please enter a valid phone number.";
    if (data.email && !/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Please check your email address.";
    setErrors(next);
    if (Object.keys(next).length) return;

    setState("sending");
    await submitLead({ ...data, page: window.location.pathname });
    setState("done");
  }

  if (state === "done") {
    return (
      <div className="form__done" role="status">
        <h3>Thank you.</h3>
        <p className={dark ? "" : "muted"} style={{ margin: 0, opacity: dark ? 0.75 : 1 }}>
          An advisor will be in touch shortly, usually within the hour during working hours.
        </p>
      </div>
    );
  }

  return (
    <form className={`form${dark ? " on-dark" : ""}`} onSubmit={onSubmit} noValidate>
      <div className={`field${compact ? "" : " field--half"}`}>
        <label htmlFor={uid + "name"}>Name</label>
        <input id={uid + "name"} name="name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>
      <div className={`field${compact ? "" : " field--half"}`}>
        <label htmlFor={uid + "phone"}>Phone</label>
        <input id={uid + "phone"} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue="+91 " aria-invalid={!!errors.phone} />
        {errors.phone && <span className="field__error">{errors.phone}</span>}
      </div>
      <div className={`field${compact ? "" : " field--half"}`}>
        <label htmlFor={uid + "email"}>Email (optional)</label>
        <input id={uid + "email"} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} />
        {errors.email && <span className="field__error">{errors.email}</span>}
      </div>
      {project ? (
        <input type="hidden" name="project" value={project} />
      ) : (
        <div className={`field${compact ? "" : " field--half"}`}>
          <label htmlFor={uid + "interest"}>Interested in</label>
          <select id={uid + "interest"} name="interest" defaultValue={interest}>
            <option>New launch</option>
            <option>Resale</option>
            <option>Rental</option>
            <option>Selling / leasing my property</option>
          </select>
        </div>
      )}
      {!compact && (
        <div className="field">
          <label htmlFor={uid + "message"}>Message (optional)</label>
          <textarea id={uid + "message"} name="message" rows={3} placeholder="Preferred location, size, budget…" />
        </div>
      )}
      <div className="form__foot">
        <button type="submit" className={`btn ${dark ? "btn--accent" : ""}`} disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : submitLabel} <Arrow />
        </button>
        {!compact && <p className="form__note">We respect your privacy. Your details are shared only with your advisor.</p>}
      </div>
    </form>
  );
}
