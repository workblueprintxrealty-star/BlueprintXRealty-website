"use client";

import { useRouter } from "next/navigation";
import { Fragment, useState, useTransition } from "react";
import { deleteLead, updateLead } from "@/app/admin/actions";
import { fmtDate, sourceLabel, type LeadRow } from "@/lib/admin";

const DETAIL_LABEL: Record<string, string> = {
  interest: "Interested in",
  date: "Visit date",
  slot: "Visit time",
  projects: "Shortlist",
  neighbourhoods: "Neighbourhoods",
  configuration: "Configuration",
  budget: "Budget",
  timeline: "Timeline",
};

export default function LeadsTable({ leads, showSource }: { leads: LeadRow[]; showSource: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState<string | null>(null);
  const [pending, start] = useTransition();

  if (!leads.length) return <p className="adm-empty adm-card">No leads match these filters yet.</p>;

  const act = (fn: () => Promise<unknown>) => start(async () => {
    await fn();
    router.refresh();
  });

  return (
    <div className={`adm-card adm-card--flush${pending ? " is-busy" : ""}`}>
      <table className="adm-table adm-table--leads">
        <thead>
          <tr>
            <th>Name</th>
            {showSource && <th>Form</th>}
            <th>Property / page</th>
            <th>Received</th>
            <th>Status</th>
            <th aria-label="Details" />
          </tr>
        </thead>
        <tbody>
          {leads.map((l) => {
            const details = Object.entries(l.details ?? {});
            const isOpen = open === l.id;
            return (
              <Fragment key={l.id}>
                <tr className={l.status === "new" ? "is-new" : undefined}>
                  <td>
                    <strong>{l.name}</strong>
                    <span className="adm-contact">
                      <a href={`tel:${l.phone.replace(/\s/g, "")}`}>{l.phone}</a>
                      <a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                      {l.email && <a href={`mailto:${l.email}`}>{l.email}</a>}
                    </span>
                  </td>
                  {showSource && <td>{sourceLabel(l.source)}</td>}
                  <td>
                    {l.project ?? <span className="adm-muted">General</span>}
                    {l.page && <span className="adm-muted adm-block">{l.page}</span>}
                  </td>
                  <td className="adm-nowrap">{fmtDate(l.created_at)}</td>
                  <td>
                    <select
                      className={`adm-status adm-status--${l.status}`}
                      value={l.status}
                      aria-label={`Status for ${l.name}`}
                      onChange={(e) => act(() => updateLead(l.id, { status: e.target.value as LeadRow["status"] }))}
                    >
                      <option value="new">New</option>
                      <option value="contacted">Contacted</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td>
                    <button type="button" className="adm-link" onClick={() => setOpen(isOpen ? null : l.id)} aria-expanded={isOpen}>
                      {isOpen ? "Hide" : "Details"}
                    </button>
                  </td>
                </tr>
                {isOpen && (
                  <tr className="adm-detail">
                    <td colSpan={showSource ? 6 : 5}>
                      <div className="adm-detail__grid">
                        <dl>
                          {details.map(([k, v]) => (
                            <div key={k}>
                              <dt>{DETAIL_LABEL[k] ?? k}</dt>
                              <dd>{v}</dd>
                            </div>
                          ))}
                          {l.message && (
                            <div>
                              <dt>Message</dt>
                              <dd>{l.message}</dd>
                            </div>
                          )}
                          {!details.length && !l.message && <p className="adm-muted">No extra details.</p>}
                        </dl>
                        <form
                          className="adm-notes"
                          onSubmit={(e) => {
                            e.preventDefault();
                            const notes = String(new FormData(e.currentTarget).get("notes") ?? "");
                            act(() => updateLead(l.id, { notes }));
                          }}
                        >
                          <label className="adm-field">
                            <span>Private notes</span>
                            <textarea name="notes" rows={3} defaultValue={l.notes ?? ""} placeholder="Called on Monday, wants a 4 BHK above 30th floor…" />
                          </label>
                          <div className="adm-row">
                            <button className="adm-btn adm-btn--primary">Save notes</button>
                            <button
                              type="button"
                              className="adm-btn adm-btn--danger"
                              onClick={() => {
                                if (confirm(`Delete the lead from ${l.name}? This cannot be undone.`)) act(() => deleteLead(l.id));
                              }}
                            >
                              Delete lead
                            </button>
                          </div>
                        </form>
                      </div>
                    </td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
