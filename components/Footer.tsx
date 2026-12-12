import Image from "next/image";
import Link from "next/link";
import { site, whatsappLink } from "@/lib/site";
import { legalLinks } from "./LegalPage";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div>
            <Image className="footer__logo" src="/brand/logo-gold.png" alt={site.name} width={1240} height={339} />
            <p className="footer__about">
              Advisory for primary residences in South Bombay, in association with India&apos;s leading developers.
              Resale and rentals across Mumbai and Navi Mumbai.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              {site.nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li>
                <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
              </li>
              <li>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </li>
              <li style={{ color: "rgba(245,241,234,.8)" }}>
                {site.contact.address.locality}, {site.contact.address.city}
              </li>
              <li style={{ color: "rgba(245,241,234,.8)" }}>{site.contact.hours}</li>
              <li className="footer__social">
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <InstagramIcon />
                </a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon />
                </a>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <WhatsAppIcon />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {process.env.BUILD_YEAR} {site.name}. MahaRERA Agent Reg. No. {site.rera}
          </span>
          <nav aria-label="Footer">
            <Link href="/about">About</Link>
            <Link href="/resale-rentals">Resale &amp; Rentals</Link>
            <Link href="/contact">Contact</Link>
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer__credit">
          {site.credit.url ? (
            <a href={site.credit.url} target="_blank" rel="noopener">
              {site.credit.label}
            </a>
          ) : (
            <span>{site.credit.label}</span>
          )}
        </div>
      </div>
    </footer>
  );
}
