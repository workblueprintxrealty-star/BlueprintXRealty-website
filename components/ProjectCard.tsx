import Image from "next/image";
import Link from "next/link";
import { getLocation, type Project } from "@/lib/data";
import ShortlistButton from "./ShortlistButton";

/** Project card: opens the project's own page. */
export default function ProjectCard({
  project,
  sizes = "(max-width: 760px) 100vw, 33vw",
}: {
  project: Project;
  sizes?: string;
}) {
  const areaName = getLocation(project.location)?.name ?? project.address;

  return (
    <div className="card-wrap">
      <Link href={`/projects/${project.slug}`} className="card">
        <Image src={project.image} alt={project.imageMeta?.[project.image]?.alt ?? `${project.name}, ${areaName}`} fill sizes={sizes} />
        {project.ribbon && <span className="card__ribbon">{project.ribbon}</span>}
        <div className="card__body">
          <h3 className="card__title">{project.name}</h3>
          <div className="card__meta">
            <span>{areaName}</span>
            <span>{project.configurations.replace(" Residences", "")}</span>
          </div>
        </div>
      </Link>
      <ShortlistButton slug={project.slug} name={project.name} />
    </div>
  );
}
