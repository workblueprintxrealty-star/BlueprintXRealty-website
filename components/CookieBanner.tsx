"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CONSENT_EVENT, getConsent, setConsent } from "@/lib/consent";

/** Small bottom bar asking about analytics storage, shown until the visitor chooses. */
export default function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const sync = () => setShow(getConsent() === null);
    sync();
    window.addEventListener(CONSENT_EVENT, sync);
    return () => window.removeEventListener(CONSENT_EVENT, sync);
  }, []);

  if (!show) return null;
  return (
    <div className="cookie-bar" role="region" aria-label="Cookie notice">
      <p>
        We use essential storage and anonymous analytics to improve this site. <Link href="/cookie-policy">Cookie Policy</Link>
      </p>
      <div className="cookie-bar__actions">
        <button type="button" className="cookie-bar__btn" onClick={() => setConsent("declined")}>
          Decline
        </button>
        <button type="button" className="cookie-bar__btn cookie-bar__btn--solid" onClick={() => setConsent("accepted")}>
          Accept
        </button>
      </div>
    </div>
  );
}
