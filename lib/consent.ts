/** Visitor's analytics choice, kept in localStorage. Analytics stay off only when declined. */
export const CONSENT_KEY = "bx-consent";
export const CONSENT_EVENT = "bx-consent-change";
export type Consent = "accepted" | "declined" | null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function setConsent(v: "accepted" | "declined") {
  try {
    localStorage.setItem(CONSENT_KEY, v);
    if (v === "declined") {
      localStorage.removeItem("bx-vid");
      sessionStorage.removeItem("bx-sid");
      sessionStorage.removeItem("bx-src");
    }
  } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
}
