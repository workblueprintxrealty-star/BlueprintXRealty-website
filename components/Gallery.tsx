"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/**
 * Photo grid that opens a full-screen, swipeable viewer.
 * The grid shows the first three photos; the viewer shows them all.
 * Keyboard: ← → to move, Esc to close. Touch: swipe left / right.
 */
export default function Gallery({
  images,
  title,
  stacked = false,
}: {
  images: string[];
  title: string;
  /** Show every photo, one below the other, instead of the three-photo grid. */
  stacked?: boolean;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const open = index !== null;
  const count = images.length;

  const go = useCallback((step: number) => setIndex((i) => (i === null ? i : (i + step + count) % count)), [count]);
  const close = useCallback(() => setIndex(null), []);

  useEffect(() => {
    const d = ref.current;
    if (!open || !d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className={stacked ? "gallery gallery--stacked" : "gallery"}>
        {(stacked ? images : images.slice(0, 3)).map((src, i) => (
          <figure key={src}>
            <button type="button" className="gallery__open" onClick={() => setIndex(i)} aria-label={`Open photo ${i + 1} of ${count}`}>
              <Image src={src} alt={`${title}, image ${i + 1}`} fill sizes={stacked || i === 0 ? "(max-width: 760px) 100vw, 66vw" : "33vw"} />
            </button>
            {!stacked && i === 2 && count > 3 && <span className="gallery__more">+{count - 3} photos</span>}
          </figure>
        ))}
      </div>

      {open &&
        createPortal(
          <dialog
            ref={ref}
            className="lightbox"
            aria-label={`${title} photos`}
            onClose={close}
            onClick={(e) => {
              if (e.target === e.currentTarget) close();
            }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <div className="lightbox__bar">
              <span className="lightbox__title">{title}</span>
              <span className="lightbox__count">
                {index! + 1} / {count}
              </span>
              <button type="button" className="lightbox__close" onClick={close} aria-label="Close photos">
                ×
              </button>
            </div>

            <div className="lightbox__stage" onClick={(e) => e.target === e.currentTarget && close()}>
              <div className="lightbox__img" key={images[index!]}>
                <Image src={images[index!]} alt={`${title}, image ${index! + 1}`} fill sizes="(max-width: 760px) 100vw, 86vw" quality={85} loading="eager" />
              </div>
              {/* warm the next photo so moving forward feels instant */}
              {count > 1 && (
                <div className="lightbox__preload" aria-hidden="true">
                  <Image src={images[(index! + 1) % count]} alt="" fill sizes="(max-width: 760px) 100vw, 86vw" quality={85} loading="eager" />
                </div>
              )}
            </div>

            {count > 1 && (
              <>
                <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Previous photo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Next photo">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <div className="lightbox__thumbs">
                  {images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      className="lightbox__thumb"
                      aria-current={i === index}
                      aria-label={`Photo ${i + 1}`}
                      onClick={() => setIndex(i)}
                    >
                      <Image src={src} alt="" fill sizes="96px" loading="eager" />
                    </button>
                  ))}
                </div>
              </>
            )}
          </dialog>,
          document.body
        )}
    </>
  );
}
