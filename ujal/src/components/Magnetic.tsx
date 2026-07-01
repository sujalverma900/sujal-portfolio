"use client";

import { useRef, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Magnetic({
  children,
  strength = 0.4,
  className = "",
}: {
  children: ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  const onMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * strength;
    const y = (e.clientY - (r.top + r.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = "translate3d(0,0,0)";
  };

  return (
    <span
      className={`inline-block ${className}`}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ willChange: "transform" }}
    >
      <span
        ref={ref}
        className="inline-block"
        style={{ transition: "transform 0.45s var(--ease-out)" }}
      >
        {children}
      </span>
    </span>
  );
}
