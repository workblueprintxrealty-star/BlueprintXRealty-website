"use client";

import { useState } from "react";
import type { Listing } from "@/lib/data";
import ListingCard from "./ListingCard";

const tabs = [
  { key: "all", label: "All" },
  { key: "Resale", label: "Resale" },
  { key: "Rent", label: "For rent" },
] as const;

export default function ListingsExplorer({ listings }: { listings: Listing[] }) {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("all");
  const list = tab === "all" ? listings : listings.filter((l) => l.type === tab);

  return (
    <>
      <div className="filters">
        <div className="filters__group" role="group" aria-label="Filter listings">
          {tabs.map((t) => (
            <button key={t.key} className="chip" aria-pressed={tab === t.key} onClick={() => setTab(t.key)}>
              {t.label}
            </button>
          ))}
        </div>
        <span className="filters__count" aria-live="polite">
          {list.length} {list.length === 1 ? "home" : "homes"}
        </span>
      </div>
      {list.length > 0 ? (
        <div className="project-grid project-grid--three">
          {list.map((l) => (
            <ListingCard key={l.slug} listing={l} />
          ))}
        </div>
      ) : (
        <p className="empty">New homes are being added. Tell us what you are looking for and we will share matching homes.</p>
      )}
    </>
  );
}
