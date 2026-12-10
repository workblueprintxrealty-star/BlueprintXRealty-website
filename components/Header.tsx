"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import ShortlistLink from "./ShortlistLink";

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const logo = (
    <Link href="/" className="header__logo" aria-label={`${site.name}, home`} onClick={() => setOpen(false)}>
      <Image src="/brand/logo-gold.png" alt={site.name} width={1240} height={339} preload />
    </Link>
  );

  return (
    <>
      <header className={`header${scrolled ? " header--scrolled" : ""}`}>
        <div className="container header__inner">
          {logo}
          <nav className="header__nav" aria-label="Primary">
            {site.nav.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item.href) ? "page" : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header__actions">
            <ShortlistLink />
            <Link href="/contact" className="btn btn--light">
              Enquire
            </Link>
            <button className="menu-toggle" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="mobile-menu">
              Menu <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`mobile-menu${open ? " mobile-menu--open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu__top">
          {logo}
          <button className="menu-toggle" onClick={() => setOpen(false)} style={{ display: "inline-flex" }}>
            Close
          </button>
        </div>
        <nav aria-label="Mobile">
          {[...site.nav, { href: "/shortlist", label: "Shortlist" }, { href: "/contact", label: "Contact" }].map((item) => (
            <Link key={item.href} href={item.href} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mobile-menu__foot">
          <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
          <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
          <div className="mobile-menu__social">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
          </div>
        </div>
      </div>
    </>
  );
}
