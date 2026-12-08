"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { deleteProperty, importSampleContent, setPublished } from "@/app/admin/actions";

export default function PropertyRowActions({ id, name, published, viewHref }: { id: string; name: string; published: boolean; viewHref: string }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const run = (fn: () => Promise<unknown>) =>
    start(async () => {
      await fn();
      router.refresh();
    });

  return (
    <div className={`adm-actions${pending ? " is-busy" : ""}`}>
      <Link href={`/admin/properties/${id}`} className="adm-link">
        Edit
      </Link>
      <button type="button" className="adm-link" onClick={() => run(() => setPublished(id, !published))}>
        {published ? "Hide" : "Publish"}
      </button>
      {published && (
        <a href={viewHref} target="_blank" rel="noopener noreferrer" className="adm-link">
          View
        </a>
      )}
      <button
        type="button"
        className="adm-link adm-link--danger"
        onClick={() => {
          if (confirm(`Delete "${name}" and its photos? This cannot be undone.`)) run(() => deleteProperty(id));
        }}
      >
        Delete
      </button>
    </div>
  );
}

export function ImportSamples() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [msg, setMsg] = useState("");
  return (
    <>
      <button
        type="button"
        className="adm-btn"
        disabled={pending}
        onClick={() =>
          start(async () => {
            const r = await importSampleContent();
            setMsg(r.error ? `Import failed: ${r.error}` : `Imported ${r.added} properties.`);
            router.refresh();
          })
        }
      >
        {pending ? "Importing…" : "Import sample content"}
      </button>
      {msg && <p className="adm-muted">{msg}</p>}
    </>
  );
}
