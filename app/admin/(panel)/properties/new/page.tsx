import Link from "next/link";
import { Suspense } from "react";
import PropertyForm from "@/components/admin/PropertyForm";
import type { PropertyKind } from "@/lib/content";
import { developers, locations } from "@/lib/data";
import { requireAdmin } from "@/lib/supabase/server";

export default function NewPropertyPage({ searchParams }: PageProps<"/admin/properties/new">) {
  return (
    <Suspense fallback={<div className="adm-page"><div className="adm-skeleton" style={{ height: 520 }} /></div>}>
      <NewProperty searchParams={searchParams} />
    </Suspense>
  );
}

async function NewProperty({ searchParams }: { searchParams: PageProps<"/admin/properties/new">["searchParams"] }) {
  await requireAdmin();
  const sp = await searchParams;
  const kind: PropertyKind = sp.kind === "resale" || sp.kind === "rental" ? sp.kind : "primary";
  return (
    <div className="adm-page adm-page--narrow">
      <header className="adm-head">
        <div>
          <Link href="/admin/properties" className="adm-back">
            ← Properties
          </Link>
          <h1 className="adm-h1">Add property</h1>
        </div>
      </header>
      <PropertyForm
        initialKind={kind}
        developers={developers.map(({ slug, name }) => ({ slug, name }))}
        locations={locations.map(({ slug, name }) => ({ slug, name }))}
      />
    </div>
  );
}
