"use client";

import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent, setConsent, type Consent } from "@/lib/consent";

/** Lets a visitor change their analytics choice from the Cookie Policy page. */
export default function CookieChoice() {
  const [choice, setChoice] = useState<Consent>(null);

  useEffect(() => {
    const sync = () => setChoice(getConsent());
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  return (
    <div className="cookie-choice">
      <p>
        Analytics is currently <strong>{choice === "declined" ? "off" : "on"}</strong>.
      </p>
      <button
        type="button"
        className="btn"
        onClick={() => setConsent(choice === "declined" ? "accepted" : "declined")}
      >
        {choice === "declined" ? "Allow analytics" : "Turn off analytics"}
      </button>
    </div>
  );
}
