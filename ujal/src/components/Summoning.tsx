"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { workFolders } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";
import Reveal from "./Reveal";

const PENTAGRAM = "M100,18 L147,166 L22,74 L178,74 L53,166 Z";

export default function Summoning() {
  const reduced = useReducedMotion();

  return (
    <section
      id="ritual"
      aria-label="The Summoning"
      className="relative w-full overflow-hidden px-[clamp(16px,4vw,56px)] pb-32"
      style={{ paddingTop: "clamp(120px, 16vh, 180px)", background: "#000" }}
    >
      <div className="relative z-20 mx-auto max-w-6xl text-center">
        <Reveal>
          <span data-reveal className="eyebrow block" style={{ color: "var(--blood)" }}>
            The Ritual
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            data-reveal
            className="font-gothic mt-4 leading-[0.9]"
            style={{
              fontSize: "clamp(48px, 10vw, 150px)",
              textShadow: "0 0 40px rgba(224,20,20,0.55)",
            }}
          >
            The Summoning
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            data-reveal
            className="mx-auto mt-5 max-w-md font-mono text-[11px] uppercase tracking-[0.24em] text-text-dim"
          >
            Three decks, drawn from the circle. No opening required — hover to
            raise a piece from the pile.
          </p>
        </Reveal>
      </div>

      <div className="relative mx-auto mt-14 flex min-h-[86vh] w-full max-w-[1400px] items-center justify-center">
        <Sigil reduced={reduced} />

        <div className="relative z-10 flex w-full flex-col items-center justify-center gap-28 lg:flex-row lg:items-center lg:gap-8">
          {workFolders.map((folder, i) => (
            <FloatingDeck key={folder.key} folder={folder} index={i} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FloatingDeck({
  folder,
  index,
  reduced,
}: {
  folder: (typeof workFolders)[number];
  index: number;
  reduced: boolean;
}) {
  const [paused, setPaused] = useState(false);

  const baseTilt = index === 0 ? -5 : index === 2 ? 5 : 0;
  const baseY = index === 1 ? -28 : 14;

  const floating = !reduced && !paused;

  return (
    <motion.div
      className="relative w-full max-w-[400px] shrink-0 lg:w-1/3"
      style={{ transformOrigin: "center" }}
      animate={
        floating
          ? {
              y: [baseY - 12, baseY + 12, baseY - 12],
              rotate: [baseTilt - 5, baseTilt + 5, baseTilt - 5],
            }
          : { y: baseY, rotate: baseTilt }
      }
      transition={
        floating
          ? { duration: 9 + index * 1.6, repeat: Infinity, ease: "easeInOut" }
          : { duration: 0.7, ease: "easeOut" }
      }
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <FannedDeck folder={folder} reduced={reduced} />
    </motion.div>
  );
}

function FannedDeck({
  folder,
  reduced,
}: {
  folder: (typeof workFolders)[number];
  reduced: boolean;
}) {
  const [deckHover, setDeckHover] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const photos = folder.photos.slice(0, 5);
  const n = photos.length;
  const mid = (n - 1) / 2;

  const xSpread = deckHover ? 68 : 30;
  const rotSpread = deckHover ? 3 : 7;

  return (
    <div
      className="relative mx-auto flex flex-col items-center"
      onMouseEnter={() => setDeckHover(true)}
      onMouseLeave={() => {
        setDeckHover(false);
        setActive(null);
      }}
    >
      <div
        className="relative"
        style={{ width: "clamp(200px, 24vw, 300px)", height: "clamp(270px, 31vw, 370px)" }}
      >
        {photos.map((p, i) => {
          const offset = i - mid;
          const isActive = active === i;
          const x = offset * xSpread;
          const y = -Math.abs(offset) * (deckHover ? 4 : 8) + (deckHover ? -18 : 0);
          const rot = offset * rotSpread;

          return (
            <motion.div
              key={p.id}
              onMouseEnter={() => setActive(i)}
              className="absolute inset-0 m-auto overflow-hidden"
              style={{
                width: "clamp(110px, 12.5vw, 148px)",
                height: "clamp(147px, 16.6vw, 197px)",
                transformOrigin: "50% 128%",
                border: "3px solid var(--bone)",
                background: "var(--ink)",
                boxShadow: isActive
                  ? "0 0 34px rgba(224,20,20,0.75), 10px 10px 0 rgba(0,0,0,0.9)"
                  : "7px 7px 0 rgba(0,0,0,0.85)",
                cursor: "pointer",
              }}
              animate={
                isActive
                  ? { x, y: y - 42, rotate: 0, scale: 1.14, zIndex: 100 }
                  : { x, y, rotate: rot, scale: 1, zIndex: i + 1 }
              }
              transition={
                reduced
                  ? { duration: 0.2 }
                  : { type: "spring", stiffness: 260, damping: 24, mass: 0.7 }
              }
            >
              <img
                src={p.image}
                alt={`${folder.label} piece ${i + 1}`}
                loading="lazy"
                className="pointer-events-none h-full w-full object-cover"
              />
              <span
                className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                style={{ boxShadow: "inset 0 0 0 2px var(--blood)", opacity: isActive ? 1 : 0 }}
              />
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-[110] mt-8 text-center">
        <span className="font-display block text-xl uppercase italic">{folder.label}</span>
        <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">
          {folder.sub}
        </span>
      </div>
    </div>
  );
}

function Sigil({ reduced }: { reduced: boolean }) {
  const spin = (duration: number, dir: 1 | -1) =>
    reduced
      ? undefined
      : {
          animate: { rotate: dir * 360 },
          transition: { repeat: Infinity, ease: "linear" as const, duration },
        };

  const outer = spin(55, 1);
  const inner = spin(40, -1);
  const outerRunes = spin(90, -1);

  const q = (v: number) => Math.round(v * 100) / 100;

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
      aria-hidden
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 46%, transparent 30%, rgba(0,0,0,0.55) 62%, #000 88%)",
        }}
      />

      <motion.div
        className="absolute"
        style={{
          width: "min(92vw, 760px)",
          height: "min(92vw, 760px)",
          background:
            "radial-gradient(circle, rgba(224,20,20,0.42), rgba(224,20,20,0.09) 45%, transparent 66%)",
          filter: "blur(24px)",
        }}
        animate={
          reduced
            ? { opacity: 0.55, scale: 1 }
            : { opacity: [0.42, 0.95, 0.42], scale: [0.95, 1.07, 0.95] }
        }
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
        }
      />

      <motion.div
        className="relative"
        style={{ width: "min(88vw, 700px)", height: "min(88vw, 700px)" }}
        animate={
          reduced
            ? { opacity: 0.9 }
            : { opacity: [0.9, 0.72, 0.97, 0.8, 0.93, 0.68, 0.9] }
        }
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 3.7, repeat: Infinity, ease: "easeInOut", times: [0, 0.18, 0.33, 0.5, 0.66, 0.82, 1] }
        }
      >
        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0"
          style={{ filter: "drop-shadow(0 0 5px rgba(224,20,20,0.6))", opacity: 0.4 }}
          {...outerRunes}
        >
          <g fill="none" stroke="var(--blood)" strokeWidth="0.35">
            <circle cx="100" cy="100" r="98" strokeDasharray="0.5 6" />
            {Array.from({ length: 48 }).map((_, i) => {
              const a = (i / 48) * Math.PI * 2;
              const x1 = q(100 + Math.cos(a) * 94);
              const y1 = q(100 + Math.sin(a) * 94);
              const x2 = q(100 + Math.cos(a) * 99);
              const y2 = q(100 + Math.sin(a) * 99);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.5" />;
            })}
          </g>
        </motion.svg>

        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0"
          style={{ filter: "drop-shadow(0 0 9px rgba(224,20,20,0.9))", opacity: 0.9 }}
          {...outer}
        >
          <g fill="none" stroke="var(--blood)" strokeWidth="0.6">
            <circle cx="100" cy="100" r="92" strokeDasharray="1 3" opacity="0.7" />
            <circle cx="100" cy="100" r="82" strokeWidth="0.8" />
            <circle cx="100" cy="100" r="60" opacity="0.55" />
            <path d={PENTAGRAM} strokeWidth="0.9" />
            {Array.from({ length: 24 }).map((_, i) => {
              const a = (i / 24) * Math.PI * 2;
              const x1 = q(100 + Math.cos(a) * 82);
              const y1 = q(100 + Math.sin(a) * 82);
              const x2 = q(100 + Math.cos(a) * 88);
              const y2 = q(100 + Math.sin(a) * 88);
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity="0.6" />;
            })}
          </g>
        </motion.svg>

        <motion.svg
          viewBox="0 0 200 200"
          className="absolute inset-0"
          style={{ filter: "drop-shadow(0 0 7px rgba(224,20,20,0.75))", opacity: 0.7 }}
          {...inner}
        >
          <g fill="none" stroke="var(--blood)" strokeWidth="0.5">
            <path d="M100,40 L152,130 L48,130 Z" />
            <path d="M100,160 L48,70 L152,70 Z" opacity="0.6" />
          </g>
        </motion.svg>
      </motion.div>

      {!reduced && <Embers />}
    </div>
  );
}

function Embers() {
  const embers = Array.from({ length: 56 }).map((_, i) => {
    const left = ((i * 37) % 100) + (i % 3);
    const dur = 5 + ((i * 13) % 8);
    const delay = (i % 14) * 0.5;
    const size = 2 + (i % 3);
    const drift = ((i % 5) - 2) * 12;
    return { left, dur, delay, size, drift, i };
  });
  return (
    <div className="absolute inset-0 overflow-hidden">
      {embers.map((e) => (
        <motion.span
          key={e.i}
          className="absolute rounded-full"
          style={{
            left: `${e.left}%`,
            bottom: "-6%",
            width: e.size,
            height: e.size,
            background: "var(--blood)",
            boxShadow: "0 0 6px rgba(224,20,20,0.95), 0 0 12px rgba(224,20,20,0.5)",
            willChange: "transform, opacity",
          }}
          animate={{
            y: ["0vh", "-30vh", "-62vh", "-92vh"],
            x: [0, e.drift, e.drift * 0.5, e.drift * 1.6],
            opacity: [0, 1, 0.85, 0],
            scale: [1, 1.15, 0.9, 0.4],
          }}
          transition={{
            duration: e.dur,
            delay: e.delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.12, 0.8, 1],
          }}
        />
      ))}
    </div>
  );
}
