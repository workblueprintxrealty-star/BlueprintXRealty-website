"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import BrochureModal from "./BrochureModal";
import { Arrow } from "./Icons";
import QuoteModal from "./QuoteModal";
import ShortlistButton from "./ShortlistButton";
import VisitModal, { upcomingDays, type Day } from "./VisitModal";

/** Hero actions on a project page: brochure, site visit, quote, WhatsApp, shortlist. */
export default function ProjectActions({
  slug,
  projectName,
  areaName,
  configurations,
  brochureUrl,
}: {
  slug: string;
  projectName: string;
  areaName: string;
  configurations: string;
  brochureUrl?: string | null;
}) {
  const [modal, setModal] = useState<"brochure" | "visit" | "quote" | null>(null);
  const [days, setDays] = useState<Day[]>([]);

  return (
    <>
      <div className="hero__ctas project-actions">
        <button type="button" className="btn btn--solid-light" onClick={() => setModal("brochure")}>
          Download brochure <Arrow />
        </button>
        <button
          type="button"
          className="btn btn--light"
          onClick={() => {
            setDays(upcomingDays());
            setModal("visit");
          }}
        >
          Book a site visit
        </button>
        <button type="button" className="btn btn--light" onClick={() => setModal("quote")}>
          Ask for quote
        </button>
        <a
          href={whatsappLink(`Hello, I am interested in ${projectName}, ${areaName}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--light"
        >
          WhatsApp
        </a>
        <ShortlistButton slug={slug} name={projectName} variant="inline" />
      </div>

      <BrochureModal
        open={modal === "brochure"}
        onClose={() => setModal(null)}
        projectName={projectName}
        brochureUrl={brochureUrl}
      />
      <VisitModal open={modal === "visit"} onClose={() => setModal(null)} projectName={projectName} days={days} />
      <QuoteModal
        open={modal === "quote"}
        onClose={() => setModal(null)}
        projectName={projectName}
        areaName={areaName}
        configurations={configurations}
      />
    </>
  );
}
