import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/Icons";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/Sections";
import { developers } from "@/lib/data";
import { photo } from "@/lib/site";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = {
  title: "Developers We Represent in Mumbai",
  description:
    "Blueprint X Realty works in association with India's leading real estate developers including Lodha, Godrej Properties, Oberoi Realty, K Raheja Corp, Piramal Realty and more.",
  alternates: { canonical: "/developers" },
};

export default async function DevelopersPage() {
  const { projects } = await getCatalog();
  const projectsByDeveloper = (slug: string) => projects.filter((p) => p.developer === slug);
  return (
    <>
      <PageHero
        short
        image={photo("1486406146926-c627a92ad1ab")}
        eyebrow="Developers"
        title={
          <>
            Built by the <em>best</em> in the country.
          </>
        }
        lede="We work only with developers whose record of quality, delivery and transparency we can stand behind."
        crumbs={[{ name: "Developers", href: "/developers" }]}
      />
      <section className="section">
        <div className="container">
          <Reveal className="dev-grid dev-grid--light">
            {developers.map((d) => {
              const count = projectsByDeveloper(d.slug).length;
              return (
                <Link key={d.slug} href={`/developers/${d.slug}`} className="dev">
                  <div>
                    <span className="dev__name">{d.name}</span>
                    <p className="dev__blurb">{d.blurb}</p>
                  </div>
                  <span className="dev__count">
                    {count ? `${count} ${count > 1 ? "projects" : "project"}` : "View profile"}
                    <Arrow />
                  </span>
                </Link>
              );
            })}
          </Reveal>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
