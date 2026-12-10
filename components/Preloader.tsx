"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

const SEEN_KEY = "bx-intro-seen";
const EXIT_START_MS = 4300; // when the CSS wipe (pl-exit) begins

/*
  Everything is drawn on top of the real logo artwork (/brand/logo-gold.png,
  1240 × 339 px), so the finished frame is the logo itself, pixel for pixel.
  Regions below are measured from that file.
*/
const LOGO_W = 1240;
const LOGO_H = 339;

/** Pen-sketch of the three towers, in the mark's own pixel space (207 × 337). */
const STROKES: { d: string; delay: number; dur: number }[] = [
  { d: "M0 337 H207", delay: 0.15, dur: 0.45 }, // ground line
  { d: "M2 337 V155 L70 142 L120 153 V337", delay: 0.35, dur: 0.7 }, // front tower
  { d: "M70 142 V337", delay: 0.75, dur: 0.35 },
  { d: "M51 145 V19 L102 1 L155 19 V106", delay: 0.65, dur: 0.7 }, // back tower
  { d: "M102 1 V150", delay: 1.05, dur: 0.35 },
  { d: "M122 337 V113 L155 106 L205 124 V337", delay: 0.95, dur: 0.7 }, // right tower
  { d: "M155 106 V337", delay: 1.35, dur: 0.35 },
  { d: "M15 152 V294 M27 150 V294 M39 148 V294 M2 294 H70", delay: 1.4, dur: 0.5 }, // facade lines
  { d: "M64 15 V142 M76 11 V142 M89 6 V142", delay: 1.55, dur: 0.45 },
  { d: "M133 111 V337 M144 109 V337", delay: 1.7, dur: 0.45 },
];

/** Letter boxes [x0, x1] per line, and line rows [y0, y1], in logo pixels. */
const LINE_1 = { y: [135, 209], x: [[250, 330], [344, 414], [424, 506], [524, 595], [607, 688], [701, 784], [798, 822], [840, 926], [936, 1014]] }; // BLUEPRINT
const LINE_2 = { y: [238, 336], x: [[249, 314], [390, 453], [518, 596], [673, 733], [796, 874], [937, 1013]] }; // REALTY
const X_BOX = { x: [1038, 1238], y: [136, 336] };
const MARK_BOX = { x: [0, 206], y: [0, 338] };

const LETTER_START = 2.5; // s
const LETTER_STEP = 0.07; // s
const PAD = 4; // px of breathing room around each glyph

/** clip-path that shows only one rectangle of the full-size logo image. */
const clip = (x0: number, x1: number, y0: number, y1: number) => {
  const t = (Math.max(0, y0 - PAD) / LOGO_H) * 100;
  const b = ((LOGO_H - Math.min(LOGO_H, y1 + PAD + 1)) / LOGO_H) * 100;
  const l = (Math.max(0, x0 - PAD) / LOGO_W) * 100;
  const r = ((LOGO_W - Math.min(LOGO_W, x1 + PAD + 1)) / LOGO_W) * 100;
  return `inset(${t.toFixed(3)}% ${r.toFixed(3)}% ${b.toFixed(3)}% ${l.toFixed(3)}%)`;
};

/**
 * Opening sequence on plain navy: the towers are sketched in white pen, the
 * gold towers fill in, then BLUEPRINT · REALTY · X appear letter by letter,
 * each one revealed from the real logo, and the screen wipes up.
 *
 * Plays once per browser tab (sessionStorage). Add ?intro to the URL to replay.
 * An inline script in the layout hides it before paint when already seen.
 */
export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const el = ref.current;
    if (html.classList.contains("intro-seen") || !el) {
      html.classList.add("is-loaded");
      return;
    }
    html.style.overflow = "hidden";
    let cancelled = false;
    const finish = () => {
      if (cancelled) return;
      html.style.overflow = "";
      html.classList.add("is-revealing", "is-loaded");
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
      setDone(true);
    };

    // Follow the CSS timeline (it starts at first paint, before hydration),
    // so the hero rises exactly as the screen wipes away.
    const exit = el.getAnimations?.().find((a) => (a as CSSAnimation).animationName === "pl-exit");
    let t = 0;
    if (exit) {
      const elapsed = Number(exit.currentTime ?? 0);
      t = window.setTimeout(() => html.classList.add("is-revealing"), Math.max(0, EXIT_START_MS - elapsed));
      exit.finished.then(finish, finish);
    } else {
      t = window.setTimeout(finish, EXIT_START_MS + 800);
    }
    return () => {
      cancelled = true;
      window.clearTimeout(t);
      html.style.overflow = "";
    };
  }, []);

  if (done) return null;

  const letters: { clipPath: string; delay: number }[] = [];
  let n = 0;
  for (const [x0, x1] of LINE_1.x) letters.push({ clipPath: clip(x0, x1, LINE_1.y[0], LINE_1.y[1]), delay: LETTER_START + n++ * LETTER_STEP });
  for (const [x0, x1] of LINE_2.x) letters.push({ clipPath: clip(x0, x1, LINE_2.y[0], LINE_2.y[1]), delay: LETTER_START + n++ * LETTER_STEP });
  letters.push({ clipPath: clip(X_BOX.x[0], X_BOX.x[1], X_BOX.y[0], X_BOX.y[1]), delay: LETTER_START + n++ * LETTER_STEP + 0.05 });

  const markStyle: CSSProperties = {
    left: `${(MARK_BOX.x[0] / LOGO_W) * 100}%`,
    top: `${(1 / LOGO_H) * 100}%`,
    width: `${(207 / LOGO_W) * 100}%`,
    height: `${(337 / LOGO_H) * 100}%`,
  };

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div className="preloader__logo">
        {/* gold towers: the logo's own artwork, clipped to the mark */}
        {/* eslint-disable-next-line @next/next/no-img-element -- layered copies of one static logo, clipped */}
        <img className="preloader__gold" src="/brand/logo-gold.png" alt="" style={{ clipPath: clip(MARK_BOX.x[0], MARK_BOX.x[1], MARK_BOX.y[0], MARK_BOX.y[1]) }} />

        {/* white pen sketch, drawn over exactly the same place */}
        <svg className="preloader__sketch" viewBox="0 0 207 337" fill="none" style={markStyle}>
          {STROKES.map((s, i) => (
            <path key={i} d={s.d} pathLength={1} style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }} />
          ))}
        </svg>

        {/* each letter revealed from the real logo */}
        {letters.map((l, i) => (
          // eslint-disable-next-line @next/next/no-img-element -- layered copies of one static logo, clipped
          <img key={i} className="preloader__letter" src="/brand/logo-gold.png" alt="" style={{ clipPath: l.clipPath, animationDelay: `${l.delay}s` }} />
        ))}
      </div>
    </div>
  );
}
