import type { ReactNode } from "react";
import Link from "next/link";

export const LEGAL_UPDATED = "10 December 2026";

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/disclaimer", label: "Disclaimer" },
];

/** Plain, readable layout shared by the legal pages. */
export default function LegalPage({ title, intro, children }: { title: string; intro: string; children: ReactNode }) {
  return (
    <>
      <section className="section section--navy legal-head">
        <div className="container">
          <p className="eyebrow">Legal</p>
          <h1 className="display display-l">{title}</h1>
          <p className="legal-head__date">Last updated {LEGAL_UPDATED}</p>
        </div>
      </section>
      <section className="section section--white legal-body">
        <div className="container legal">
          <p className="legal__intro">{intro}</p>
          {children}
          <nav className="legal__more" aria-label="Legal">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </>
  );
}
