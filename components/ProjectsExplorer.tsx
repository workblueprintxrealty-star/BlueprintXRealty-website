"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  projectCoords,
  type Developer,
  type Location,
  type Project,
} from "@/lib/data";
import ProjectCard from "./ProjectCard";

// Leaflet needs the browser, and is only downloaded when the map is opened.
const ProjectsMap = dynamic(() => import("./ProjectsMap"), {
  ssr: false,
  loading: () => (
    <div className="projects-map projects-map--loading" aria-busy="true" />
  ),
});

const statuses = ["New Launch", "Under Construction", "Ready to Move"] as const;

/** Starting price in crore, read from text like "₹ 2.8 Cr onwards" or "₹ 99 Lakh onwards". Null = on request. */
export function priceInCr(price: string): number | null {
  const m = price
    .replace(/,/g, "")
    .match(/([\d.]+)\s*(cr|crore|lakh|lac|l)\b/i);
  if (!m) return null;
  const n = parseFloat(m[1]);
  return /^l/i.test(m[2]) ? n / 100 : n;
}

/** Whole bedroom counts offered, read from "2, 3.5 & 4 BHK Residences" and the unit list. */
function bedrooms(p: Project): Set<number> {
  const text = [p.configurations, ...(p.units ?? []).map((u) => u.type)].join(
    " ",
  );
  const out = new Set<number>();
  for (const part of text.match(/[\d.,&\sand]+(?=\s*BHK)/gi) ?? [])
    for (const n of part.match(/\d+(\.\d+)?/g) ?? [])
      out.add(Math.floor(parseFloat(n)));
  return out;
}

const budgets = [
  { key: "u3", label: "Under ₹ 3 Cr", min: 0, max: 3 },
  { key: "3-5", label: "₹ 3 to 5 Cr", min: 3, max: 5 },
  { key: "5-10", label: "₹ 5 to 10 Cr", min: 5, max: 10 },
  { key: "10-20", label: "₹ 10 to 20 Cr", min: 10, max: 20 },
  { key: "20-50", label: "₹ 20 to 50 Cr", min: 20, max: 50 },
  { key: "50", label: "₹ 50 Cr and above", min: 50, max: Infinity },
] as const;

const bhks = [
  { key: "1", label: "1 BHK", test: (b: Set<number>) => b.has(1) },
  { key: "2", label: "2 BHK", test: (b: Set<number>) => b.has(2) },
  { key: "3", label: "3 BHK", test: (b: Set<number>) => b.has(3) },
  { key: "4", label: "4 BHK", test: (b: Set<number>) => b.has(4) },
  {
    key: "5",
    label: "5+ BHK",
    test: (b: Set<number>) => [...b].some((n) => n >= 5),
  },
] as const;

const sorts = [
  { key: "", label: "Recommended" },
  { key: "price-asc", label: "Price: low to high" },
  { key: "price-desc", label: "Price: high to low" },
  { key: "name", label: "Name: A to Z" },
] as const;

type Filters = {
  q: string;
  loc: string;
  budget: string;
  bhk: string;
  status: string;
  dev: string;
  sort: string;
};
const EMPTY: Filters = {
  q: "",
  loc: "",
  budget: "",
  bhk: "",
  status: "",
  dev: "",
  sort: "",
};
const KEYS = Object.keys(EMPTY) as (keyof Filters)[];

export default function ProjectsExplorer({
  projects,
  locations,
  developers,
}: {
  projects: Project[];
  locations: Location[];
  developers: Developer[];
}) {
  const [f, setF] = useState<Filters>(EMPTY);
  const [view, setView] = useState<"grid" | "map">("grid");
  // Open by default on desktop, folded on phones. Once the bar sticks under the header it folds
  // itself so it doesn't cover the results; it reopens when scrolled back to the top on desktop.
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const wasStuck = useRef(false);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 761px)");
    setOpen(desktop.matches); // eslint-disable-line react-hooks/set-state-in-effect
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const isStuck = !e.isIntersecting && e.boundingClientRect.top < 77;
        if (wasStuck.current === isStuck) return;
        wasStuck.current = isStuck;
        setStuck(isStuck);
        setOpen(isStuck ? false : desktop.matches);
      },
      { rootMargin: "-77px 0px 0px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Filters live in the address bar (?loc=worli&budget=5-10), so a filtered view can be shared or bookmarked.
  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const init = { ...EMPTY };
    for (const k of KEYS) init[k] = sp.get(k) ?? "";
    if (KEYS.some((k) => init[k])) setF(init); // eslint-disable-line react-hooks/set-state-in-effect
  }, []);
  const set = (patch: Partial<Filters>) => {
    const next = { ...f, ...patch };
    setF(next);
    const sp = new URLSearchParams();
    for (const k of KEYS) if (next[k]) sp.set(k, next[k]);
    const qs = sp.toString();
    window.history.replaceState(
      null,
      "",
      qs ? `?${qs}` : window.location.pathname,
    );
    // While the bar is stuck, bring the top of the new results into view (keeping the bar stuck).
    // Not while typing in search, so the page doesn't jump on every keystroke.
    if (stuck && sentinel.current && !("q" in patch)) {
      const top =
        sentinel.current.getBoundingClientRect().top + window.scrollY - 70;
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
    }
  };
  const active = KEYS.filter((k) => k !== "sort" && f[k]).length;

  const usedLocations = locations.filter((l) =>
    projects.some((p) => p.location === l.slug),
  );
  const usedDevelopers = developers
    .filter((d) => projects.some((p) => p.developer === d.slug))
    .sort((a, b) => a.name.localeCompare(b.name));
  const usedStatuses = statuses.filter((s) =>
    projects.some((p) => p.status === s),
  );

  const meta = useMemo(
    () =>
      new Map(
        projects.map((p) => {
          const dev =
            developers.find((d) => d.slug === p.developer)?.name ?? "";
          const area = locations.find((l) => l.slug === p.location)?.name ?? "";
          return [
            p.slug,
            {
              cr: priceInCr(p.price),
              beds: bedrooms(p),
              text: [p.name, dev, area, p.address ?? ""]
                .join(" ")
                .toLowerCase(),
            },
          ];
        }),
      ),
    [projects, developers, locations],
  );

  const list = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    const budget = budgets.find((b) => b.key === f.budget);
    const bhk = bhks.find((b) => b.key === f.bhk);
    const out = projects.filter((p) => {
      const m = meta.get(p.slug)!;
      if (q && !q.split(/\s+/).every((w) => m.text.includes(w))) return false;
      if (f.loc && p.location !== f.loc) return false;
      if (f.status && p.status !== f.status) return false;
      if (f.dev && p.developer !== f.dev) return false;
      if (budget && (m.cr === null || m.cr < budget.min || m.cr >= budget.max))
        return false;
      if (bhk && !bhk.test(m.beds)) return false;
      return true;
    });
    if (f.sort === "name") out.sort((a, b) => a.name.localeCompare(b.name));
    if (f.sort.startsWith("price")) {
      const dir = f.sort === "price-asc" ? 1 : -1;
      // Price-on-request projects go last either way.
      out.sort((a, b) => {
        const x = meta.get(a.slug)!.cr,
          y = meta.get(b.slug)!.cr;
        if (x === null || y === null)
          return (x === null ? 1 : 0) - (y === null ? 1 : 0);
        return (x - y) * dir;
      });
    }
    return out;
  }, [projects, meta, f]);

  return (
    <>
      <div ref={sentinel} className="fpanel-sentinel" aria-hidden="true" />
      <div
        className={`fpanel${open ? " is-open" : ""}${stuck ? " is-stuck" : ""}`}
      >
        <div className="fpanel__bar">
          <label className="ffield__box fpanel__search">
            <span className="sr-only">Search projects</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" />
              <path d="M16 16l4.5 4.5" />
            </svg>
            <input
              type="search"
              placeholder="Search projects or areas"
              value={f.q}
              onChange={(e) => set({ q: e.target.value })}
            />
          </label>
          <button
            type="button"
            className="fpanel__toggle"
            aria-expanded={open}
            aria-controls="fpanel-drawer"
            onClick={() => setOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
              <circle cx="16" cy="7" r="2" />
              <circle cx="10" cy="17" r="2" />
            </svg>
            Filters
            {active - (f.q ? 1 : 0) > 0 && (
              <span className="fpanel__badge">{active - (f.q ? 1 : 0)}</span>
            )}
            <svg
              className="fpanel__chev"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
          <div className="fpanel__top">
            <div className="fpanel__meta">
              <span className="fpanel__count" aria-live="polite">
                <strong>{list.length}</strong>{" "}
                {list.length === 1 ? "residence" : "residences"}
              </span>
              {active > 0 && (
                <button
                  type="button"
                  className="fpanel__clear"
                  onClick={() => set({ ...EMPTY, sort: f.sort })}
                >
                  Clear all
                </button>
              )}
            </div>
            <div className="view-toggle" role="group" aria-label="View">
              <button
                className="view-toggle__btn"
                aria-pressed={view === "grid"}
                onClick={() => setView("grid")}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z" />
                </svg>
                Grid
              </button>
              <button
                className="view-toggle__btn"
                aria-pressed={view === "map"}
                onClick={() => setView("map")}
              >
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 15s5-4.6 5-8.5A5 5 0 0 0 3 6.5C3 10.4 8 15 8 15zM8 8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
                </svg>
                Map
              </button>
            </div>
          </div>
        </div>

        <div className="fpanel__drawer" id="fpanel-drawer" inert={!open}>
          <div className="fpanel__drawer-inner">
            <div className="fpanel__grid">
              <SelectField
                label="Location"
                value={f.loc}
                onChange={(v) => set({ loc: v })}
                placeholder="All locations"
                options={usedLocations.map((l) => [l.slug, l.name])}
              />
              <SelectField
                label="Budget"
                value={f.budget}
                onChange={(v) => set({ budget: v })}
                placeholder="Any budget"
                options={budgets.map((b) => [b.key, b.label])}
              />
              <SelectField
                label="Bedrooms"
                value={f.bhk}
                onChange={(v) => set({ bhk: v })}
                placeholder="Any size"
                options={bhks.map((b) => [b.key, b.label])}
              />
              <SelectField
                label="Status"
                value={f.status}
                onChange={(v) => set({ status: v })}
                placeholder="Any status"
                options={usedStatuses.map((st) => [st, st])}
              />
              <SelectField
                label="Developer"
                value={f.dev}
                onChange={(v) => set({ dev: v })}
                placeholder="All developers"
                options={usedDevelopers.map((d) => [d.slug, d.name])}
              />
              <SelectField
                label="Sort by"
                value={f.sort}
                onChange={(v) => set({ sort: v })}
                options={sorts.map((o) => [o.key, o.label])}
              />
            </div>
            {f.budget && (
              <p className="fpanel__note">
                Price-on-request projects are not shown in budget results.
              </p>
            )}
            {stuck && (
              <button
                type="button"
                className="fpanel__done"
                onClick={() => setOpen(false)}
              >
                Show {list.length}{" "}
                {list.length === 1 ? "residence" : "residences"}
              </button>
            )}
          </div>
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
            <ProjectCard
              key={p.slug}
              project={p}
              sizes="(max-width: 760px) 100vw, (max-width: 1080px) 50vw, 33vw"
            />
          ))}
        </div>
      ) : (
        <p className="empty">
          No residences match these filters right now. Our advisors often have
          off-market options, so please enquire.
        </p>
      )}
    </>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: [string, string][];
  placeholder?: string;
}) {
  return (
    <label className={`ffield${value && placeholder ? " is-set" : ""}`}>
      <span className="ffield__label">{label}</span>
      <span className="ffield__box ffield__box--select">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          {placeholder && <option value="">{placeholder}</option>}
          {options.map(([v, t]) => (
            <option key={v} value={v}>
              {t}
            </option>
          ))}
        </select>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </span>
    </label>
  );
}
