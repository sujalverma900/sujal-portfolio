"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Grain() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let i = 0;
    const steps = [
      [0, 0],
      [-3, -2],
      [2, -4],
      [-4, 2],
      [3, 3],
      [-2, 4],
      [4, -3],
      [-3, -1],
    ];
    const tick = () => {
      i = (i + 1) % steps.length;
      const [x, y] = steps[i];
      el.style.transform = `translate3d(${x}%, ${y}%, 0)`;
      raf = window.setTimeout(() => requestAnimationFrame(tick), 70) as unknown as number;
    };
    tick();
    return () => {
      clearTimeout(raf);
    };
  }, [reduced]);

  return (
    <div className="grain" ref={ref} aria-hidden>
      <svg width="100%" height="100%">
        <filter id="grain-noise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="2"
            stitchTiles="stitch"
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-noise)" />
      </svg>
    </div>
  );
}
