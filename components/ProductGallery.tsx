"use client";

import Image from "next/image";
import { useState } from "react";
import Modal from "./Modal";

/** Architectural storyboard gallery with slow filmic Ken Burns motion, frame counter, and lightbox. */
export default function ProductGallery({
  images,
  alt,
  ribbon,
}: {
  images: string[];
  alt: string;
  ribbon?: string;
}) {
  const photos = Array.from(new Set(images.filter(Boolean)));
  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);

  const count = photos.length;
  const active = photos[index] ?? photos[0];
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <div className="pdp-gallery">
      <div className="pdp-gallery__stage">
        {active && (
          <div key={active} className="pdp-gallery__frame">
            <Image
              src={active}
              alt={`${alt} — photo ${index + 1}`}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 52vw"
              quality={85}
            />
          </div>
        )}

        {ribbon && <span className="card__ribbon">{ribbon}</span>}

        <div className="pdp-gallery__hud">
          {count > 1 && (
            <span className="pdp-gallery__counter" aria-live="polite">
              {pad(index)} / {pad(count - 1)}
            </span>
          )}
          <button
            type="button"
            className="pdp-gallery__expand"
            onClick={() => setExpanded(true)}
            aria-label="Expand image"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            <span>Expand</span>
          </button>
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              className="pdp-gallery__arrow pdp-gallery__arrow--prev"
              onClick={prev}
              aria-label="Previous photo"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              className="pdp-gallery__arrow pdp-gallery__arrow--next"
              onClick={next}
              aria-label="Next photo"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="pdp-gallery__thumbs" role="tablist" aria-label="Property filmstrip">
          {photos.map((src, i) => (
            <button
              key={src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`View frame ${pad(i)}`}
              className={`pdp-gallery__thumb${i === index ? " is-active" : ""}`}
              onClick={() => setIndex(i)}
            >
              <Image src={src} alt={`${alt} thumbnail ${i + 1}`} fill sizes="120px" />
              <span className="pdp-gallery__thumb-num">{pad(i)}</span>
            </button>
          ))}
        </div>
      )}

      <Modal open={expanded} onClose={() => setExpanded(false)} title={`${alt} — full view`}>
        <div className="pdp-lightbox">
          <div className="pdp-lightbox__img">
            {active && <Image src={active} alt={`${alt} — full view ${index + 1}`} fill sizes="90vw" quality={90} />}
          </div>
          {count > 1 && (
            <div className="pdp-lightbox__bar">
              <button type="button" className="btn" onClick={prev}>
                Previous
              </button>
              <span className="pdp-lightbox__count">
                {pad(index)} / {pad(count - 1)}
              </span>
              <button type="button" className="btn" onClick={next}>
                Next
              </button>
            </div>
          )}
        </div>
      </Modal>
    </div>
  );
}
