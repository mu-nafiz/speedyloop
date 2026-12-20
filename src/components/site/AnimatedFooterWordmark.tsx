"use client";

import { useEffect, useState } from "react";

const WORD = "SpeedyLoop";

export function AnimatedFooterWordmark() {
  const [visibleCount, setVisibleCount] = useState(WORD.length);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setVisibleCount(WORD.length);
      return;
    }

    let count = 0;
    let phase: "typing" | "pause" | "deleting" = "typing";
    let pauseTicks = 0;

    const interval = setInterval(() => {
      if (phase === "typing") {
        count += 1;
        setVisibleCount(count);
        if (count >= WORD.length) {
          phase = "pause";
          pauseTicks = 0;
        }
      } else if (phase === "pause") {
        pauseTicks += 1;
        if (pauseTicks >= 18) {
          phase = "deleting";
        }
      } else {
        count -= 1;
        setVisibleCount(count);
        if (count <= 1) {
          phase = "typing";
        }
      }
    }, 115);

    return () => clearInterval(interval);
  }, []);

  const displayed = WORD.slice(0, visibleCount);

  return (
    <div
      className="relative mt-6 overflow-hidden pt-4 pb-2 select-none"
      aria-label="SpeedyLoop"
    >
      <div className="flex items-baseline justify-center">
        <span className="footer-wordmark-gradient text-[clamp(3.25rem,14.5vw,12.5rem)] leading-[0.9] font-extrabold tracking-[-0.045em]">
          {displayed}
        </span>
        <span
          aria-hidden="true"
          className="footer-cursor ml-1 inline-block h-[clamp(2.5rem,11vw,9.5rem)] w-[clamp(4px,0.7vw,10px)] rounded-full bg-blue shadow-[0_0_20px_rgba(23,107,255,0.85)]"
        />
      </div>
    </div>
  );
}
