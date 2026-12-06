import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import { CtaBand } from "@/components/Sections";
import { developers, locations, projects } from "@/lib/data";
import { photo } from "@/lib/site";

export const metadata: Metadata = {
  title: "New Luxury Projects in South Mumbai",
  description:
    "Explore new luxury residential projects in Worli, Malabar Hill, Mahalaxmi, Prabhadevi and across South Mumbai from India's leading developers.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        image={photo("1582407947304-fd86f028f716")}
        eyebrow="Residences"
        title={
          <>
            New residences across <em>South Bombay.</em>
          </>
        }
        lede="A selection of primary projects we currently represent, from India's most respected developers."
        crumbs={[{ name: "Projects", href: "/projects" }]}
      />
      <section className="section section--white">
        <div className="container">
          <ProjectsExplorer projects={projects} locations={locations} developers={developers} />
        </div>
      </section>
      <CtaBand
        title={
          <>
            Looking for something <em>not listed?</em>
          </>
        }
        text="Many of the finest residences are never publicly advertised. Tell us your brief and we will share what is available, including pre-launch and off-market inventory."
      />
    </>
  );
}
