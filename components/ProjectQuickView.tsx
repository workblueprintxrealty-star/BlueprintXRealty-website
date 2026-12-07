"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { whatsappLink } from "@/lib/site";
import BrochureModal from "./BrochureModal";
import { Arrow } from "./Icons";
import Modal from "./Modal";
import ProductGallery from "./ProductGallery";
import QuoteModal from "./QuoteModal";
import ShareButton from "./ShareButton";
import ShortlistButton from "./ShortlistButton";
import VisitModal, { upcomingDays, type Day } from "./VisitModal";

export type QuickViewProject = {
  slug: string;
  name: string;
  developerName: string;
  areaName: string;
  status: string;
  configurations: string;
  carpet: string;
  possession: string;
  price: string;
  rera: string;
  tagline: string;
  summary: string;
  highlights: string[];
  image: string;
  gallery: string[];
  ribbon?: string;
  brochureUrl?: string | null;
};

/**
 * Clean full-bleed photo card on the grid; clicking it opens the detailed
 * product card showcase (specs, gallery, visit/quote/brochure CTAs) in a modal.
 */
export default function ProjectQuickView({
  project,
  sizes,
}: {
  project: QuickViewProject;
  sizes: string;
}) {
  const [open, setOpen] = useState(false);
  const [subModal, setSubModal] = useState<"visit" | "quote" | "brochure" | null>(null);
  const [days, setDays] = useState<Day[]>([]);

  return (
    <>
      <div className="card-wrap">
        <Link
          href={`/projects/${project.slug}`}
          className="card"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
              e.preventDefault();
              setOpen(true);
            }
          }}
        >
          <Image src={project.image} alt={`${project.name}, ${project.areaName}`} fill sizes={sizes} />
          {project.ribbon && <span className="card__ribbon">{project.ribbon}</span>}
          <div className="card__body">
            <h3 className="card__title">{project.name}</h3>
            <div className="card__meta">
              <span>{project.areaName}</span>
              <span>{project.configurations.replace(" Residences", "")}</span>
            </div>
          </div>
        </Link>
        <ShortlistButton slug={project.slug} name={project.name} />
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={project.name} wide>
        <div className="qv">
          <ProductGallery
            images={[project.image, ...project.gallery]}
            alt={`${project.name}, ${project.areaName}`}
            ribbon={project.ribbon}
          />

          <div className="qv__body">
            <p className="qv__eyebrow">
              {project.developerName} · {project.areaName} · {project.status}
            </p>
            <h2 className="display display-m qv__title">{project.name}</h2>
            <p className="qv__tagline">{project.tagline}</p>

            {project.highlights.length > 0 && (
              <ul className="qv__highlights" aria-label="Highlights">
                {project.highlights.slice(0, 3).map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            )}

            <dl className="qv__specs">
              <div>
                <dt>Configurations</dt>
                <dd>{project.configurations.replace(" Residences", "")}</dd>
              </div>
              <div>
                <dt>Carpet area</dt>
                <dd>{project.carpet}</dd>
              </div>
              <div>
                <dt>Possession</dt>
                <dd>{project.possession}</dd>
              </div>
              <div>
                <dt>Price</dt>
                <dd>{project.price}</dd>
              </div>
            </dl>

            <p className="qv__summary">{project.summary}</p>

            <div className="qv__ctas">
              <button
                type="button"
                className="btn btn--solid qv__btn"
                onClick={() => {
                  setDays(upcomingDays());
                  setOpen(false);
                  setSubModal("visit");
                }}
              >
                Book a visit <Arrow />
              </button>
              <button
                type="button"
                className="btn qv__btn"
                onClick={() => {
                  setOpen(false);
                  setSubModal("quote");
                }}
              >
                Ask for quote
              </button>
              <ShortlistButton slug={project.slug} name={project.name} variant="square" />
              <ShareButton title={`${project.name}, ${project.areaName}`} />
            </div>

            <div className="qv__links">
              <button
                type="button"
                className="qv__text-btn"
                onClick={() => {
                  setOpen(false);
                  setSubModal("brochure");
                }}
              >
                Download brochure
              </button>
              <a
                href={whatsappLink(
                  `Hello, I am interested in ${project.name}, ${project.areaName}. Please share details.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="qv__text-btn"
              >
                WhatsApp
              </a>
              <Link href={`/projects/${project.slug}`} className="qv__full-link" onClick={() => setOpen(false)}>
                Full residence page <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </Modal>

      <VisitModal
        open={subModal === "visit"}
        onClose={() => setSubModal(null)}
        projectName={project.name}
        days={days}
      />
      <QuoteModal
        open={subModal === "quote"}
        onClose={() => setSubModal(null)}
        projectName={project.name}
        areaName={project.areaName}
        configurations={project.configurations}
      />
      <BrochureModal
        open={subModal === "brochure"}
        onClose={() => setSubModal(null)}
        projectName={project.name}
        brochureUrl={project.brochureUrl}
      />
    </>
  );
}
