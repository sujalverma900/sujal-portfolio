"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/lib/useReducedMotion";

export type MarqueeItem = {
  id: string;
  label: string;
  images: string[];
};

function SmartMarqueeItem({
  item,
  reduced,
  seed,
}: {
  item: MarqueeItem;
  reduced: boolean;
  seed: number;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [pop, setPop] = useState({ x: 0, y: 0, rotate: 0 });
  const idxRef = useRef(seed % item.images.length);
  const [img, setImg] = useState(item.images[seed % item.images.length]);

  const handleMouseEnter = (e: React.MouseEvent) => {
    idxRef.current = (idxRef.current + 1) % item.images.length;
    setImg(item.images[idxRef.current]);
    setIsHovered(true);

    const centerX = window.innerWidth / 2;
    const toRight = e.clientX < centerX;
    setPop({ x: toRight ? 172 : -172, y: -12, rotate: toRight ? 6 : -6 });
  };

  return (
    <div
      className="relative flex shrink-0 cursor-pointer items-center"
      style={{ marginRight: "clamp(48px, 6vw, 96px)" }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        className={cn("font-display italic uppercase leading-none transition-colors duration-300")}
        style={{
          fontSize: "clamp(44px, 7vw, 108px)",
          letterSpacing: "-0.02em",
          color: isHovered ? "var(--blood)" : "rgba(236,230,214,0.12)",
          textShadow: isHovered ? "0 0 45px rgba(224,20,20,0.5)" : "none",
        }}
      >
        {item.label}
      </span>

      <motion.div
        className="pointer-events-none absolute left-1/2 top-1/2 z-[100] overflow-hidden"
        style={{
          width: "clamp(128px, 12vw, 184px)",
          aspectRatio: "3 / 4",
          marginLeft: "-80px",
          marginTop: "-104px",
          border: "3px solid var(--bone)",
          boxShadow: "8px 8px 0 rgba(0,0,0,0.9)",
          background: "var(--ink)",
        }}
        initial={{ scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }}
        animate={
          isHovered
            ? { scale: 1, opacity: 1, x: pop.x, y: pop.y, rotate: pop.rotate }
            : { scale: 0, opacity: 0, x: 0, y: 0, rotate: 0 }
        }
        transition={reduced ? { duration: 0.15 } : { type: "spring", stiffness: 350, damping: 20 }}
      >
        <img src={img} alt={item.label} className="h-full w-full object-cover" loading="lazy" />
      </motion.div>
    </div>
  );
}

export function RevealMarquee({ items }: { items: MarqueeItem[] }) {
  const reduced = useReducedMotion();
  const loop = Array(4).fill(null);

  if (!items.length) return null;

  return (
    <div className="relative flex w-full select-none flex-col gap-3 overflow-x-clip py-2 sm:gap-4">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[120] w-16 sm:w-28"
        style={{ background: "linear-gradient(90deg, #000, transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-[120] w-16 sm:w-28"
        style={{ background: "linear-gradient(270deg, #000, transparent)" }}
      />

      {items.map((item, rowIndex) => {
        const even = rowIndex % 2 === 0;
        return (
          <div key={item.id} className="flex w-full items-center">
            <motion.div
              className="flex w-max items-center whitespace-nowrap"
              animate={reduced ? {} : { x: even ? ["0%", "-50%"] : ["-50%", "0%"] }}
              transition={{ repeat: Infinity, ease: "linear", duration: 38 + rowIndex * 3 }}
            >
              {[...loop, ...loop].map((_, idx) => (
                <SmartMarqueeItem key={idx} item={item} reduced={reduced} seed={idx} />
              ))}
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

export default RevealMarquee;
