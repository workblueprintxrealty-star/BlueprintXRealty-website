import Link from "next/link";
import { Suspense } from "react";
import PropertyRowActions, { ImportSamples } from "@/components/admin/PropertyRowActions";
import { KIND_LABEL } from "@/lib/admin";
import type { PropertyImage, PropertyRow } from "@/lib/content";
import { developers, locations } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/server";

const KINDS = ["all", "primary", "resale", "rental"] as const;

export default function PropertiesPage({ searchParams }: PageProps<"/admin/properties">) {
  return (
    <Suspense fallback={<div className="adm-page"><div className="adm-skeleton" style={{ height: 420 }} /></div>}>
      <Properties searchParams={searchParams} />
    </Suspense>
  );
}

async function Properties({ searchParams }: { searchParams: PageProps<"/admin/properties">["searchParams"] }) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const kind = typeof sp.kind === "string" && (KINDS as readonly string[]).includes(sp.kind) ? sp.kind : "all";
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";
  const loc = typeof sp.loc === "string" && locations.some((l) => l.slug === sp.loc) ? sp.loc : "";

  let query = db.from("properties").select("*").order("kind").order("sort").order("created_at", { ascending: false });
  if (kind !== "all") query = query.eq("kind", kind);
  if (loc) query = query.eq("location", loc);
  if (q) {
    const like = `%${q.replace(/[%_,()]/g, " ")}%`;
    query = query.or(`name.ilike.${like},slug.ilike.${like},area.ilike.${like}`);
  }
  const { data, error } = await query;
  const rows = (data ?? []) as PropertyRow[];

  const place = (r: PropertyRow) =>
    r.kind === "primary"
      ? [locations.find((l) => l.slug === r.location)?.name, developers.find((d) => d.slug === r.developer)?.name].filter(Boolean).join(" · ")
      : [r.area, r.city].filter(Boolean).join(", ");
  const href = (r: PropertyRow) => (r.kind === "primary" ? `/projects/${r.slug}` : `/resale-rentals/${r.slug}`);

  return (
    <div className="adm-page">
      <header className="adm-head">
        <div>
          <p className="adm-eyebrow">Properties</p>
          <h1 className="adm-h1">{kind === "all" ? "All properties" : `${KIND_LABEL[kind]} ${kind === "primary" ? "projects" : "listings"}`}</h1>
          <p className="adm-sub">
            {rows.length} {rows.length === 1 ? "property" : "properties"}. Hidden ones are kept here but not shown on the site.
          </p>
        </div>
        <div className="adm-head__actions">
          <Link href={`/admin/properties/new${kind !== "all" ? `?kind=${kind}` : ""}`} className="adm-btn adm-btn--primary">
            + Add {kind === "all" ? "property" : KIND_LABEL[kind].toLowerCase()}
          </Link>
        </div>
      </header>

      {sp.saved && <div className="adm-note adm-note--ok">Saved. The website has been updated.</div>}

      <div className="adm-toolbar">
        <div className="adm-seg" role="group" aria-label="Type">
          {KINDS.map((k) => (
            <Link key={k} href={k === "all" ? "/admin/properties" : `/admin/properties?kind=${k}`} className="adm-seg__btn" aria-current={k === kind ? "true" : undefined}>
              {k === "all" ? "All" : KIND_LABEL[k]}
            </Link>
          ))}
        </div>
        <form className="adm-filter" action="/admin/properties" method="get">
          {kind !== "all" && <input type="hidden" name="kind" value={kind} />}
          <input type="search" name="q" defaultValue={q} placeholder="Search by name" aria-label="Search properties by name" className="adm-filter__input" />
          <select name="loc" defaultValue={loc} aria-label="Filter by area" className="adm-filter__select">
            <option value="">All areas</option>
            {locations.map((l) => (
              <option key={l.slug} value={l.slug}>
                {l.name}
              </option>
            ))}
          </select>
          <button type="submit" className="adm-btn">Filter</button>
          {(q || loc) && (
            <Link href={kind === "all" ? "/admin/properties" : `/admin/properties?kind=${kind}`} className="adm-btn">
              Clear
            </Link>
          )}
        </form>
      </div>

      {error ? (
        <div className="adm-note adm-note--warn">
          <strong>Properties could not load.</strong> {error.message}. Check that <code>supabase/schema.sql</code> has been run.
        </div>
      ) : rows.length || q || loc ? (
        rows.length === 0 ? (
          <div className="adm-card adm-empty-state">
            <p className="adm-sub">No properties match this search.</p>
          </div>
        ) : (
        <div className="adm-card adm-card--flush">
          <table className="adm-table adm-table--props">
            <thead>
              <tr>
                <th>Property</th>
                <th>Type</th>
                <th>Price</th>
                <th>Photos</th>
                <th>Status</th>
                <th aria-label="Actions" />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => {
                const cover = (r.images as PropertyImage[])[0]?.url;
                return (
                  <tr key={r.id} className={r.published ? undefined : "is-hidden"}>
                    <td>
                      <div className="adm-prop">
                        {cover ? (
                          // eslint-disable-next-line @next/next/no-img-element -- admin thumbnail
                          <img src={cover.includes("imagekit.io") ? `${cover}?tr=w-160,h-120,fo-auto` : cover} alt="" className="adm-prop__img" />
                        ) : (
                          <span className="adm-prop__img adm-prop__img--empty">No photo</span>
                        )}
                        <span>
                          <Link href={`/admin/properties/${r.id}`} className="adm-prop__name">
                            {r.name}
                          </Link>
                          <span className="adm-muted adm-block">{place(r) || r.configurations}</span>
                          {(r.featured || r.ribbon) && (
                            <span className="adm-tags">
                              {r.featured && <span className="adm-tag">Featured</span>}
                              {r.ribbon && <span className="adm-tag">{r.ribbon}</span>}
                            </span>
                          )}
                        </span>
                      </div>
                    </td>
                    <td>{KIND_LABEL[r.kind]}</td>
                    <td>{r.price ?? "On request"}</td>
                    <td>{(r.images ?? []).length}</td>
                    <td>
                      <span className={`adm-pill ${r.published ? "adm-pill--contacted" : "adm-pill--closed"}`}>{r.published ? "Live" : "Hidden"}</span>
                    </td>
                    <td>
                      <PropertyRowActions id={r.id} name={r.name} published={r.published} viewHref={href(r)} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        )
      ) : (
        <div className="adm-card adm-empty-state">
          <h2 className="adm-h2">No properties yet</h2>
          <p className="adm-sub">Add your first property, or bring in the sample projects and listings currently shown on the website to edit them here.</p>
          <div className="adm-row">
            <Link href="/admin/properties/new" className="adm-btn adm-btn--primary">
              + Add property
            </Link>
            <ImportSamples />
          </div>
        </div>
      )}
    </div>
  );
}
