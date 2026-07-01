"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { identity, heroStickers } from "@/lib/content";
import { gsap } from "@/lib/gsap";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useHoverSound } from "@/lib/site-context";
import { getLenis } from "./SmoothScroll";
import Halftone from "./Halftone";
import Magnetic from "./Magnetic";

const STICKERS = [
  { src: heroStickers[0], top: "7%", left: "2%", w: 175, rot: -9 },
  { src: heroStickers[1], bottom: "5%", left: "1%", w: 155, rot: 7 },
  { src: heroStickers[2], top: "9%", right: "4%", w: 215, rot: 8 },
  { src: heroStickers[3], bottom: "8%", right: "3%", w: 185, rot: -7 },
  { src: heroStickers[4], top: "5%", right: "27%", w: 125, rot: 5 },
] as const;

export default function Hero({ entered }: { entered: boolean }) {
  const root = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const ctaHover = useHoverSound();
  const scrollHover = useHoverSound();
  const discordHref =
    identity.socials.find((s) => s.icon === "discord")?.href ?? "#";

  useEffect(() => {
    if (!entered) return;
    const el = root.current;
    if (!el) return;
    const items = el.querySelectorAll<HTMLElement>("[data-hero]");
    if (reduced) {
      gsap.set(items, { opacity: 1, yPercent: 0 });
      gsap.set(".hero-sticker", { opacity: 1, scale: 1 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.from(".hero-sticker", {
        opacity: 0,
        scale: 0.6,
        rotate: 0,
        duration: 1.1,
        ease: "back.out(1.6)",
        stagger: 0.08,
      });
      gsap.from(items, {
        yPercent: 120,
        duration: 1.1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.15,
      });
    }, el);
    return () => ctx.revert();
  }, [entered, reduced]);

  const toWork = () => {
    const el = document.getElementById("work");
    const lenis = getLenis();
    if (el && lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={root}
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
      style={{ background: "#000" }}
    >
      <Halftone opacity={0.1} />

      <div className="pointer-events-none absolute inset-0 z-0">
        {STICKERS.map((s, i) => (
          <Sticker key={i} {...s} index={i} reduced={reduced} />
        ))}
      </div>

      <span
        aria-hidden
        className="font-gothic pointer-events-none absolute left-1/2 top-1/2 z-0 hidden -translate-x-1/2 -translate-y-1/2 select-none lg:block"
        style={{ fontSize: "40vw", color: "rgba(236,230,214,0.03)", lineHeight: 1 }}
      >
        S
      </span>

      <div
        className="relative z-10 mx-auto w-full max-w-[1500px]"
        style={{ padding: "clamp(96px,14vh,150px) clamp(20px,5vw,64px) clamp(80px,12vh,120px)" }}
      >
        <div className="overflow-hidden">
          <p data-hero className="eyebrow">
            {identity.roles.join("  /  ")}
          </p>
        </div>

        <h1 className="mt-4 -rotate-2">
          <span className="block overflow-hidden pb-[0.08em]">
            <span
              data-hero
              className="block whitespace-nowrap"
              style={{
                fontFamily: "var(--font-hero), 'Impact', 'Arial Black', sans-serif",
                fontSize: "clamp(64px, 16.5vw, 250px)",
                letterSpacing: "0.01em",
                textShadow:
                  "5px 5px 0 rgba(224,20,20,0.65), 9px 9px 0 rgba(0,0,0,0.9)",
              }}
            >
              {identity.name.toUpperCase()}
            </span>
          </span>
        </h1>

        <div className="mt-7 max-w-xl overflow-hidden">
          <p data-hero className="text-balance text-lg leading-relaxed text-text/85 sm:text-xl">
            {identity.tagline}
          </p>
        </div>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <div data-hero className="flex flex-wrap items-center gap-4">
            <Magnetic strength={0.35}>
              <a
                {...ctaHover}
                href={discordHref}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Contact me on Discord"
                className="sticker brut tilt-l flex h-[58px] min-w-[220px] items-center justify-center gap-3 px-8 font-display text-[13px] uppercase tracking-[0.1em]"
              >
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: "var(--blood)" }} />
                Contact me
              </a>
            </Magnetic>

            <button
              {...scrollHover}
              onClick={toWork}
              className="brut group flex h-[58px] items-center gap-3 px-8 font-mono text-[12px] uppercase tracking-[0.18em] text-text"
            >
              Enter the ritual
              <span className="transition-transform duration-500 group-hover:translate-x-1">↓</span>
            </button>
          </div>
        </div>
      </div>

      <button
        {...scrollHover}
        onClick={toWork}
        className="absolute bottom-[clamp(40px,7vh,64px)] left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.28em] text-text-dim sm:flex"
      >
        Scroll
        <span className="relative h-8 w-px overflow-hidden bg-[var(--hairline)]">
          <span
            className="absolute left-0 top-0 h-3 w-full animate-[drop_1.8s_ease-in-out_infinite]"
            style={{ background: "var(--blood)" }}
          />
        </span>
        <style jsx>{`
          @keyframes drop {
            0% {
              transform: translateY(-100%);
            }
            100% {
              transform: translateY(266%);
            }
          }
        `}</style>
      </button>
    </section>
  );
}

function Sticker({
  src,
  top,
  left,
  right,
  bottom,
  w,
  rot,
  index,
  reduced,
}: {
  src: string;
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  w: number;
  rot: number;
  index: number;
  reduced: boolean;
}) {
  return (
    <motion.div
      className="hero-sticker absolute hidden sm:block"
      style={{ top, left, right, bottom, width: w, rotate: `${rot}deg`, transformOrigin: "center" }}
      animate={reduced ? {} : { y: [0, index % 2 ? 10 : -10, 0] }}
      transition={{ duration: 7 + index, repeat: Infinity, ease: "easeInOut" }}
    >
      <div
        className="relative aspect-[4/5] w-full overflow-hidden"
        style={{
          border: "3px solid var(--bone)",
          boxShadow: "8px 8px 0 rgba(0,0,0,0.9)",
          background: "var(--ink)",
        }}
      >
        <div className="art-fill" style={{ backgroundImage: `url(${src})` }} />
        <div className="art-contain" style={{ backgroundImage: `url(${src})` }} />
      </div>
    </motion.div>
  );
}
