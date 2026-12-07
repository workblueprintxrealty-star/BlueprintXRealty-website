"use client";

import { useState } from "react";
import { SHORTLIST_MAX, toggleShortlist, useShortlist } from "@/lib/shortlist";

/** Heart toggle that adds / removes a project from the visitor's shortlist. */
export default function ShortlistButton({
  slug,
  name,
  variant = "card",
}: {
  slug: string;
  name: string;
  variant?: "card" | "inline" | "square";
}) {
  const list = useShortlist();
  const saved = list.includes(slug);
  const [note, setNote] = useState("");

  return (
    <button
      type="button"
      className={`shortlist-btn shortlist-btn--${variant}${saved ? " is-saved" : ""}`}
      aria-pressed={saved}
      aria-label={saved ? `Remove ${name} from shortlist` : `Add ${name} to shortlist`}
      title={note || (saved ? "In your shortlist" : "Add to shortlist")}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        const r = toggleShortlist(slug);
        if (r === "full") {
          setNote(`Shortlist full (${SHORTLIST_MAX} max)`);
          window.setTimeout(() => setNote(""), 2600);
        } else setNote("");
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.5 2.6c0 5.6-7.5 10.2-7.5 10.2z" />
      </svg>
      {variant === "inline" && <span>{saved ? "Shortlisted" : "Shortlist"}</span>}
      {note && (
        <span className="shortlist-btn__note" role="status">
          {note}
        </span>
      )}
    </button>
  );
}
