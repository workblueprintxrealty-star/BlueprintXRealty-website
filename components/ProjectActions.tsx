"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import BrochureModal from "./BrochureModal";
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
  variant = "hero",
}: {
  /** hero: light buttons over a photo. pdp: buttons, then the brochure link, on a light page. */
  variant?: "hero" | "pdp";
  slug: string;
  projectName: string;
  areaName: string;
  configurations: string;
  brochureUrl?: string | null;
}) {
  const [modal, setModal] = useState<"brochure" | "visit" | "quote" | null>(null);
  const [days, setDays] = useState<Day[]>([]);

  const openVisit = () => {
    setDays(upcomingDays());
    setModal("visit");
  };
  const whatsapp = whatsappLink(`Hello, I am interested in ${projectName}, ${areaName}.`);

  const modals = (
    <>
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

  if (variant === "pdp") {
    return (
      <>
        <div className="pdp__ctas">
          <button type="button" className="btn btn--solid pdp__btn" onClick={openVisit}>
            Book a site visit
          </button>
          <button type="button" className="btn pdp__btn" onClick={() => setModal("quote")}>
            Ask for quote
          </button>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn pdp__btn">
            WhatsApp
          </a>
          <ShortlistButton slug={slug} name={projectName} variant="square" />
        </div>
        <button type="button" className="pdp__brochure" onClick={() => setModal("brochure")}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 3v12m0 0l-5-5m5 5l5-5M4 19h16" />
          </svg>
          Download brochure
        </button>
        {modals}
      </>
    );
  }

  return (
    <>
      <div className="hero__ctas project-actions">
        <button type="button" className="btn btn--solid-light" onClick={() => setModal("brochure")}>
          Download brochure
        </button>
        <button
          type="button"
          className="btn btn--light"
          onClick={openVisit}
        >
          Book a site visit
        </button>
        <button type="button" className="btn btn--light" onClick={() => setModal("quote")}>
          Ask for quote
        </button>
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--light"
        >
          WhatsApp
        </a>
        <ShortlistButton slug={slug} name={projectName} variant="inline" />
      </div>

      {modals}
    </>
  );
}
