import { fitTitle } from "@/lib/site";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import LaunchCircle from "@/components/LaunchCircle";
import { CtaBand } from "@/components/Sections";
import { getLocation, locations } from "@/lib/data";
import { getCatalog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return locations.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) return {};
  return {
    title: fitTitle(`Luxury Flats & New Projects in ${l.name}, Mumbai`),
    description: `New luxury residential projects in ${l.name}, ${l.region}. ${l.intro}`,
    alternates: { canonical: `/locations/${l.slug}` },
    openGraph: { images: [{ url: l.image }] },
  };
}

export default async function LocationPage({ params }: Props) {
  const { slug } = await params;
  const l = getLocation(slug);
  if (!l) notFound();
  const list = (await getCatalog()).projects.filter((p) => p.location === l.slug);

  return (
    <>
      <PageHero
        image={l.image}
        eyebrow={l.region}
        title={
          <>
            Residences in <em>{l.name}.</em>
          </>
        }
        lede={l.intro}
        crumbs={[
          { name: "Locations", href: "/locations" },
          { name: l.name, href: `/locations/${l.slug}` },
        ]}
      />

      <section className="section">
        <div className="container intro">
          <Reveal>
            <p className="eyebrow">The neighbourhood</p>
          </Reveal>
          <Reveal className="prose" delay={0.1}>
            <p className="statement">{l.body[0]}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <p className="eyebrow">Projects in {l.name}</p>
          {list.length ? (
            <div className="project-grid project-grid--three">
              {list.map((p) => (
                <ProjectCard key={p.slug} project={p} sizes="(max-width: 760px) 100vw, 33vw" />
              ))}
            </div>
          ) : (
            <p className="lede">
              New inventory in {l.name} is limited and often unlisted. Speak to an advisor for current and upcoming
              availability.
            </p>
          )}
        </div>
      </section>

      <LaunchCircle neighbourhoods={locations.map((x) => x.name)} preselect={l.name} />

      <CtaBand title={<>Find your home in <em>{l.name}.</em></>} />
    </>
  );
}
