import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { CtaBand } from "@/components/Sections";
import { locations } from "@/lib/data";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "South Mumbai Neighbourhood Guides",
  description:
    "Guides to Worli, Malabar Hill, Mahalaxmi, Prabhadevi, Lower Parel and other South Mumbai neighbourhoods, with the new residential projects in each.",
  alternates: { canonical: "/locations" },
};

export default function LocationsPage() {
  return (
    <>
      <PageHero
        short
        image={photo("1567157577867-05ccb1388e66")}
        eyebrow="Neighbourhoods"
        title={
          <>
            Know the city, <em>street by street.</em>
          </>
        }
        lede="The South Bombay neighbourhoods we know best, and the residences within them."
        crumbs={[{ name: "Locations", href: "/locations" }]}
      />
      <section className="section">
        <div className="container loc-grid">
          {locations.map((l, i) => (
            <Reveal key={l.slug} delay={(i % 3) * 0.1}>
              <Link href={`/locations/${l.slug}`} className="loc">
                <Image src={l.image} alt={l.name} fill sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 33vw" />
                <div className="loc__body">
                  <h2>{l.name}</h2>
                  <span className="meta">{l.region}</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
