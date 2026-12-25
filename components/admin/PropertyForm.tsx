"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { saveProperty, type SaveState } from "@/app/admin/actions";
import type { PropertyImage, PropertyKind, PropertyRow } from "@/lib/content";
import ImageUploader from "./ImageUploader";

type Option = { slug: string; name: string };

const STATUSES = ["New Launch", "Under Construction", "Ready to Move"];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);

function Field({
  label,
  name,
  hint,
  defaultValue,
  required,
  wide,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  hint?: string;
  defaultValue?: string | number | null;
  required?: boolean;
  wide?: boolean;
  placeholder?: string;
  type?: string;
}) {
  return (
    <label className={`adm-field${wide ? " adm-field--wide" : ""}`}>
      <span>
        {label}
        {required && <em> *</em>}
      </span>
      <input name={name} type={type} defaultValue={defaultValue ?? ""} required={required} placeholder={placeholder} step={type === "number" ? "any" : undefined} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Area({ label, name, hint, defaultValue, rows = 4, placeholder }: { label: string; name: string; hint?: string; defaultValue?: string | null; rows?: number; placeholder?: string }) {
  return (
    <label className="adm-field adm-field--wide">
      <span>{label}</span>
      <textarea name={name} rows={rows} defaultValue={defaultValue ?? ""} placeholder={placeholder} />
      {hint && <small>{hint}</small>}
    </label>
  );
}

export default function PropertyForm({
  property,
  initialKind,
  developers,
  locations,
}: {
  property?: PropertyRow;
  initialKind: PropertyKind;
  developers: Option[];
  locations: Option[];
}) {
  const [state, action, pending] = useActionState<SaveState, FormData>(saveProperty, {});
  const [kind, setKind] = useState<PropertyKind>(property?.kind ?? initialKind);
  const [images, setImages] = useState<PropertyImage[]>(property?.images ?? []);
  const [uploading, setUploading] = useState(false);
  const [removed, setRemoved] = useState<string[]>([]);
  const [slug, setSlug] = useState(property?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!!property);
  const p = property;
  const primary = kind === "primary";
  const publicPath = primary ? "/projects/" : "/resale-rentals/";

  return (
    <form action={action} className="adm-pform">
      {p && <input type="hidden" name="id" value={p.id} />}
      <input type="hidden" name="kind" value={kind} />
      <input type="hidden" name="images" value={JSON.stringify(images)} />
      <input type="hidden" name="removed_file_ids" value={removed.join(",")} />

      {!p && (
        <section className="adm-card">
          <h2 className="adm-h2">Type</h2>
          <div className="adm-seg adm-seg--lg" role="radiogroup" aria-label="Property type">
            {(
              [
                ["primary", "Primary project", "New launch or under-construction project from a developer"],
                ["resale", "Resale", "A ready home for sale"],
                ["rental", "Rental", "A home for rent"],
              ] as const
            ).map(([k, label, hint]) => (
              <button key={k} type="button" role="radio" aria-checked={kind === k} className="adm-seg__btn" onClick={() => setKind(k)}>
                <strong>{label}</strong>
                <small>{hint}</small>
              </button>
            ))}
          </div>
        </section>
      )}

      <section className="adm-card">
        <h2 className="adm-h2">Basics</h2>
        <div className="adm-fields">
          <label className="adm-field adm-field--wide">
            <span>
              {primary ? "Project name" : "Listing title"}
              <em> *</em>
            </span>
            <input
              name="name"
              required
              defaultValue={p?.name ?? ""}
              placeholder={primary ? "Godrej Trilogy" : "Sea-view residence"}
              onChange={(e) => !slugTouched && setSlug(slugify(e.target.value))}
            />
          </label>
          <label className="adm-field adm-field--wide">
            <span>Web address</span>
            <div className="adm-slug">
              <span>{publicPath}</span>
              <input
                name="slug"
                value={slug}
                onChange={(e) => {
                  setSlugTouched(true);
                  setSlug(slugify(e.target.value));
                }}
                placeholder="made-from-the-name"
              />
            </div>
            <small>Lowercase words joined by dashes. Changing it later breaks old links.</small>
          </label>

          {primary ? (
            <>
              <label className="adm-field">
                <span>Developer</span>
                <select name="developer" defaultValue={p?.developer ?? ""}>
                  <option value="">Choose…</option>
                  {developers.map((d) => (
                    <option key={d.slug} value={d.slug}>
                      {d.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="adm-field">
                <span>Neighbourhood</span>
                <select name="location" defaultValue={p?.location ?? ""}>
                  <option value="">Choose…</option>
                  {locations.map((l) => (
                    <option key={l.slug} value={l.slug}>
                      {l.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="adm-field">
                <span>Status</span>
                <select name="status" defaultValue={p?.status ?? "Under Construction"}>
                  {STATUSES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </label>
              <Field label="Address" name="address" defaultValue={p?.address} placeholder="Worli, Mumbai" />
            </>
          ) : (
            <>
              <Field label="Area / locality" name="area" defaultValue={p?.area} placeholder="Bandra West" required />
              <label className="adm-field">
                <span>City</span>
                <select name="city" defaultValue={p?.city ?? "Mumbai"}>
                  <option>Mumbai</option>
                  <option>Navi Mumbai</option>
                </select>
              </label>
            </>
          )}
        </div>
      </section>

      <section className="adm-card">
        <h2 className="adm-h2">Photos</h2>
        <ImageUploader
          initial={p?.images ?? []}
          folder={`/blueprintx/${kind}/${slug || "new"}`}
          onRemoveSaved={(id) => setRemoved((r) => [...r, id])}
          onChange={(imgs, busy) => {
            setImages(imgs);
            setUploading(busy);
          }}
        />
      </section>

      <section className="adm-card">
        <h2 className="adm-h2">Key facts</h2>
        <div className="adm-fields">
          <Field
            label="Configuration"
            name="configurations"
            defaultValue={p?.configurations}
            placeholder={primary ? "3 & 4 BHK Residences" : "3 BHK"}
            hint={primary ? "Used for floor-plan cards, e.g. 3 & 4 BHK Residences" : undefined}
          />
          <Field label="Carpet area" name="carpet" defaultValue={p?.carpet} placeholder={primary ? "1,800 to 3,600 sq. ft." : "1,650 sq. ft."} />
          <Field
            label={kind === "rental" ? "Rent" : "Price"}
            name="price"
            defaultValue={p?.price}
            placeholder={kind === "rental" ? "₹ 4.2 L / month" : primary ? "On request" : "₹ 7.8 Cr"}
          />
          {primary ? (
            <>
              <Field label="Possession" name="possession" defaultValue={p?.possession} placeholder="2028 (est.)" />
              <Field label="MahaRERA number" name="rera" defaultValue={p?.rera} placeholder="P519000XXXXX" />
            </>
          ) : (
            <>
              <Field label="Floor" name="floor" defaultValue={p?.floor} placeholder="24th of 60" />
              <Field label="Furnishing" name="furnishing" defaultValue={p?.furnishing} placeholder="Semi-furnished" />
              <Field label="Parking" name="parking" defaultValue={p?.parking} placeholder="2 covered" />
              <Field label="Facing" name="facing" defaultValue={p?.facing} placeholder="West, sea-facing" />
            </>
          )}
        </div>
      </section>

      <section className="adm-card">
        <h2 className="adm-h2">Description</h2>
        <div className="adm-fields">
          {primary && <Field label="Tagline" name="tagline" defaultValue={p?.tagline} wide placeholder="Three towers, one seafront address." hint="Short line under the name on the project page." />}
          {primary && <Field label="Summary" name="summary" defaultValue={p?.summary} wide placeholder="One sentence for cards, search results and previews." />}
          <Area label="Description" name="description" defaultValue={p?.description} rows={5} hint="Separate paragraphs with a blank line." />
          <Area label="Highlights" name="highlights" defaultValue={(p?.highlights ?? []).join("\n")} rows={4} hint="One per line." placeholder={"Sea-facing decks\nClubhouse & wellness floor"} />
          {primary && <Area label="Amenities" name="amenities" defaultValue={(p?.amenities ?? []).join("\n")} rows={4} hint="One per line." placeholder={"Temperature-controlled pool\nFully equipped gymnasium"} />}
          {primary && (
            <Area
              label="Flat types"
              name="units"
              defaultValue={(p?.units ?? []).map((u) => [u.type, u.carpet, u.price].join(" | ")).join("\n")}
              rows={4}
              hint="One per line: type | carpet area | price. Shown on the Floor plans tab."
              placeholder={"3 BHK | 1,218 sq. ft. | ₹ 6.2 Cr onwards\n4 BHK | 1,754 sq. ft. | Price on request"}
            />
          )}
          {primary && (
            <Area
              label="At a glance"
              name="facts"
              defaultValue={(p?.facts ?? []).map((x) => [x.label, x.value].join(" | ")).join("\n")}
              rows={4}
              hint="One per line: label | value."
              placeholder={"Land parcel | 4.2 acres\nTowers | 4 (G+18)"}
            />
          )}
        </div>
      </section>

      <section className="adm-card">
        <h2 className="adm-h2">Display</h2>
        <div className="adm-fields">
          <label className="adm-check">
            <input type="checkbox" name="published" defaultChecked={p ? p.published : true} />
            <span>
              <strong>Live on the website</strong>
              <small>Untick to keep it as a hidden draft.</small>
            </span>
          </label>
          {primary && (
            <label className="adm-check">
              <input type="checkbox" name="featured" defaultChecked={p?.featured ?? false} />
              <span>
                <strong>Featured on the homepage</strong>
                <small>Shown in “A curated selection of new addresses”.</small>
              </span>
            </label>
          )}
          {primary && <Field label="Ribbon" name="ribbon" defaultValue={p?.ribbon} placeholder="New launch" hint="Optional tab on the card. Use on one or two projects only." />}
          <Field label="Order" name="sort" type="number" defaultValue={p?.sort ?? 0} hint="Lower numbers appear first." />
          {primary && (
            <>
              <Field label="Map latitude" name="lat" type="number" defaultValue={p?.lat} placeholder="19.012" hint="For the projects map. Right-click a place in Google Maps to copy it." />
              <Field label="Map longitude" name="lng" type="number" defaultValue={p?.lng} placeholder="72.818" />
            </>
          )}
        </div>
      </section>

      {state.error && <p className="adm-error adm-error--block">{state.error}</p>}

      <div className="adm-savebar">
        <Link href={`/admin/properties?kind=${kind}`} className="adm-btn">
          Cancel
        </Link>
        <button className="adm-btn adm-btn--primary" disabled={pending || uploading}>
          {uploading ? "Waiting for photos…" : pending ? "Saving…" : p ? "Save changes" : "Add property"}
        </button>
      </div>
    </form>
  );
}
