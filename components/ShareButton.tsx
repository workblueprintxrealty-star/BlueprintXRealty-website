"use client";

import { useState } from "react";

/** Square icon button that shares via native sheet or copies the current URL. */
export default function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        // User cancelled or share failed; fall back to copying.
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable.
    }
  }

  return (
    <button
      type="button"
      className="pdp__icon-btn"
      onClick={handleShare}
      aria-label={copied ? "Link copied" : `Share ${title}`}
      title={copied ? "Link copied" : "Share"}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="18" cy="5" r="2.75" />
        <circle cx="6" cy="12" r="2.75" />
        <circle cx="18" cy="19" r="2.75" />
        <path d="M8.59 10.51l6.82-3.98M8.59 13.49l6.82 3.98" />
      </svg>
      {copied && (
        <span className="shortlist-btn__note" role="status">
          Link copied
        </span>
      )}
    </button>
  );
}
