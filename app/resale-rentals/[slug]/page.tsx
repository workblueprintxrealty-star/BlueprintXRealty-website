import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import Gallery from "@/components/Gallery";
import { Arrow } from "@/components/Icons";
import JsonLd, { abs } from "@/components/JsonLd";
import ListingActions from "@/components/ListingActions";
import ListingCard from "@/components/ListingCard";
import Money from "@/components/Money";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import { getCatalog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { listings } = await getCatalog();
  return listings.length ? listings.map((l) => ({ slug: l.slug })) : [{ slug: "none" }];
}

const typeLabel = (t: "Resale" | "Rent") => (t === "Rent" ? "for rent" : "for sale");

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const { listings, listingDetails } = await getCatalog();
  const l = listings.find((x) => x.slug === slug);
  if (!l) return {};
  const title = `${l.configuration} ${typeLabel(l.type)} in ${l.area}, ${l.city}`;
  return {
    title,
    description: `${l.title}: ${l.configuration}, ${l.size}, ${l.price}. ${listingDetails[l.slug]?.description ?? ""}`.trim(),
    alternates: { canonical: `/resale-rentals/${l.slug}` },
    openGraph: { title, images: [{ url: l.image }] },
  };
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params;
  const { listings, listingDetails } = await getCatalog();
  const l = listings.find((x) => x.slug === slug);
  if (!l) notFound();
  const d = listingDetails[l.slug];
  const heading = `${l.configuration}, ${l.area}`;
  const more = listings
    .filter((x) => x.slug !== l.slug && x.type === l.type)
    .concat(listings.filter((x) => x.slug !== l.slug && x.type !== l.type))
    .slice(0, 3);

  return (
    <>
      <PageHero
        image={l.image}
        eyebrow={`${l.type === "Rent" ? "For rent" : "Resale"} · ${l.area}, ${l.city}`}
        title={heading}
        lede={l.title}
        ledeStrong
        crumbs={[
          { name: "Resale & Rentals", href: "/resale-rentals" },
          { name: heading, href: `/resale-rentals/${l.slug}` },
        ]}
      >
        <ListingActions
          title={`${heading} (${l.type === "Rent" ? "rental" : "resale"})`}
          areaName={`${l.area}, ${l.city}`}
          configuration={l.configuration}
          whatsappText={`Hello, I am interested in the ${heading} ${typeLabel(l.type)} (${l.price}).`}
        />
      </PageHero>

      <section className="section--tight" style={{ paddingBottom: 0 }}>
        <div className="container">
          <dl className="facts">
            <div>
              <dt>{l.type === "Rent" ? "Rent" : "Price"}</dt>
              <dd>
                <Money>{l.price}</Money>
              </dd>
            </div>
            <div>
              <dt>Carpet area</dt>
              <dd>{l.size}</dd>
            </div>
            <div>
              <dt>Floor</dt>
              <dd>{d?.floor ?? "On request"}</dd>
            </div>
            <div>
              <dt>Furnishing</dt>
              <dd>{d?.furnishing ?? "On request"}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container detail">
          <div>
            <Reveal className="prose">
              <p className="eyebrow">About this home</p>
              <h2 className="display display-m">{l.title}</h2>
              {d && (
                <p className="lede" style={{ marginTop: 28 }}>
                  {d.description}
                </p>
              )}
            </Reveal>
            {d && (
              <Reveal style={{ marginTop: 64 }}>
                <p className="eyebrow">Highlights</p>
                <ul className="tick-list">
                  {d.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                  <li>Facing: {d.facing}</li>
                  <li>Parking: {d.parking}</li>
                </ul>
              </Reveal>
            )}
            <p className="muted" style={{ marginTop: 56, fontSize: 13 }}>
              Details are indicative and subject to verification. Images are representative.
            </p>
          </div>

          <aside className="detail__aside" id="enquire-listing">
            <h2>Enquire about this home</h2>
            <p style={{ margin: 0, opacity: 0.85, fontSize: 15 }}>Availability, a visit, and the full details.</p>
            <EnquiryForm dark compact project={heading} interest={l.type === "Rent" ? "Rental" : "Resale"} submitLabel="Send enquiry" />
          </aside>
        </div>
      </section>

      {d && (
        <section className="section--tight" style={{ paddingTop: 0 }}>
          <div className="container">
            <Gallery images={[...d.gallery, l.image].filter((x, i, arr) => arr.indexOf(x) === i)} title={heading} />
          </div>
        </section>
      )}

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">You may also like</p>
              <h2 className="display display-m">More homes</h2>
            </div>
            <div className="section-head__aside">
              <Link href="/resale-rentals" className="link-line">
                All homes <Arrow />
              </Link>
            </div>
          </div>
          <div className="project-grid project-grid--three">
            {more.map((x) => (
              <ListingCard key={x.slug} listing={x} />
            ))}
          </div>
          <div className="section-more">
            <Link href="/resale-rentals" className="btn">
              All homes <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "RealEstateListing",
          name: `${heading}, ${l.title}`,
          url: abs(`/resale-rentals/${l.slug}`),
          image: [l.image, ...(d?.gallery ?? [])],
          description: d?.description,
          about: {
            "@type": "Apartment",
            numberOfRooms: parseInt(l.configuration, 10) || undefined,
            floorSize: { "@type": "QuantitativeValue", value: parseInt(l.size.replace(/,/g, ""), 10) || undefined, unitText: "sq. ft." },
            address: { "@type": "PostalAddress", addressLocality: l.area, addressRegion: "Maharashtra", addressCountry: "IN" },
          },
        }}
      />
    </>
  );
}
