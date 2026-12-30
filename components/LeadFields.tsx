"use client";

import ConsentNote from "./ConsentNote";
import Honeypot from "./Honeypot";
import { useId } from "react";
import type { LeadErrors } from "@/lib/leads";

/** Name / phone / email fields shared by the modal forms (email is required: every visitor gets an acknowledgement). */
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
          <label htmlFor={uid + "email"}>Email</label>
          <input id={uid + "email"} name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} />
          {errors.email && <span className="field__error">{errors.email}</span>}
        </div>
      )}
      <Honeypot />
      <ConsentNote />
    </>
  );
}
