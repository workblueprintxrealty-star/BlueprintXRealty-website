import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import { Arrow } from "@/components/Icons";
import JsonLd, { projectLd } from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProjectActions from "@/components/ProjectActions";
import ProjectCard from "@/components/ProjectCard";
import ProjectTabs from "@/components/ProjectTabs";
import Reveal from "@/components/Reveal";
import { brochureFor } from "@/lib/assets";
import { bhkTypes, connectivity, getDeveloper, getLocation, getProject, projects } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const loc = getLocation(p.location);
  const dev = getDeveloper(p.developer);
  const title = `${p.name}, ${loc?.name} | ${p.configurations} by ${dev?.name}`;
  return {
    title,
    description: `${p.summary} ${p.configurations} at ${p.name}, ${loc?.name}. Floor plans, pricing and site visits through Blueprint X Realty.`,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, images: [{ url: p.image }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const loc = getLocation(p.location)!;
  const dev = getDeveloper(p.developer)!;
  const related = projects.filter((x) => x.slug !== p.slug && (x.location === p.location || x.developer === p.developer)).slice(0, 3);
  const more = related.length >= 2 ? related : projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <PageHero
        image={p.image}
        eyebrow={`${dev.name} · ${loc.name} · ${p.status}`}
        title={p.name}
        lede={p.tagline}
        ledeStrong
        crumbs={[
          { name: "Projects", href: "/projects" },
          { name: p.name, href: `/projects/${p.slug}` },
        ]}
      >
        <ProjectActions
          slug={p.slug}
          projectName={p.name}
          areaName={loc.name}
          configurations={p.configurations}
          brochureUrl={brochureFor(p.slug)}
        />
      </PageHero>

      <section className="section--tight" style={{ paddingBottom: 0 }}>
        <div className="container">
          <dl className="facts">
            <div>
              <dt>Configuration</dt>
              <dd>{p.configurations.replace(" Residences", "")}</dd>
            </div>
            <div>
              <dt>Carpet area</dt>
              <dd>{p.carpet}</dd>
            </div>
            <div>
              <dt>Possession</dt>
              <dd>{p.possession}</dd>
            </div>
            <div>
              <dt>Price</dt>
              <dd>{p.price}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container detail">
          <div>
            <Reveal className="prose">
              <p className="eyebrow">Overview</p>
              <h2 className="display display-m">About {p.name}</h2>
              <p className="lede" style={{ marginTop: 28 }}>
                {p.summary} {p.description[0]}
              </p>
            </Reveal>

            <Reveal style={{ marginTop: 72 }}>
              <p className="eyebrow">Highlights</p>
              <ul className="tick-list">
                {p.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </Reveal>

            <p className="muted" style={{ marginTop: 56, fontSize: 13 }}>
              MahaRERA Reg. No. {p.rera} · <Link href={`/locations/${loc.slug}`}>{loc.name}</Link> · Images are representative.
            </p>
          </div>

          <aside className="detail__aside" id="enquire-project">
            <h2>Enquire about {p.name}</h2>
            <p style={{ margin: 0, opacity: 0.85, fontSize: 15 }}>Floor plans, current pricing and a private site visit.</p>
            <EnquiryForm dark compact project={p.name} submitLabel="Send enquiry" />
          </aside>
        </div>
      </section>

      <section className="section section--white">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Plans, amenities &amp; location</p>
              <h2 className="display display-m">Inside {p.name}</h2>
            </div>
          </div>
          <ProjectTabs
            projectName={p.name}
            address={p.address}
            bhk={bhkTypes(p.configurations)}
            carpet={p.carpet}
            amenities={p.amenities}
            connectivity={connectivity[p.location] ?? []}
            brochureUrl={brochureFor(p.slug)}
          />
        </div>
      </section>

      <section className="section--tight">
        <div className="container">
          <div className="gallery">
            {p.gallery.slice(0, 3).map((src, i) => (
              <figure key={src}>
                <Image src={src} alt={`${p.name}, image ${i + 1}`} fill sizes={i === 0 ? "(max-width: 760px) 100vw, 66vw" : "33vw"} />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">You may also consider</p>
              <h2 className="display display-m">Similar residences</h2>
            </div>
            <div className="section-head__aside">
              <Link href="/projects" className="link-line">
                All projects <Arrow />
              </Link>
            </div>
          </div>
          <div className="project-grid project-grid--three">
            {more.map((x) => (
              <ProjectCard key={x.slug} project={x} sizes="(max-width: 760px) 100vw, 33vw" />
            ))}
          </div>
          <div className="section-more">
            <Link href="/projects" className="btn">
              All projects <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={projectLd(p)} />
    </>
  );
}
