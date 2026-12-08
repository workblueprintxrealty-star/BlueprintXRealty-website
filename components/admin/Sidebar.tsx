"use client";

import Link from "next/link";
import { Suspense, useState, type ReactNode } from "react";
import AdminNav from "./AdminNav";

/** Navy sidebar; collapses to a top bar + drawer on small screens. */
export default function Sidebar({ account }: { account: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="adm-topbar">
        <Link href="/admin/dashboard" className="adm-topbar__logo">
          {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
          <img src="/brand/logo-gold.png" alt="Blueprint X Realty" />
        </Link>
        <button type="button" className="adm-topbar__menu" onClick={() => setOpen(true)} aria-label="Open menu">
          Menu
        </button>
      </div>
      <aside className={`adm-side${open ? " is-open" : ""}`}>
        <div className="adm-side__head">
          <Link href="/admin/dashboard" className="adm-side__logo" onClick={() => setOpen(false)}>
            {/* eslint-disable-next-line @next/next/no-img-element -- small static logo */}
            <img src="/brand/logo-gold.png" alt="Blueprint X Realty" />
          </Link>
          <p className="adm-side__label">Admin panel</p>
          <button type="button" className="adm-side__close" onClick={() => setOpen(false)} aria-label="Close menu">
            ×
          </button>
        </div>
        <Suspense fallback={null}>
          <AdminNav onNavigate={() => setOpen(false)} />
        </Suspense>
        <div className="adm-side__foot">{account}</div>
      </aside>
      {open && <button type="button" className="adm-scrim" aria-label="Close menu" onClick={() => setOpen(false)} />}
    </>
  );
}
