"use client";

import { useMemo, useState } from "react";
import type { Developer, Location, Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

const statuses = ["New Launch", "Under Construction", "Ready to Move"] as const;

export default function ProjectsExplorer({
  projects,
  locations,
  developers,
}: {
  projects: Project[];
  locations: Location[];
  developers: Developer[];
}) {
  const [loc, setLoc] = useState<string | null>(null);
  const [status, setStatus] = useState<string | null>(null);
  const [dev, setDev] = useState<string>("");

  const usedLocations = locations.filter((l) => projects.some((p) => p.location === l.slug));
  const usedDevelopers = developers.filter((d) => projects.some((p) => p.developer === d.slug));
  const usedStatuses = statuses.filter((s) => projects.some((p) => p.status === s));

  const list = useMemo(
    () =>
      projects.filter(
        (p) => (!loc || p.location === loc) && (!status || p.status === status) && (!dev || p.developer === dev)
      ),
    [projects, loc, status, dev]
  );

  return (
    <>
      <div className="filters">
        <div className="filters__group" role="group" aria-label="Filter by location">
          <span className="filters__label">Location</span>
          <button className="chip" aria-pressed={!loc} onClick={() => setLoc(null)}>
            All
          </button>
          {usedLocations.map((l) => (
            <button key={l.slug} className="chip" aria-pressed={loc === l.slug} onClick={() => setLoc(l.slug)}>
              {l.name}
            </button>
          ))}
        </div>
        <div className="filters__group" role="group" aria-label="Filter by status">
          <span className="filters__label">Status</span>
          <button className="chip" aria-pressed={!status} onClick={() => setStatus(null)}>
            All
          </button>
          {usedStatuses.map((s) => (
            <button key={s} className="chip" aria-pressed={status === s} onClick={() => setStatus(s)}>
              {s}
            </button>
          ))}
        </div>
        <div className="filters__group">
          <label className="filters__label" htmlFor="dev-filter">
            Developer
          </label>
          <select id="dev-filter" className="chip" value={dev} onChange={(e) => setDev(e.target.value)}>
            <option value="">All developers</option>
            {usedDevelopers.map((d) => (
              <option key={d.slug} value={d.slug}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
        <span className="filters__count" aria-live="polite">
          {list.length} {list.length === 1 ? "residence" : "residences"}
        </span>
      </div>

      {list.length ? (
        <div className="project-grid project-grid--three">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p} sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw" />
          ))}
        </div>
      ) : (
        <p className="empty">
          No residences match these filters right now. Our advisors often have off-market options, so please enquire.
        </p>
      )}
    </>
  );
}
