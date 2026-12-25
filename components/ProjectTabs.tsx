"use client";

import { useId, useState } from "react";
import BrochureModal from "./BrochureModal";

type Props = {
  projectName: string;
  /** Flat-wise details; when present they replace the generic BHK cards. */
  units?: { type: string; carpet: string; price: string }[];
  address: string;
  bhk: number[];
  carpet: string;
  amenities: string[];
  connectivity: { place: string; time: string }[];
  brochureUrl?: string | null;
};

const TABS = ["Floor plans", "Amenities", "Location"] as const;

/** Simple line drawing used as an indicative layout until real plans arrive. */
function PlanSketch({ rooms }: { rooms: number }) {
  // bedrooms along the top, living/dining below, kitchen at the side
  const w = 300;
  const bedW = w / rooms;
  return (
    <svg viewBox="0 0 300 200" className="plan__svg" aria-hidden="true">
      <rect x="1" y="1" width="298" height="198" />
      {Array.from({ length: rooms - 1 }, (_, i) => (
        <line key={i} x1={bedW * (i + 1)} y1="1" x2={bedW * (i + 1)} y2="86" />
      ))}
      <line x1="1" y1="86" x2="299" y2="86" />
      <line x1="210" y1="86" x2="210" y2="199" />
      {Array.from({ length: rooms }, (_, i) => (
        <text key={i} x={bedW * i + bedW / 2} y="48">
          Bed {i + 1}
        </text>
      ))}
      <text x="105" y="148">Living · Dining</text>
      <text x="255" y="148">Kitchen</text>
      {/* doors */}
      {Array.from({ length: rooms }, (_, i) => (
        <path key={i} d={`M${bedW * i + bedW / 2 - 12} 86 a12 12 0 0 1 12 -12`} />
      ))}
    </svg>
  );
}

const ICONS: [RegExp, string][] = [
  [/pool|swim/i, "M2 15c2 0 2-1.5 4-1.5S8 15 10 15s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 12V5a2 2 0 0 1 4 0M16 12V5a2 2 0 0 0-4 0M8 8h8"],
  [/gym|fitness/i, "M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"],
  [/concierge|valet/i, "M4 17h16M12 7a7 7 0 0 1 7 7v3H5v-3a7 7 0 0 1 7-7zM12 4v3"],
  [/lounge|club/i, "M4 18v-5a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v5M6 11V8a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3M4 18h16M6 18v2M18 18v2"],
  [/landscap|garden|podium/i, "M12 21V11M12 11C12 6 8 4 5 4c0 4 2 7 7 7zM12 13c0-4 3-6 7-6 0 4-3 6-7 6z"],
  [/security|safe/i, "M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6l7-3z"],
];

function AmenityIcon({ name }: { name: string }) {
  const d = ICONS.find(([re]) => re.test(name))?.[1] ?? "M12 4l8 8-8 8-8-8 8-8z";
  return (
    <svg viewBox="0 0 24 24" className="amenity__icon" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function ProjectTabs({ projectName, units = [], address, bhk, carpet, amenities, connectivity, brochureUrl }: Props) {
  const uid = useId();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Floor plans");
  const [brochure, setBrochure] = useState(false);
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(`${projectName}, ${address}`)}&z=15&output=embed`;

  return (
    <div className="ptabs">
      <div className="ptabs__list" role="tablist" aria-label={`${projectName} details`}>
        {TABS.map((t) => (
          <button
            key={t}
            role="tab"
            id={`${uid}-${t}`}
            aria-selected={tab === t}
            aria-controls={`${uid}-${t}-panel`}
            className="ptabs__tab"
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`${uid}-${tab}-panel`} aria-labelledby={`${uid}-${tab}`} className="ptabs__panel">
        {tab === "Floor plans" && units.length > 0 && (
          <div className="plans">
            {units.map((u) => (
              <article key={u.type + u.carpet} className="plan">
                <PlanSketch rooms={Math.max(1, Math.min(Number(u.type.match(/\d+/)?.[0] ?? 3), 5))} />
                <div className="plan__body">
                  <h3>{u.type}</h3>
                  <dl className="plan__meta">
                    {u.carpet && (
                      <div>
                        <dt>Carpet</dt>
                        <dd>{u.carpet}</dd>
                      </div>
                    )}
                    <div>
                      <dt>Price</dt>
                      <dd>{u.price || "On request"}</dd>
                    </div>
                  </dl>
                  <button type="button" className="link-line" onClick={() => setBrochure(true)}>
                    Request floor plan
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "Floor plans" && units.length === 0 && (
          <div className="plans">
            {(bhk.length ? bhk : [3]).map((n) => (
              <article key={n} className="plan">
                <PlanSketch rooms={Math.min(n, 5)} />
                <div className="plan__body">
                  <h3>{n} BHK</h3>
                  <p>Indicative layout. Carpet areas across the project range {carpet}.</p>
                  <button type="button" className="link-line" onClick={() => setBrochure(true)}>
                    Request floor plan
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "Amenities" && (
          <ul className="amenities">
            {amenities.map((a) => (
              <li key={a} className="amenity">
                <AmenityIcon name={a} />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        )}

        {tab === "Location" && (
          <div className="ploc">
            <div className="ploc__map">
              <iframe src={mapSrc} title={`Map of ${projectName}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div>
              <h3 className="display display-s">{address}</h3>
              <ul className="ploc__list">
                {connectivity.map((c) => (
                  <li key={c.place}>
                    <span>{c.place}</span>
                    <strong>{c.time}</strong>
                  </li>
                ))}
              </ul>
              <p className="ploc__note">Approximate drive times, off-peak.</p>
            </div>
          </div>
        )}
      </div>

      <BrochureModal open={brochure} onClose={() => setBrochure(false)} projectName={projectName} brochureUrl={brochureUrl} />
    </div>
  );
}
