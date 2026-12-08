import Link from "next/link";
import { Suspense } from "react";
import LeadsTable from "@/components/admin/LeadsTable";
import { LEAD_SOURCES, sourceLabel, type LeadRow } from "@/lib/admin";
import { requireAdmin } from "@/lib/supabase/server";

const STATUSES = ["all", "new", "contacted", "closed"] as const;

export default function LeadsPage({ searchParams }: PageProps<"/admin/leads">) {
  return (
    <Suspense fallback={<div className="adm-page"><div className="adm-skeleton" style={{ height: 420 }} /></div>}>
      <Leads searchParams={searchParams} />
    </Suspense>
  );
}

async function Leads({ searchParams }: { searchParams: PageProps<"/admin/leads">["searchParams"] }) {
  const { db } = await requireAdmin();
  const sp = await searchParams;
  const source = typeof sp.source === "string" && LEAD_SOURCES.some((s) => s.key === sp.source) ? sp.source : "";
  const status = typeof sp.status === "string" && (STATUSES as readonly string[]).includes(sp.status) ? sp.status : "all";
  const q = typeof sp.q === "string" ? sp.q.trim().slice(0, 80) : "";

  let query = db.from("leads").select("*", { count: "exact" }).order("created_at", { ascending: false }).limit(300);
  if (source) query = query.eq("source", source);
  if (status !== "all") query = query.eq("status", status);
  if (q) {
    const like = `%${q.replace(/[%_,()]/g, " ")}%`;
    query = query.or(`name.ilike.${like},phone.ilike.${like},email.ilike.${like},project.ilike.${like}`);
  }
  const { data, count, error } = await query;

  const qs = (patch: Record<string, string>) => {
    const p = new URLSearchParams({ ...(source && { source }), ...(status !== "all" && { status }), ...(q && { q }), ...patch });
    for (const [k, v] of [...p.entries()]) if (!v || v === "all") p.delete(k);
    return p.toString() ? `?${p}` : "";
  };

  return (
    <div className="adm-page">
      <header className="adm-head">
        <div>
          <p className="adm-eyebrow">Leads</p>
          <h1 className="adm-h1">{source ? sourceLabel(source) : "All leads"}</h1>
          <p className="adm-sub">{count ?? 0} {count === 1 ? "lead" : "leads"} from the website forms.</p>
        </div>
        <div className="adm-head__actions">
          <a href={`/admin/leads/export${qs({})}`} className="adm-btn">
            Export CSV
          </a>
        </div>
      </header>

      <div className="adm-toolbar">
        <div className="adm-seg" role="group" aria-label="Status">
          {STATUSES.map((s) => (
            <Link key={s} href={`/admin/leads${qs({ status: s })}`} className="adm-seg__btn" aria-current={s === status ? "true" : undefined}>
              {s === "all" ? "All" : s[0].toUpperCase() + s.slice(1)}
            </Link>
          ))}
        </div>
        <form className="adm-search" action="/admin/leads">
          {source && <input type="hidden" name="source" value={source} />}
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder="Search name, phone, email or property" aria-label="Search leads" />
          <button className="adm-btn">Search</button>
        </form>
      </div>

      {error ? (
        <div className="adm-note adm-note--warn">
          <strong>Leads could not load.</strong> {error.message}
        </div>
      ) : (
        <LeadsTable leads={(data ?? []) as LeadRow[]} showSource={!source} />
      )}
    </div>
  );
}
