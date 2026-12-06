import type { Metadata } from "next";
import AltRows from "@/components/AltRows";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaBand, Faq } from "@/components/Sections";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sell Your Property in South Mumbai",
  description:
    "Sell or lease your apartment in South Mumbai with Blueprint X Realty. Honest valuation, discreet marketing to qualified buyers, and end-to-end support through registration.",
  alternates: { canonical: "/sell" },
};

const faqs = [
  {
    q: "How do you value my property?",
    a: "We look at recent registered transactions in your building and neighbourhood, current competing listings, and your home's specifics such as floor, view, layout and condition. You receive a clear price range with the reasoning behind it.",
  },
  {
    q: "Will my property be publicly listed?",
    a: "Only if you want it to be. Many of our sellers prefer a discreet approach, where the home is presented privately to buyers we have already qualified.",
  },
  {
    q: "What does it cost to sell with you?",
    a: "Our fee is agreed upfront, in writing, before we begin. There are no hidden charges.",
  },
];

export default function SellPage() {
  return (
    <>
      <PageHero
        image={photo("1597047084897-51e81819a499")}
        eyebrow="Sell your property"
        title={
          <>
            Sell with <em>confidence.</em>
          </>
        }
        lede="Honest valuation, discreet marketing and a single advisor from listing to registration."
        crumbs={[{ name: "Sell", href: "/sell" }]}
      >
        <div className="hero__ctas" style={{ marginTop: 36 }}>
          <a href="#enquire" className="btn btn--solid-light">
            Get a free valuation
          </a>
        </div>
      </PageHero>

      <section className="section section--white">
        <div className="container">
          <Reveal className="intro intro--center" style={{ marginBottom: "clamp(72px, 9vw, 140px)" }}>
            <p className="eyebrow">How it works</p>
            <h2 className="display display-l">
              Four steps to <em>the right buyer</em>
            </h2>
          </Reveal>
          <AltRows
            rows={[
              {
                eyebrow: "01 · Valuation",
                title: "An honest price",
                text: "We study recent registered transactions in your building and neighbourhood to recommend a price that is realistic and well supported.",
                image: photo("1600607687939-ce8a6c25118c"),
                imageAlt: "Living room of a South Mumbai apartment",
              },
              {
                eyebrow: "02 · Presentation",
                title: "Your home, at its best",
                text: "Professional photography, a considered description and floor plans that show your home the way buyers should see it.",
                image: photo("1618221195710-dd6b41faaea6"),
                imageAlt: "Styled living room with warm light",
              },
              {
                eyebrow: "03 · Marketing",
                title: "Discreet, qualified buyers",
                text: "We present your property privately to buyers we have already met and qualified, and publicly only if you choose.",
                image: photo("1600573472550-8090b5e0745e"),
                imageAlt: "Apartment interior opening onto a terrace",
              },
              {
                eyebrow: "04 · Closing",
                title: "Through to registration",
                text: "Negotiation, agreement, society NOCs and registration, coordinated with our legal partners so nothing is left to chance.",
                image: photo("1600566753086-00f18fb6b3ea"),
                imageAlt: "Bright furnished living room",
              },
            ]}
          />
        </div>
      </section>

      <Faq items={faqs} title={<>Selling,<br /><em>explained.</em></>} />

      <CtaBand
        title={
          <>
            Request a <em>free valuation</em>
          </>
        }
        interest="Selling / leasing my property"
        submitLabel="Request valuation"
      />
    </>
  );
}
