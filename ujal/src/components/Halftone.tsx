"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Halftone({
  className = "",
  opacity = 0.5,
}: {
  className?: string;
  opacity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let tx = 50;
    let ty = 50;
    let cx = 50;
    let cy = 50;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width) * 100;
      ty = ((e.clientY - r.top) / r.height) * 100;
    };
    const loop = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.setProperty("--mx", `${cx}%`);
      el.style.setProperty("--my", `${cy}%`);
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove);
    loop();
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={
        {
          opacity,
          "--mx": "50%",
          "--my": "50%",
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1.4px)",
          backgroundSize: "10px 10px",
          color: "var(--text)",
          WebkitMaskImage:
            "radial-gradient(circle at var(--mx) var(--my), rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.05) 60%)",
          maskImage:
            "radial-gradient(circle at var(--mx) var(--my), rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.25) 30%, rgba(0,0,0,0.05) 60%)",
        } as React.CSSProperties
      }
    />
  );
}
