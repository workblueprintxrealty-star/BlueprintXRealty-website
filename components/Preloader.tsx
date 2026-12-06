"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const SEEN_KEY = "bx-intro-seen";
const EXIT_START_MS = 4300; // when the CSS wipe (pl-exit) begins

/*
  Pen-sketch of the logo's three towers, traced from /brand/logo-mark.png
  (viewBox matches the mark's 207 × 337 px). Each stroke draws in turn.
*/
const STROKES: { d: string; delay: number; dur: number }[] = [
  // ground line
  { d: "M0 337 H207", delay: 0.15, dur: 0.45 },
  // front tower: outline, then the edge between its two faces
  { d: "M2 337 V155 L70 142 L120 153 V337", delay: 0.35, dur: 0.7 },
  { d: "M70 142 V337", delay: 0.75, dur: 0.35 },
  // back tower
  { d: "M51 145 V19 L102 1 L155 19 V106", delay: 0.65, dur: 0.7 },
  { d: "M102 1 V150", delay: 1.05, dur: 0.35 },
  // right tower
  { d: "M122 337 V113 L155 106 L205 124 V337", delay: 0.95, dur: 0.7 },
  { d: "M155 106 V337", delay: 1.35, dur: 0.35 },
  // facade lines
  { d: "M15 152 V294 M27 150 V294 M39 148 V294 M2 294 H70", delay: 1.4, dur: 0.5 },
  { d: "M64 15 V142 M76 11 V142 M89 6 V142", delay: 1.55, dur: 0.45 },
  { d: "M133 111 V337 M144 109 V337", delay: 1.7, dur: 0.45 },
];

const WORD_1 = "BLUEPRINT".split("");
const WORD_2 = "REALTY".split("");
const LETTER_START = 2.55; // s
const LETTER_STEP = 0.065; // s

/**
 * Opening sequence on plain navy: the towers are sketched in white pen, the
 * gold mark fills in, "BLUEPRINT X REALTY" writes in letter by letter, then
 * the screen wipes up to reveal the site.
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

  let n = 0;
  const letter = (ch: string, key: string) => (
    <span key={key} className="pl-letter" style={{ animationDelay: `${LETTER_START + n++ * LETTER_STEP}s` }}>
      {ch}
    </span>
  );

  return (
    <div ref={ref} className="preloader" aria-hidden="true">
      <div className="preloader__lockup">
        <div className="preloader__mark">
          <svg className="preloader__sketch" viewBox="-4 -4 215 345" fill="none">
            {STROKES.map((s, i) => (
              <path
                key={i}
                d={s.d}
                pathLength={1}
                style={{ animationDelay: `${s.delay}s`, animationDuration: `${s.dur}s` }}
              />
            ))}
          </svg>
          <Image className="preloader__gold" src="/brand/logo-mark.png" alt="" width={207} height={337} preload />
        </div>

        <div className="preloader__word">
          <span className="preloader__line1">{WORD_1.map((c, i) => letter(c, `a${i}`))}</span>
          <span className="preloader__line2">{WORD_2.map((c, i) => letter(c, `b${i}`))}</span>
          <span className="preloader__x">{letter("X", "x")}</span>
        </div>
      </div>
    </div>
  );
}
