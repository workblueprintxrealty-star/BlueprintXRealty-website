import Link from "next/link";
import { faqs as defaultFaqs, locations } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";
import EnquiryForm from "./EnquiryForm";
import JsonLd, { faqLd } from "./JsonLd";
import Reveal from "./Reveal";

/** Navy enquiry band used at the foot of most pages. */
export function CtaBand({
  title = (
    <>
      Begin with a <em>private</em> conversation.
    </>
  ),
  text,
  project,
  interest,
  submitLabel,
  centered = false,
}: {
  centered?: boolean;
  title?: React.ReactNode;
  text?: string;
  project?: string;
  interest?: string;
  submitLabel?: string;
}) {
  return (
    <section className="section section--navy" id="enquire">
      <div className={`container cta-band ${centered ? "cta-band--centered" : "cta-band--form-left"}`}>
        <Reveal className="cta-band__copy">
          <p className="eyebrow">Enquire</p>
          <h2 className="display display-l">{title}</h2>
          {text && <p className="lede" style={{ marginTop: 28 }}>{text}</p>}
          <div className="cta-band__contact">
            <div>
              <span className="meta">Call</span>
              <a href={`tel:${site.contact.phoneHref}`}>{site.contact.phoneDisplay}</a>
            </div>
            <div>
              <span className="meta">Write</span>
              <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>
            </div>
            <div>
              <span className="meta">WhatsApp</span>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">Message us</a>
            </div>
          </div>
        </Reveal>
        <Reveal className="cta-band__form" delay={0.15}>
          <EnquiryForm dark project={project} interest={interest} submitLabel={submitLabel} />
        </Reveal>
      </div>
    </section>
  );
}

export function Marquee({ items = locations.map((l) => l.name).concat(["Cuffe Parade", "Colaba", "Tardeo", "Breach Candy", "Altamount Road", "Napean Sea Road"]) }: { items?: string[] }) {
  const row = items.map((t) => <span key={t}>{t}</span>);
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {row}
        {items.map((t) => (
          <span key={t + "-2"}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function Faq({
  items = defaultFaqs,
  title = <>Questions,<br /><em>answered.</em></>,
  reverse,
  centered,
  className = "",
}: {
  items?: { q: string; a: string }[];
  title?: React.ReactNode;
  /** Questions on the left, heading on the right. */
  reverse?: boolean;
  /** One centred column, no label, "Anything else? Ask us" on one line (homepage). */
  centered?: boolean;
  className?: string;
}) {
  if (centered) {
    return (
      <section className={`section ${className}`}>
        <div className="container faq-center">
          <Reveal className="faq-center__head">
            <h2 className="display faq__title">{title}</h2>
            <p className="faq-center__ask">
              Anything else?{" "}
              <Link href="/contact" className="link-line">
                Ask us
              </Link>
            </p>
          </Reveal>
          <Reveal className="faq__list faq-center__list" delay={0.1}>
            {items.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </Reveal>
        </div>
        <JsonLd data={faqLd(items)} />
      </section>
    );
  }
  return (
    <section className={`section ${className}`}>
      <div className={`container faq${reverse ? " faq--reverse" : ""}`}>
        <Reveal className="faq__head">
          <p className="eyebrow">Need to know</p>
          <h2 className="display faq__title">{title}</h2>
          <p className="lede" style={{ marginTop: 32, maxWidth: "22em" }}>
            Anything else?
          </p>
          <Link href="/contact" className="link-line" style={{ marginTop: 14 }}>
            Ask us
          </Link>
        </Reveal>
        <Reveal className="faq__list" delay={0.1}>
          {items.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
      <JsonLd data={faqLd(items)} />
    </section>
  );
}
