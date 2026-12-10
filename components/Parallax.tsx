"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Moves its content slower than the page scroll (parallax).
 * `speed` 0.35 = the image travels at 35% of the scroll distance.
 */
export default function Parallax({
  children,
  className,
  speed = 0.35,
  through = false,
}: {
  children: ReactNode;
  className?: string;
  speed?: number;
  /** For mid-page sections: drift across the whole time the section is on screen, centred on the viewport middle. */
  through?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    // Off for reduced motion and on phones, where it looks jumpy and adds nothing.
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 760px)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const host = el.parentElement!;
      const rect = host.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return; // off screen, skip work
      const y = through
        ? (window.innerHeight / 2 - (rect.top + rect.height / 2)) * speed
        : Math.max(0, -rect.top) * speed;
      el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [speed, through]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
