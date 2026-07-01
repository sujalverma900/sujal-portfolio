"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Reveal({
  children,
  className = "",
  delay = 0,
  stagger = 0.08,
  y = 110,
  blur = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  stagger?: number;
  y?: number;
  blur?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>("[data-reveal]");
    const items: Element[] = targets.length ? Array.from(targets) : [el];

    if (reduced) {
      gsap.set(items, { opacity: 1, y: 0, filter: "none", clipPath: "none" });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(items, {
        yPercent: y,
        opacity: blur ? 0 : 1,
        filter: blur ? "blur(14px)" : "none",
      });
      gsap.to(items, {
        yPercent: 0,
        opacity: 1,
        filter: "blur(0px)",
        duration: 1.1,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: {
          trigger: el,
          start: "top 82%",
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reduced, delay, stagger, y, blur]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
