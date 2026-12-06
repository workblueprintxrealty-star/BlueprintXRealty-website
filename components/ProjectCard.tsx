import Image from "next/image";
import Link from "next/link";
import { getLocation, type Project } from "@/lib/data";

export default function ProjectCard({
  project,
  sizes = "(max-width: 760px) 100vw, 33vw",
}: {
  project: Project;
  sizes?: string;
}) {
  const loc = getLocation(project.location);
  return (
    <Link href={`/projects/${project.slug}`} className="card">
      <Image src={project.image} alt={`${project.name}, ${loc?.name}`} fill sizes={sizes} />
      <div className="card__body">
        <h3 className="card__title">{project.name}</h3>
        <div className="card__meta">
          <span>{loc?.name}</span>
          <span>{project.configurations.replace(" Residences", "")}</span>
        </div>
      </div>
    </Link>
  );
}
