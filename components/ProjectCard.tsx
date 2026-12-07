import { brochureFor } from "@/lib/assets";
import { getDeveloper, getLocation, type Project } from "@/lib/data";
import ProjectQuickView from "./ProjectQuickView";

export default function ProjectCard({
  project,
  sizes = "(max-width: 760px) 100vw, 33vw",
}: {
  project: Project;
  sizes?: string;
}) {
  const loc = getLocation(project.location);
  const dev = getDeveloper(project.developer);

  return (
    <ProjectQuickView
      sizes={sizes}
      project={{
        slug: project.slug,
        name: project.name,
        developerName: dev?.name ?? "",
        areaName: loc?.name ?? project.address,
        status: project.status,
        configurations: project.configurations,
        carpet: project.carpet,
        possession: project.possession,
        price: project.price,
        rera: project.rera,
        tagline: project.tagline,
        summary: project.summary,
        highlights: project.highlights,
        image: project.image,
        gallery: project.gallery,
        ribbon: project.ribbon,
        brochureUrl: brochureFor(project.slug),
      }}
    />
  );
}
