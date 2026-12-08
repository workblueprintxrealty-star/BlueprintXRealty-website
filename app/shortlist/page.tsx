import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ShortlistView from "@/components/ShortlistView";
import { developers, locations } from "@/lib/data";
import { photo } from "@/lib/site";
import { getCatalog } from "@/lib/content";

export const metadata: Metadata = {
  title: "Your Shortlist",
  description: "Compare your shortlisted residences side by side.",
  alternates: { canonical: "/shortlist" },
  // personal page: never index
  robots: { index: false, follow: true },
};

export default async function ShortlistPage() {
  const { projects } = await getCatalog();
  return (
    <>
      <PageHero
        short
        image={photo("1503174971373-b1f69850bded")}
        eyebrow="Shortlist"
        title={
          <>
            Compare <em>side by side</em>
          </>
        }
        crumbs={[{ name: "Shortlist", href: "/shortlist" }]}
      />
      <section className="section section--white">
        <div className="container">
          <ShortlistView
            projects={projects}
            developerNames={Object.fromEntries(developers.map((d) => [d.slug, d.name]))}
            locationNames={Object.fromEntries(locations.map((l) => [l.slug, l.name]))}
          />
        </div>
      </section>
    </>
  );
}
