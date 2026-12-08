"use client";

import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { projectCoords, type Developer, type Location, type Project } from "@/lib/data";
import ProjectCard from "./ProjectCard";

// Leaflet needs the browser, and is only downloaded when the map is opened.
const ProjectsMap = dynamic(() => import("./ProjectsMap"), {
  ssr: false,
  loading: () => <div className="projects-map projects-map--loading" aria-busy="true" />,
});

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
  const [view, setView] = useState<"grid" | "map">("grid");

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
        <div className="view-toggle" role="group" aria-label="View">
          <button className="view-toggle__btn" aria-pressed={view === "grid"} onClick={() => setView("grid")}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
            </svg>
            Grid
          </button>
          <button className="view-toggle__btn" aria-pressed={view === "map"} onClick={() => setView("map")}>
            <svg viewBox="0 0 16 16" aria-hidden="true">
              <path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15zM8 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
            </svg>
            Map
          </button>
        </div>
      </div>

      {view === "map" && list.length ? (
        <ProjectsMap
          pins={list
            .filter((p) => p.coords ?? projectCoords[p.slug])
            .map((p) => ({
              project: p,
              pos: (p.coords ?? projectCoords[p.slug]) as [number, number],
              area: locations.find((l) => l.slug === p.location)?.name ?? "",
            }))}
        />
      ) : list.length ? (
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
