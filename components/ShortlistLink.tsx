"use client";

import Link from "next/link";
import { useShortlist } from "@/lib/shortlist";

/** Navbar link to /shortlist with the current count. */
export default function ShortlistLink({ onClick }: { onClick?: () => void }) {
  const count = useShortlist().length;
  return (
    <Link href="/shortlist" className="shortlist-link" onClick={onClick} aria-label={`Shortlist, ${count} saved`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.5 2.6c0 5.6-7.5 10.2-7.5 10.2z" />
      </svg>
      {count > 0 && <span className="shortlist-link__count">{count}</span>}
    </Link>
  );
}
