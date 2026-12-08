import Link from "next/link";
import { Suspense } from "react";
import { EVENT_LABEL, fmtDate, fmtNum, RANGES, sourceLabel, type LeadRow } from "@/lib/admin";
import { requireAdmin } from "@/lib/supabase/server";

type Stats = {
  views: number;
  visitors: number;
  sessions: number;
  property_views: number;
  interactions: number;
  leads: number;
  new_leads: number;
  sources: { source: string; count: number }[];
  devices: { device: string; count: number }[];
  daily: { day: string; views: number; visitors: number }[];
  top_properties: { slug: string; views: number; clicks: number; leads: number }[];
  top_pages: { path: string; views: number }[];
  events: { type: string; count: number }[];
  leads_by_source: { source: string; count: number }[];
};

export default function DashboardPage({ searchParams }: PageProps<"/admin/dashboard">) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard searchParams={searchParams} />
    </Suspense>
  );
}

function DashboardSkeleton() {
  return (
    <div className="adm-page">
      <div className="adm-skeleton" style={{ height: 80, width: 360 }} />
      <div className="adm-stats">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="adm-skeleton" style={{ height: 150 }} />
        ))}
      </div>
    </div>
  );
}

async function Dashboard({ searchParams }: { searchParams: PageProps<"/admin/dashboard">["searchParams"] }) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const range = RANGES.some((r) => r.key === sp.range) ? (sp.range as string) : "30";

  const [{ data: stats, error }, { data: recent }, { data: props }] = await Promise.all([
    db.rpc("dashboard_stats", { days: Number(range) }),
    db.from("leads").select("*").order("created_at", { ascending: false }).limit(6),
    db.from("properties").select("slug, name, kind"),
  ]);

  const s = (stats ?? {}) as Stats;
  const names = new Map((props ?? []).map((p) => [p.slug as string, p.name as string]));
  const topProperty = s.top_properties?.[0];
  const maxDaily = Math.max(1, ...(s.daily ?? []).map((d) => d.views));
  const sourceTotal = Math.max(1, (s.sources ?? []).reduce((a, b) => a + b.count, 0));
  const deviceTotal = Math.max(1, (s.devices ?? []).reduce((a, b) => a + b.count, 0));

  return (
    <div className="adm-page">
      <header className="adm-head">
        <div>
          <p className="adm-eyebrow">Overview</p>
          <h1 className="adm-h1">Dashboard</h1>
          <p className="adm-sub">Visits, interest and leads across the site, last {range} days.</p>
        </div>
        <div className="adm-head__actions">
          <div className="adm-seg" role="group" aria-label="Date range">
            {RANGES.map((r) => (
              <Link key={r.key} href={`/admin/dashboard?range=${r.key}`} className="adm-seg__btn" aria-current={r.key === range ? "true" : undefined}>
                {r.label}
              </Link>
            ))}
          </div>
          <Link href="/admin/properties/new" className="adm-btn adm-btn--primary">
            + Add property
          </Link>
        </div>
      </header>

      {error && (
        <div className="adm-note adm-note--warn">
          <strong>Analytics could not load.</strong> {error.message}. Check that <code>supabase/schema.sql</code> has been run.
        </div>
      )}

      <section className="adm-stats">
        <Stat label="Website views" value={s.views} hint="All pages" />
        <Stat label="Unique visitors" value={s.visitors} hint={`${fmtNum(s.sessions ?? 0)} sessions`} />
        <Stat label="Property views" value={s.property_views} hint="Project & listing pages" />
        <Stat label="Interactions" value={s.interactions} hint="WhatsApp, calls, brochures…" />
        <Stat label="Leads" value={s.leads} hint={`${fmtNum(s.new_leads ?? 0)} awaiting reply`} href="/admin/leads" accent />
        <div className="adm-stat">
          <p className="adm-stat__label">Top property</p>
          <p className="adm-stat__text">{topProperty ? names.get(topProperty.slug) ?? topProperty.slug : "No data yet"}</p>
          <p className="adm-stat__hint">{topProperty ? `${fmtNum(topProperty.views)} views` : "Most engaged"}</p>
        </div>
      </section>

      <section className="adm-card">
        <div className="adm-card__head">
          <h2 className="adm-h2">Daily views</h2>
          <span className="adm-legend">
            <i className="adm-legend__views" /> Views <i className="adm-legend__visitors" /> Visitors
          </span>
        </div>
        {s.daily?.length ? (
          <div className="adm-chart" role="img" aria-label="Daily views chart">
            {s.daily.map((d) => (
              <div key={d.day} className="adm-chart__col" title={`${d.day}: ${d.views} views, ${d.visitors} visitors`}>
                <span className="adm-chart__bar" style={{ height: `${(d.views / maxDaily) * 100}%` }} />
                <span className="adm-chart__bar adm-chart__bar--v" style={{ height: `${(d.visitors / maxDaily) * 100}%` }} />
                <span className="adm-chart__day">{new Date(d.day).getDate()}</span>
              </div>
            ))}
          </div>
        ) : (
          <Empty text="Views will appear here once the site gets visitors." />
        )}
      </section>

      <div className="adm-grid">
        <section className="adm-card">
          <div className="adm-card__head">
            <h2 className="adm-h2">Traffic sources</h2>
          </div>
          {s.sources?.length ? (
            <ul className="adm-bars">
              {s.sources.map((x) => (
                <li key={x.source}>
                  <div className="adm-bars__row">
                    <span>{x.source}</span>
                    <span className="adm-mono">
                      {fmtNum(x.count)} ({Math.round((x.count / sourceTotal) * 100)}%)
                    </span>
                  </div>
                  <span className="adm-bars__track">
                    <span className="adm-bars__fill" style={{ width: `${(x.count / sourceTotal) * 100}%` }} />
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <Empty text="No visits recorded yet." />
          )}
          {!!s.devices?.length && (
            <p className="adm-foot">
              {s.devices.map((d) => `${d.device[0].toUpperCase()}${d.device.slice(1)} ${Math.round((d.count / deviceTotal) * 100)}%`).join(" · ")}
            </p>
          )}
        </section>

        <section className="adm-card adm-card--wide">
          <div className="adm-card__head">
            <h2 className="adm-h2">Most viewed properties</h2>
            <Link href="/admin/properties" className="adm-link">
              All properties →
            </Link>
          </div>
          {s.top_properties?.length ? (
            <table className="adm-table">
              <thead>
                <tr>
                  <th>Property</th>
                  <th className="num">Views</th>
                  <th className="num">Clicks</th>
                  <th className="num">Leads</th>
                </tr>
              </thead>
              <tbody>
                {s.top_properties.map((p) => (
                  <tr key={p.slug}>
                    <td>{names.get(p.slug) ?? p.slug}</td>
                    <td className="num">{fmtNum(p.views)}</td>
                    <td className="num">{fmtNum(p.clicks)}</td>
                    <td className="num">{fmtNum(p.leads)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <Empty text="Property views will appear here." />
          )}
        </section>
      </div>

      <div className="adm-grid adm-grid--3">
        <section className="adm-card">
          <h2 className="adm-h2">Leads by form</h2>
          {s.leads_by_source?.length ? (
            <ul className="adm-list">
              {s.leads_by_source.map((x) => (
                <li key={x.source}>
                  <Link href={`/admin/leads?source=${x.source}`}>{sourceLabel(x.source)}</Link>
                  <strong>{fmtNum(x.count)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <Empty text="No leads in this period." />
          )}
        </section>
        <section className="adm-card">
          <h2 className="adm-h2">What visitors tap</h2>
          {s.events?.length ? (
            <ul className="adm-list">
              {s.events.map((x) => (
                <li key={x.type}>
                  <span>{EVENT_LABEL[x.type] ?? x.type}</span>
                  <strong>{fmtNum(x.count)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <Empty text="No interactions yet." />
          )}
        </section>
        <section className="adm-card">
          <h2 className="adm-h2">Top pages</h2>
          {s.top_pages?.length ? (
            <ul className="adm-list">
              {s.top_pages.map((x) => (
                <li key={x.path}>
                  <span className="adm-ellipsis" title={x.path}>
                    {x.path}
                  </span>
                  <strong>{fmtNum(x.views)}</strong>
                </li>
              ))}
            </ul>
          ) : (
            <Empty text="No page views yet." />
          )}
        </section>
      </div>

      <section className="adm-card">
        <div className="adm-card__head">
          <h2 className="adm-h2">Latest leads</h2>
          <Link href="/admin/leads" className="adm-link">
            All leads →
          </Link>
        </div>
        {recent?.length ? (
          <table className="adm-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Form</th>
                <th>Property</th>
                <th>Received</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {(recent as LeadRow[]).map((l) => (
                <tr key={l.id}>
                  <td>
                    <strong>{l.name}</strong>
                    <br />
                    <a href={`tel:${l.phone.replace(/\s/g, "")}`} className="adm-muted">
                      {l.phone}
                    </a>
                  </td>
                  <td>{sourceLabel(l.source)}</td>
                  <td>{l.project ?? "General"}</td>
                  <td>{fmtDate(l.created_at)}</td>
                  <td>
                    <span className={`adm-pill adm-pill--${l.status}`}>{l.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <Empty text="Leads from every form on the site will appear here." />
        )}
      </section>
    </div>
  );
}

function Stat({ label, value, hint, href, accent }: { label: string; value?: number; hint: string; href?: string; accent?: boolean }) {
  const body = (
    <>
      <p className="adm-stat__label">{label}</p>
      <p className="adm-stat__value">{fmtNum(value ?? 0)}</p>
      <p className="adm-stat__hint">{hint}</p>
    </>
  );
  return href ? (
    <Link href={href} className={`adm-stat${accent ? " adm-stat--accent" : ""}`}>
      {body}
    </Link>
  ) : (
    <div className="adm-stat">{body}</div>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="adm-empty">{text}</p>;
}
