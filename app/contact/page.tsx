import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { site, whatsappLink } from "@/lib/site";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact | Book a Private Consultation",
  description: `Speak to a Blueprint X Realty advisor about new luxury projects in South Mumbai. Call ${site.contact.phoneDisplay} or send an enquiry.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const a = site.contact.address;
  return (
    <>
      <PageHero
        short
        image={photo("1529253355930-ddbe423a2ac7")}
        eyebrow="Contact"
        title={
          <>
            Let&apos;s <em>talk.</em>
          </>
        }
        lede="Share a little about what you are looking for, and an advisor will be in touch, usually within the hour."
        crumbs={[{ name: "Contact", href: "/contact" }]}
      />
      <section className="section">
        <div className="container cta-band cta-band--form-left">
          <Reveal className="cta-band__copy">
            <div className="cta-band__contact" style={{ marginTop: 0 }}>
              <div>
                <span className="meta" style={{ color: "var(--accent-ink)" }}>Call</span>
                <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
              </div>
              <div>
                <span className="meta" style={{ color: "var(--accent-ink)" }}>Write</span>
                <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
              </div>
              <div>
                <span className="meta" style={{ color: "var(--accent-ink)" }}>WhatsApp</span>
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Message an advisor</a>
              </div>
              <div>
                <span className="meta" style={{ color: "var(--accent-ink)" }}>Follow</span>
                <a href={site.social.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
                <a href={site.social.facebook} target="_blank" rel="noopener noreferrer">Facebook</a>
              </div>
              <div>
                <span className="meta" style={{ color: "var(--accent-ink)" }}>Based in</span>
                <address style={{ fontStyle: "normal" }} className="muted">
                  {a.display}
                  <br />
                  Meetings and site visits by appointment
                  <br />
                  {site.contact.hours}
                </address>
              </div>
            </div>
          </Reveal>
          <Reveal className="cta-band__form" delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
