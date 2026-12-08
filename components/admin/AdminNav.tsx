"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LEAD_SOURCES } from "@/lib/admin";


const ICON: Record<string, string> = {
  dashboard: "M3 3h7v7H3zM14 3h7v4h-7zM14 11h7v10h-7zM3 14h7v7H3z",
  leads: "M4 4h16v12H5.2L4 17.2zM8 9h8M8 12h5",
  properties: "M3 21V9l9-6 9 6v12M9 21v-7h6v7",
  plus: "M12 5v14M5 12h14",
  site: "M14 4h6v6M20 4l-9 9M18 14v6H4V6h6",
};

function Icon({ name }: { name: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="adm-nav__icon">
      <path d={ICON[name]} />
    </svg>
  );
}

export default function AdminNav({ onNavigate }: { onNavigate?: () => void }) {
  const path = usePathname();
  const params = useSearchParams();
  const source = params.get("source");
  const kind = params.get("kind");
  const is = (href: string) => path === href;

  return (
    <nav className="adm-nav" aria-label="Admin">
      <Link href="/admin/dashboard" className="adm-nav__item" aria-current={is("/admin/dashboard") ? "page" : undefined} onClick={onNavigate}>
        <Icon name="dashboard" /> Dashboard
      </Link>

      <p className="adm-nav__group">Leads</p>
      <Link href="/admin/leads" className="adm-nav__item" aria-current={is("/admin/leads") && !source ? "page" : undefined} onClick={onNavigate}>
        <Icon name="leads" /> All leads
      </Link>
      {LEAD_SOURCES.map((s) => (
        <Link
          key={s.key}
          href={`/admin/leads?source=${s.key}`}
          className="adm-nav__item adm-nav__item--sub"
          aria-current={is("/admin/leads") && source === s.key ? "page" : undefined}
          onClick={onNavigate}
        >
          {s.label}
        </Link>
      ))}

      <p className="adm-nav__group">Properties</p>
      <Link href="/admin/properties" className="adm-nav__item" aria-current={is("/admin/properties") && !kind ? "page" : undefined} onClick={onNavigate}>
        <Icon name="properties" /> All properties
      </Link>
      {[
        ["primary", "Primary projects"],
        ["resale", "Resale"],
        ["rental", "Rentals"],
      ].map(([k, label]) => (
        <Link
          key={k}
          href={`/admin/properties?kind=${k}`}
          className="adm-nav__item adm-nav__item--sub"
          aria-current={is("/admin/properties") && kind === k ? "page" : undefined}
          onClick={onNavigate}
        >
          {label}
        </Link>
      ))}
      <Link href="/admin/properties/new" className="adm-nav__item" aria-current={is("/admin/properties/new") ? "page" : undefined} onClick={onNavigate}>
        <Icon name="plus" /> Add property
      </Link>

      <a href="/" target="_blank" rel="noopener noreferrer" className="adm-nav__item adm-nav__item--muted">
        <Icon name="site" /> View site
      </a>
    </nav>
  );
}
