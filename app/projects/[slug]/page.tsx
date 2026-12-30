import BackButton from "@/components/BackButton";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import EnquiryForm from "@/components/EnquiryForm";
import JsonLd, { breadcrumbLd, projectLd } from "@/components/JsonLd";
import ProductGallery from "@/components/ProductGallery";
import ProjectActions from "@/components/ProjectActions";
import ProjectCard from "@/components/ProjectCard";
import ProjectTabs from "@/components/ProjectTabs";
import { brochureFor } from "@/lib/assets";
import { bhkTypes, connectivity, getDeveloper, getLocation } from "@/lib/data";
import { getCatalog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const { projects } = await getCatalog();
  // at least one entry is required; an unknown slug simply 404s
  return projects.length ? projects.map((p) => ({ slug: p.slug })) : [{ slug: "none" }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = (await getCatalog()).projects.find((x) => x.slug === slug);
  if (!p) return {};
  const loc = getLocation(p.location);
  const dev = getDeveloper(p.developer);
  const bhk = p.configurations.replace(/ Residences?/i, "");
  const area = loc?.name ?? "Mumbai";
  // Keep the search title short enough for Google to show in full: project, area, homes, then
  // the price / floor-plan intent. The brand suffix is dropped here (it is in og:site_name).
  const homes = /BHK$/.test(bhk) ? `${bhk} Flats` : bhk;
  const title =
    [`${p.name}, ${area}: ${homes}, Price & Floor Plans`, `${p.name}, ${area}: ${bhk}, Price & Plans`, `${p.name}, ${area}: ${bhk}`].find(
      (t) => t.length <= 65,
    ) ?? `${p.name}, ${area}: Price & Floor Plans`;
  const rera = p.rera && !/x{3,}/i.test(p.rera) ? ` MahaRERA ${p.rera}.` : "";
  const core = `${p.name} by ${dev?.name ?? "the developer"} in ${area}: ${bhk}, ${p.carpet} carpet, ${p.price}. ${/ready/i.test(p.possession) ? "Ready to move" : `Possession ${p.possession}`}.`;
  // ~160 characters is what Google shows; add the extras only while they still fit.
  const description = [core + rera + " Floor plans, brochure & site visits.", core + rera, core].find((d) => d.length <= 160) ?? core;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, description, type: "website", url: `/projects/${p.slug}`, images: [{ url: p.image, alt: p.imageMeta?.[p.image]?.alt ?? `${p.name}, ${loc?.name}` }] },
    twitter: { card: "summary_large_image", title, description, images: [p.image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { projects } = await getCatalog();
  const p = projects.find((x) => x.slug === slug);
  if (!p) notFound();
  const loc = getLocation(p.location)!;
  const dev = getDeveloper(p.developer)!;
  const related = projects.filter((x) => x.slug !== p.slug && (x.location === p.location || x.developer === p.developer)).slice(0, 3);
  const more = related.length >= 2 ? related : projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={breadcrumbLd([
          { name: "Home", href: "/" },
          { name: "Projects", href: "/projects" },
          { name: loc.name, href: `/locations/${loc.slug}` },
          { name: p.name, href: `/projects/${p.slug}` },
        ])}
      />
      <div className="pdp-band" aria-hidden="true" />

      <section className="pdp">
        <div className="container pdp__back">
          <BackButton fallback="/projects" />
        </div>
        <div className="container pdp__grid">
          <div className="pdp__media">
            <ProductGallery images={[p.image, ...p.gallery]} alt={`${p.name}, ${loc.name}`} ribbon={p.ribbon} meta={p.imageMeta} />
          </div>

          <div className="pdp__info">
            <p className="qv__eyebrow">
              <Link href={`/developers/${dev.slug}`}>{dev.name}</Link> · <Link href={`/locations/${loc.slug}`}>{loc.name}</Link> · {p.status}
            </p>
            <h1 className="display display-m pdp__title">{p.name}</h1>
            <p className="qv__tagline">{p.tagline}</p>

            <dl className="qv__specs pdp__specs">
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

            <p className="qv__summary">{p.summary}</p>

            <ProjectActions
              variant="pdp"
              slug={p.slug}
              projectName={p.name}
              areaName={loc.name}
              configurations={p.configurations}
              brochureUrl={brochureFor(p.slug)}
            />

            <p className="pdp__note">
              {/* shown only once a real number is entered in admin (placeholders contain XXX) */}
              {p.rera && !/x{3,}/i.test(p.rera) ? <>MahaRERA Reg. No. {p.rera}. </> : <>MahaRERA registration details on request. </>}
              Verify at{" "}
              <a href="https://maharera.maharashtra.gov.in" target="_blank" rel="noopener noreferrer">maharera.maharashtra.gov.in</a>.
              Images are artist&apos;s impressions or representative. Prices and areas are indicative and subject to change.
            </p>
          </div>
        </div>
      </section>

      <section className="pdp-more">
        <div className="container pdp-more__grid">
          <div className="pdp-more__main">
            <div className="pdp-box">
              <h2 className="pdp-box__title">About {p.name}</h2>
              {p.description.map((para) => (
                <p key={para.slice(0, 40)} className="pdp-box__text">
                  {para}
                </p>
              ))}
            </div>

            {p.facts && p.facts.length > 0 && (
              <div className="pdp-box">
                <h2 className="pdp-box__title">At a glance</h2>
                <dl className="glance">
                  {p.facts.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {p.highlights.length > 0 && (
              <div className="pdp-box">
                <h2 className="pdp-box__title">Highlights</h2>
                <ul className="tick-list">
                  {p.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="detail__aside pdp-more__aside" id="enquire-project">
            <h2>Enquire about {p.name}</h2>
            <p style={{ margin: 0, opacity: 0.85, fontSize: 15 }}>Floor plans, current pricing and a private site visit.</p>
            <EnquiryForm dark compact project={p.name} submitLabel="Send enquiry" />
          </aside>
        </div>

        <div className="container">
          <div className="pdp-box pdp-more__wide">
            <h2 className="pdp-box__title">Floor plans, amenities &amp; location</h2>
            <ProjectTabs
              projectName={p.name}
              units={p.units}
              address={p.address}
              bhk={bhkTypes(p.configurations)}
              carpet={p.carpet}
              amenities={p.amenities}
              connectivity={connectivity[p.location] ?? []}
              brochureUrl={brochureFor(p.slug)}
            />
          </div>
        </div>
      </section>

      <section className="section section--sand pdp-similar">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">You may also consider</p>
              <h2 className="display display-m">Similar residences</h2>
            </div>
            <div className="section-head__aside">
              <Link href="/projects" className="link-line">
                All projects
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
              All projects
            </Link>
          </div>
        </div>
      </section>

      <JsonLd data={projectLd(p)} />
    </>
  );
}
