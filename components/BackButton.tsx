"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

/**
 * Goes back to the page the visitor came from. If they landed here directly
 * (from Google, a shared link, WhatsApp), there is no page on this site to go
 * back to, so it falls back to a real link instead.
 */
export default function BackButton({ fallback, label = "Back" }: { fallback: string; label?: string }) {
  const router = useRouter();

  return (
    <Link
      href={fallback}
      className="back-btn"
      onClick={(e) => {
        const ref = document.referrer;
        if (window.history.length > 1 && ref && new URL(ref).origin === window.location.origin) {
          e.preventDefault();
          router.back();
        }
      }}
    >
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 5l-7 7 7 7" />
      </svg>
      {label}
    </Link>
  );
}
