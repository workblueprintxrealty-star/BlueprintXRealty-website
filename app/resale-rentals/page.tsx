import type { Metadata } from "next";
import AltRows from "@/components/AltRows";
import ListingsExplorer from "@/components/ListingsExplorer";
import PageHero from "@/components/PageHero";
import { CtaBand } from "@/components/Sections";
import { fitTitle, photo } from "@/lib/site";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = {
  title: fitTitle("Resale & Rental Flats in Mumbai and Navi Mumbai"),
  description:
    "Buy, rent or lease ready residences across Mumbai and Navi Mumbai with Blueprint X Realty. Verified listings, honest pricing advice and end-to-end support.",
  alternates: { canonical: "/resale-rentals" },
};

export default async function ResaleRentalsPage() {
  const { listings } = await getCatalog();
  return (
    <>
      <PageHero
        image={photo("1600607687939-ce8a6c25118c")}
        eyebrow="Resale & Rentals"
        title={
          <>
            Ready homes, <em>across Mumbai</em>
          </>
        }
        lede="Beyond new launches, we buy, sell and lease residences throughout Mumbai and Navi Mumbai."
        crumbs={[{ name: "Resale & Rentals", href: "/resale-rentals" }]}
      />

      <section className="section section--white">
        <div className="container">
          <ListingsExplorer listings={listings} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <AltRows
            rows={[
              {
                eyebrow: "Resale",
                title: (
                  <>
                    Ready homes, <em>verified</em>
                  </>
                ),
                text: "We visit and verify every home before we recommend it, so you only see residences worth your time.",
                points: ["Title and document checks", "Society NOCs and agreements", "Negotiated on your behalf"],
                image: photo("1600210492486-724fe5c67fb0"),
                imageAlt: "Sunlit living room in a resale apartment",
              },
              {
                eyebrow: "Rentals",
                title: (
                  <>
                    Homes to <em>rent</em>
                  </>
                ),
                text: "Furnished and unfurnished residences for families, executives and corporate clients, across the island city and suburbs.",
                points: ["Furnished and unfurnished", "Corporate and company leases", "Focused shortlists, quick visits"],
                image: photo("1616594039964-ae9021a400a0"),
                imageAlt: "Furnished bedroom in a rental apartment",
              },
            ]}
          />
        </div>
      </section>

      <CtaBand
        title={
          <>
            Buying, renting or <em>selling?</em>
          </>
        }
        interest="Resale"
      />
    </>
  );
}
