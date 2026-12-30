import Link from "next/link";

/** Consent notice shown under every lead form (DPDP Act notice + TRAI/DND consent for calls and WhatsApp). */
export default function ConsentNote({ className = "field-consent" }: { className?: string }) {
  return (
    <p className={className}>
      By submitting, you agree to our <Link href="/privacy-policy">Privacy Policy</Link> and <Link href="/terms">Terms</Link>, and
      consent to Blueprint X Realty contacting you about your enquiry by call, WhatsApp, SMS or email, even if your number is on the
      DND list. You can withdraw this consent at any time.
    </p>
  );
}
