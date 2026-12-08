import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import PropertyForm from "@/components/admin/PropertyForm";
import { KIND_LABEL } from "@/lib/admin";
import type { PropertyRow } from "@/lib/content";
import { developers, locations } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/server";

export default function EditPropertyPage({ params }: PageProps<"/admin/properties/[id]">) {
  return (
    <Suspense fallback={<div className="adm-page"><div className="adm-skeleton" style={{ height: 520 }} /></div>}>
      <EditProperty params={params} />
    </Suspense>
  );
}

async function EditProperty({ params }: { params: PageProps<"/admin/properties/[id]">["params"] }) {
  const { db } = await requireAdmin();
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { data } = await db.from("properties").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const p = data as PropertyRow;
  const view = p.kind === "primary" ? `/projects/${p.slug}` : `/resale-rentals/${p.slug}`;

  return (
    <div className="adm-page adm-page--narrow">
      <header className="adm-head">
        <div>
          <Link href={`/admin/properties?kind=${p.kind}`} className="adm-back">
            ← {KIND_LABEL[p.kind]} properties
          </Link>
          <h1 className="adm-h1">{p.name}</h1>
          <p className="adm-sub">Last updated {new Date(p.updated_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}</p>
        </div>
        {p.published && (
          <div className="adm-head__actions">
            <a href={view} target="_blank" rel="noopener noreferrer" className="adm-btn">
              View on site
            </a>
          </div>
        )}
      </header>
      <PropertyForm
        property={p}
        initialKind={p.kind}
        developers={developers.map(({ slug, name }) => ({ slug, name }))}
        locations={locations.map(({ slug, name }) => ({ slug, name }))}
      />
    </div>
  );
}
