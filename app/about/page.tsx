import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/Sections";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | South Mumbai Real Estate Advisors",
  description:
    "Blueprint X Realty is a South Mumbai real estate advisory specialising in primary residences from India's leading developers.",
  alternates: { canonical: "/about" },
};

const values = [
  { t: "Focus", d: "We specialise in South Bombay. Knowing a few neighbourhoods deeply serves our clients better than knowing many superficially." },
  { t: "Discretion", d: "Our clients value privacy. Conversations, visits and transactions are handled with care." },
  { t: "Candour", d: "We would rather advise against a purchase than recommend the wrong one." },
  { t: "Continuity", d: "One advisor from first conversation through to registration and handover." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        image={photo("1595658658481-d53d3f999875")}
        eyebrow="About"
        title={
          <>
            Advisors, <em>not agents.</em>
          </>
        }
        lede="South Bombay real estate advisory for primary residences."
        crumbs={[{ name: "About", href: "/about" }]}
      />

      <section className="section">
        <div className="container intro">
          <Reveal>
            <p className="eyebrow">Our story</p>
          </Reveal>
          <Reveal className="prose" delay={0.1}>
            {/* PLACEHOLDER copy: replace with the founders' story. */}
            <p className="statement" style={{ marginBottom: 40 }}>
              Blueprint X was founded on a simple belief: buying a home in South Bombay deserves the same quality of
              advice as any other significant investment.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--navy">
        <div className="container split">
          <Reveal className="split__media">
            <Image src={photo("1503174971373-b1f69850bded")} alt="A refined living room with sea views" fill sizes="(max-width: 860px) 100vw, 50vw" />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">Principles</p>
            <h2 className="display display-m">
              What we <em>stand for.</em>
            </h2>
            <ol className="list-numbered">
              {values.map((v, i) => (
                <li key={v.t}>
                  <span className="n">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{v.t}</h3>
                    <p>{v.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
