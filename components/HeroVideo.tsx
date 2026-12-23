"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Plays the hero films one after another, crossfading between them, then starts over.
 * Two <video> elements take turns: one is on screen, the other quietly loads the next film,
 * so only the current and next files are ever downloaded. With Data Saver on, only the first
 * film plays (looping). Hidden for reduced motion by CSS; the still photo shows instead.
 */
export default function HeroVideo({ srcs }: { srcs: string[] }) {
  const aRef = useRef<HTMLVideoElement>(null);
  const bRef = useRef<HTMLVideoElement>(null);
  const [front, setFront] = useState(0);

  useEffect(() => {
    const vids = [aRef.current!, bRef.current!];
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const list = conn?.saveData ? srcs.slice(0, 1) : srcs;
    if (list.length < 2) {
      vids[0].loop = true;
      return;
    }

    let cur = 0; // which element is on screen
    let played = 0; // index of the film on screen
    const load = (v: HTMLVideoElement, i: number) => {
      v.autoplay = false; // only the first film autoplays; later ones wait for their turn
      v.src = list[i % list.length];
      v.load();
    };

    // start fetching the second film once the first is under way
    const warm = window.setTimeout(() => load(vids[1], 1), 2500);
    let swap = 0;

    const onEnded = (e: Event) => {
      if (e.currentTarget !== vids[cur]) return;
      const next = 1 - cur;
      vids[next].currentTime = 0;
      vids[next].play().catch(() => {});
      setFront(next);
      const finished = cur;
      cur = next;
      played += 1;
      // after the crossfade, line up the film after this one in the hidden element
      swap = window.setTimeout(() => load(vids[finished], played + 1), 1400);
    };

    vids.forEach((v) => v.addEventListener("ended", onEnded));
    return () => {
      window.clearTimeout(warm);
      window.clearTimeout(swap);
      vids.forEach((v) => v.removeEventListener("ended", onEnded));
    };
  }, [srcs]);

  if (!srcs.length) return null;
  const type = (s: string) => (s.endsWith(".webm") ? "video/webm" : "video/mp4");
  return (
    <>
      <video
        ref={aRef}
        className={`hero__video${front === 0 ? " is-front" : ""}`}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      >
        <source src={srcs[0]} type={type(srcs[0])} />
      </video>
      <video
        ref={bRef}
        className={`hero__video${front === 1 ? " is-front" : ""}`}
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
      />
    </>
  );
}
