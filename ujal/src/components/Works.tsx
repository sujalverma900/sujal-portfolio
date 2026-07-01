"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { workFolders } from "@/lib/content";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useHoverSound } from "@/lib/site-context";
import Reveal from "./Reveal";
import Halftone from "./Halftone";

const ACRONYMS: Record<string, string> = {
  ui: "UI",
  ux: "UX",
  hud: "HUD",
  "3d": "3D",
  y2k: "Y2K",
  bw: "B&W",
};
function prettyTitle(path: string) {
  const base = path.split("/").pop()?.replace(/\.[^.]+$/, "") ?? "";
  return base
    .split(/[-_]/)
    .filter(Boolean)
    .map((w) => ACRONYMS[w] ?? w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export default function Works() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);

  const folder = workFolders[active];
  const pieces = useMemo(
    () => folder.photos.map((p) => ({ ...p, title: prettyTitle(p.image) })),
    [folder],
  );

  return (
    <section
      id="work"
      className="relative w-full overflow-hidden px-[clamp(20px,5vw,64px)] pb-32"
      style={{ paddingTop: "clamp(120px, 16vh, 180px)", background: "#000" }}
    >
      <Halftone opacity={0.06} />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <span data-reveal className="eyebrow block" style={{ color: "var(--blood)" }}>
            02 — Selected Works
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            data-reveal
            className="font-gothic mt-4 italic leading-[0.9]"
            style={{
              fontSize: "clamp(48px, 10vw, 150px)",
              textShadow: "0 0 40px rgba(224,20,20,0.35)",
            }}
          >
            Works
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            data-reveal
            className="mt-5 max-w-md text-lg leading-relaxed text-text/70"
          >
            Roblox interfaces, graphics, and illustration — every piece, in full.
          </p>
        </Reveal>

        <div
          className="mt-12 flex flex-wrap items-center gap-2 border-b pb-4"
          style={{ borderColor: "var(--hairline)" }}
          role="tablist"
          aria-label="Work categories"
        >
          {workFolders.map((f, i) => (
            <Tab
              key={f.key}
              label={f.label}
              count={f.photos.length}
              active={i === active}
              onSelect={() => setActive(i)}
            />
          ))}
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.24em] text-text-dim sm:block">
            {folder.sub}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={folder.key}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3"
          >
            {pieces.map((p, i) => (
              <Tile
                key={p.image}
                image={p.image}
                title={p.title}
                tag={folder.label}
                index={i}
                reduced={reduced}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

function Tab({
  label,
  count,
  active,
  onSelect,
}: {
  label: string;
  count: number;
  active: boolean;
  onSelect: () => void;
}) {
  const hover = useHoverSound();
  return (
    <button
      {...hover}
      role="tab"
      aria-selected={active}
      onClick={onSelect}
      className="flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors"
      style={{
        background: active ? "var(--accent)" : "transparent",
        color: active ? "var(--ink)" : "var(--text-dim)",
        border: "1px solid",
        borderColor: active ? "var(--accent)" : "var(--hairline-strong)",
      }}
    >
      {label}
      <span
        className="font-mono text-[10px]"
        style={{ color: active ? "var(--ink)" : "var(--text-mute)" }}
      >
        {count}
      </span>
    </button>
  );
}

function Tile({
  image,
  title,
  tag,
  index,
  reduced,
}: {
  image: string;
  title: string;
  tag: string;
  index: number;
  reduced: boolean;
}) {
  const hover = useHoverSound();
  return (
    <motion.figure
      {...hover}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        delay: reduced ? 0 : (index % 6) * 0.04,
      }}
      whileHover={reduced ? undefined : { y: -6, scale: 1.015 }}
      className="group relative mb-3 block w-full break-inside-avoid overflow-hidden sm:mb-4"
      style={{
        border: "1px solid var(--hairline)",
        background: "var(--ink)",
        transition: "box-shadow 400ms var(--ease-out)",
      }}
    >
      <img
        src={image}
        alt={title}
        className="block h-auto w-full transition-[filter,transform] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:brightness-110 group-hover:contrast-105"
      />

      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
        style={{
          background:
            "linear-gradient(0deg, rgba(0,0,0,0.85), rgba(0,0,0,0.15) 52%, rgba(0,0,0,0.35))",
        }}
      />

      <span
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100"
        style={{ boxShadow: "inset 0 0 0 1.5px var(--blood)" }}
      />

      <span className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] tracking-[0.16em] text-bone/60 transition-opacity duration-300 group-hover:opacity-0">
        {String(index + 1).padStart(2, "0")}
      </span>

      <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-2 flex-col gap-1.5 p-4 opacity-0 transition-[opacity,transform] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
        <span
          className="w-fit px-2 py-0.5 font-mono text-[8px] uppercase tracking-[0.22em]"
          style={{ background: "var(--blood)", color: "#000" }}
        >
          {tag}
        </span>
        <span className="font-ui text-sm leading-tight text-text">{title}</span>
      </figcaption>
    </motion.figure>
  );
}
