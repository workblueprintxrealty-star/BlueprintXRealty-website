import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import ProjectCard from "@/components/ProjectCard";
import { CtaBand } from "@/components/Sections";
import { developers, getDeveloper } from "@/lib/data";
import { fitTitle, photo } from "@/lib/site";
import { getCatalog } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return developers.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDeveloper(slug);
  if (!d) return {};
  return {
    title: fitTitle(`${d.name} Projects in Mumbai`),
    description: `New and ready ${d.name} residences in Mumbai. Prices, floor plans and site visits through Blueprint X Realty.`,
    alternates: { canonical: `/developers/${d.slug}` },
  };
}

export default async function DeveloperPage({ params }: Props) {
  const { slug } = await params;
  const d = getDeveloper(slug);
  if (!d) notFound();
  const list = (await getCatalog()).projects.filter((p) => p.developer === d.slug);

  return (
    <>
      <PageHero
        short
        image={list[0]?.image ?? photo("1449157291145-7efd050a4d0e")}
        eyebrow="Developer"
        title={d.name}
        lede={d.blurb}
        crumbs={[
          { name: "Developers", href: "/developers" },
          { name: d.name, href: `/developers/${d.slug}` },
        ]}
      />
      <section className="section">
        <div className="container">
          <p className="eyebrow">{list.length ? `${d.short} residences we represent` : "Residences"}</p>
          {list.length ? (
            <div className="project-grid project-grid--three">
              {list.map((p) => (
                <ProjectCard key={p.slug} project={p} sizes="(max-width: 760px) 100vw, 33vw" />
              ))}
            </div>
          ) : (
            <p className="lede">
              We work with {d.name} on upcoming and existing inventory. Speak to an advisor for current availability.
            </p>
          )}
        </div>
      </section>
      <CtaBand title={<>Ask about <em>{d.short}</em> residences.</>} />
    </>
  );
}
