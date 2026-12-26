"use client";

import Image from "next/image";
import { useRef, useState } from "react";

/** Photo gallery: main photo with arrows and counter (desktop), swipe and thumbnails (all sizes). */
export default function ProductGallery({
  images,
  alt,
  ribbon,
  meta = {},
}: {
  images: string[];
  alt: string;
  ribbon?: string;
  meta?: Record<string, { alt?: string; label?: string }>;
}) {
  const photos = Array.from(new Set(images.filter(Boolean)));
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);

  const count = photos.length;
  const active = photos[index] ?? photos[0];
  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);
  const pad = (n: number) => String(n + 1).padStart(2, "0");

  return (
    <div className="pdp-gallery">
      <div
        className="pdp-gallery__stage"
        onTouchStart={(e) => {
          touchX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null || count < 2) return;
          const dx = e.changedTouches[0].clientX - touchX.current;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
          touchX.current = null;
        }}
      >
        {active && (
          <div key={active} className="pdp-gallery__frame">
            <Image
              src={active}
              alt={meta[active]?.alt ?? `${alt}, photo ${index + 1}`}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 52vw"
              quality={85}
            />
          </div>
        )}

        {ribbon && <span className="card__ribbon">{ribbon}</span>}
        {active && meta[active]?.label && <span className="pdp-gallery__label">{meta[active].label}</span>}

        <div className="pdp-gallery__hud">
          {count > 1 && (
            <span className="pdp-gallery__counter" aria-live="polite">
              {pad(index)} / {pad(count - 1)}
            </span>
          )}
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
              <Image src={src} alt={meta[src]?.alt ?? `${alt} thumbnail ${i + 1}`} fill sizes="120px" />
              <span className="pdp-gallery__thumb-num">{pad(i)}</span>
            </button>
          ))}
        </div>
      )}

    </div>
  );
}
