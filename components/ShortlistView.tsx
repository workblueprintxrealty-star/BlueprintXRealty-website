"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Project } from "@/lib/data";
import { submitLead, validateLead, type LeadErrors } from "@/lib/leads";
import { clearShortlist, removeFromShortlist, useShortlist } from "@/lib/shortlist";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Icons";
import LeadFields from "./LeadFields";

type Row = { label: string; value: (p: Project) => string };

/** Side-by-side comparison of shortlisted projects, plus "send to an advisor". */
export default function ShortlistView({
  projects,
  developerNames,
  locationNames,
}: {
  projects: Project[];
  developerNames: Record<string, string>;
  locationNames: Record<string, string>;
}) {
  const slugs = useShortlist();
  const list = slugs.map((s) => projects.find((p) => p.slug === s)).filter((p): p is Project => !!p);
  const [errors, setErrors] = useState<LeadErrors>({});
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");

  const rows: Row[] = [
    { label: "Developer", value: (p) => developerNames[p.developer] ?? "" },
    { label: "Location", value: (p) => locationNames[p.location] ?? "" },
    { label: "Configuration", value: (p) => p.configurations.replace(" Residences", "") },
    { label: "Carpet area", value: (p) => p.carpet },
    { label: "Status", value: (p) => p.status },
    { label: "Possession", value: (p) => p.possession },
    { label: "Price", value: (p) => p.price },
  ];

  const names = list.map((p) => p.name).join(", ");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const next = validateLead(data);
    setErrors(next);
    if (Object.keys(next).length) return;
    setState("sending");
    await submitLead("shortlist", { ...data, projects: names });
    setState("done");
  }

  if (!list.length) {
    return (
      <div className="shortlist-empty">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.7a4.3 4.3 0 0 1 7.5 2.6c0 5.6-7.5 10.2-7.5 10.2z" />
        </svg>
        <h2 className="display display-m">Your shortlist is empty</h2>
        <p className="lede">Tap the heart on any residence to save it here and compare up to four side by side.</p>
        <Link href="/projects" className="btn btn--solid">
          Browse residences <Arrow />
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="compare" style={{ ["--cols" as string]: list.length }}>
        <div className="compare__scroll">
          <table className="compare__table">
            <thead>
              <tr>
                <th scope="col" className="compare__corner">
                  <span>{list.length} of 4</span>
                  <button type="button" className="compare__clear" onClick={clearShortlist}>
                    Clear all
                  </button>
                </th>
                {list.map((p) => (
                  <th key={p.slug} scope="col">
                    <div className="compare__head">
                      <Link href={`/projects/${p.slug}`} className="compare__img">
                        <Image src={p.image} alt={p.name} fill sizes="(max-width: 760px) 60vw, 25vw" />
                      </Link>
                      <Link href={`/projects/${p.slug}`} className="compare__name">
                        {p.name}
                      </Link>
                      <button type="button" className="compare__remove" onClick={() => removeFromShortlist(p.slug)}>
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row">{r.label}</th>
                  {list.map((p) => (
                    <td key={p.slug}>{r.value(p)}</td>
                  ))}
                </tr>
              ))}
              <tr>
                <th scope="row">Highlights</th>
                {list.map((p) => (
                  <td key={p.slug}>
                    <ul>
                      {p.highlights.slice(0, 3).map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="shortlist-send">
        <div>
          <p className="eyebrow">Next step</p>
          <h2 className="display display-m">Send your shortlist to an advisor</h2>
          <p className="lede">We will come back with current pricing, availability and a plan to visit all of them in one day.</p>
        </div>
        {state === "done" ? (
          <div className="form__done" role="status">
            <h3>Thank you.</h3>
            <p className="lede" style={{ margin: "0 0 24px" }}>
              An advisor will call you about {names}.
            </p>
            <a className="btn btn--solid" href={whatsappLink(`Hello, my shortlist: ${names}.`)} target="_blank" rel="noopener noreferrer">
              Also send on WhatsApp <Arrow />
            </a>
          </div>
        ) : (
          <form className="form" onSubmit={onSubmit} noValidate>
            <LeadFields errors={errors} />
            <div className="form__foot">
              <button type="submit" className="btn btn--solid" disabled={state === "sending"}>
                {state === "sending" ? "Sending…" : "Send shortlist"} <Arrow />
              </button>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
