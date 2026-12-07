"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import { Arrow } from "./Icons";
import QuoteModal from "./QuoteModal";
import VisitModal, { upcomingDays, type Day } from "./VisitModal";

/** Hero actions on a resale / rental listing: book a visit, ask for quote, WhatsApp. */
export default function ListingActions({
  title,
  areaName,
  configuration,
  whatsappText,
}: {
  title: string;
  areaName: string;
  configuration: string;
  whatsappText: string;
}) {
  const [modal, setModal] = useState<"visit" | "quote" | null>(null);
  const [days, setDays] = useState<Day[]>([]);

  return (
    <>
      <div className="hero__ctas project-actions">
        <button
          type="button"
          className="btn btn--solid-light"
          onClick={() => {
            setDays(upcomingDays());
            setModal("visit");
          }}
        >
          Book a visit <Arrow />
        </button>
        <button type="button" className="btn btn--light" onClick={() => setModal("quote")}>
          Ask for quote
        </button>
        <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="btn btn--light">
          WhatsApp
        </a>
      </div>
      <VisitModal open={modal === "visit"} onClose={() => setModal(null)} projectName={title} days={days} />
      <QuoteModal
        open={modal === "quote"}
        onClose={() => setModal(null)}
        projectName={title}
        areaName={areaName}
        configurations={configuration}
      />
    </>
  );
}
