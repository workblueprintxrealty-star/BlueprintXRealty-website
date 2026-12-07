"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Odometer-style number: every digit starts at 0 and rolls down to its value
 * when the number scrolls into view. Non-digits (₹ , .) are shown as-is.
 */
export default function RollingNumber({ value, duration = 2.4 }: { value: string; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRun(true);
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const chars = value.split("");
  const digitCount = chars.filter((c) => /\d/.test(c)).length;
  let d = 0;

  return (
    <span ref={ref} className="roll" aria-label={value} role="img">
      {chars.map((c, i) => {
        if (!/\d/.test(c)) {
          return (
            <span key={i} className={`roll__char${c === "₹" ? " rupee" : ""}`} aria-hidden="true">
              {c}
            </span>
          );
        }
        const n = Number(c);
        // leftmost digits settle last, like a real counter
        const delay = (digitCount - 1 - d++) * 0.12;
        return (
          <span key={i} className="roll__digit" aria-hidden="true">
            <span
              className="roll__strip"
              style={{
                transform: `translateY(${run ? -n * 10 : 0}%)`,
                transitionDuration: `${duration}s`,
                transitionDelay: `${delay}s`,
              }}
            >
              {"0123456789".split("").map((x) => (
                <span key={x}>{x}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
