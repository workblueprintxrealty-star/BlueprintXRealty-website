"use client";

import Link from "next/link";
import { useId } from "react";
import type { LeadErrors } from "@/lib/leads";

/** Name / phone / optional email fields shared by the modal forms. */
export default function LeadFields({ errors, email = true }: { errors: LeadErrors; email?: boolean }) {
  const uid = useId();
  return (
    <>
      <div className="field field--half">
        <label htmlFor={uid + "name"}>Name</label>
        <input id={uid + "name"} name="name" autoComplete="name" aria-invalid={!!errors.name} />
        {errors.name && <span className="field__error">{errors.name}</span>}
      </div>
      <div className="field field--half">
        <label htmlFor={uid + "phone"}>Phone</label>
        <input id={uid + "phone"} name="phone" type="tel" autoComplete="tel" inputMode="tel" defaultValue="+91 " aria-invalid={!!errors.phone} />
        {errors.phone && <span className="field__error">{errors.phone}</span>}
      </div>
      {email && (
        <div className="field">
          <label htmlFor={uid + "email"}>Email (optional)</label>
          <input id={uid + "email"} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>
      )}
      <p className="field-consent">
        By submitting, you agree to our <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </>
  );
}
