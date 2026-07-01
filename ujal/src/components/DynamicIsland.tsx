"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { chapters, identity } from "@/lib/content";
import { useSite } from "@/lib/site-context";
import { getLenis } from "./SmoothScroll";

export default function DynamicIsland({ visible }: { visible: boolean }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const { soundOn, toggleSound, play } = useSite();

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter(Boolean) as HTMLElement[];
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = chapters.findIndex((c) => c.id === e.target.id);
            if (idx >= 0) setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [visible]);

  const goTo = (id: string) => {
    setOpen(false);
    const el = document.getElementById(id);
    const lenis = getLenis();
    play("click");
    if (el && lenis) lenis.scrollTo(el, { offset: -90, duration: 1.4 });
    else el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="pointer-events-none fixed left-1/2 z-[8100] -translate-x-1/2"
      style={{
        top: "calc(var(--frame-pad) + 10px)",
        width: "min(94vw, 820px)",
        opacity: visible ? 1 : 0,
        transition: "opacity 0.6s var(--ease-out)",
      }}
    >
      {open && (
        <button
          aria-hidden
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="pointer-events-auto fixed inset-0 md:hidden"
          style={{ background: "rgba(0,0,0,0.4)" }}
        />
      )}

      <nav
        className="pointer-events-auto relative mx-auto flex w-fit max-w-full items-center gap-2 border px-2.5 py-2 backdrop-blur-xl md:gap-1 md:px-3"
        style={{
          borderColor: "var(--hairline-strong)",
          background: "color-mix(in srgb, var(--ink) 78%, transparent)",
          borderRadius: 999,
          boxShadow: "0 10px 40px rgba(0,0,0,0.45)",
        }}
        aria-label="Primary"
      >
        <button
          onClick={() => goTo(chapters[0].id)}
          className="font-display px-2 text-base leading-none"
          aria-label="Back to top"
        >
          {identity.name.charAt(0)}
          <span className="text-accent">.</span>
        </button>

        <div className="hidden items-center gap-0.5 md:flex">
          <span className="mx-1.5 h-4 w-px" style={{ background: "var(--hairline-strong)" }} />
          {chapters.map((c, i) => (
            <button
              key={c.id}
              onClick={() => goTo(c.id)}
              onMouseEnter={() => play("hover")}
              aria-current={i === active ? "true" : undefined}
              className="relative rounded-full px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em]"
            >
              {i === active && (
                <motion.span
                  layoutId="nav-active-pill"
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: "var(--accent)",
                    boxShadow: "0 2px 12px rgba(236,230,214,0.25)",
                  }}
                  transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors duration-300 ${
                  i === active ? "text-ink" : "text-text-dim hover:text-text"
                }`}
              >
                {c.label}
              </span>
            </button>
          ))}
          <span className="mx-1.5 h-4 w-px" style={{ background: "var(--hairline-strong)" }} />
          <SoundToggle soundOn={soundOn} toggleSound={toggleSound} play={play} />
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <span className="mx-1 h-4 w-px" style={{ background: "var(--hairline-strong)" }} />
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
            {String(active + 1).padStart(2, "0")}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text">
            {chapters[active]?.label}
          </span>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="ml-1 flex h-11 w-11 flex-col items-center justify-center gap-[4px]"
          >
            <span
              className="h-px w-4 bg-text-dim transition-transform"
              style={{ transform: open ? "translateY(5px) rotate(45deg)" : "none" }}
            />
            <span
              className="h-px w-4 bg-text-dim transition-opacity"
              style={{ opacity: open ? 0 : 1 }}
            />
            <span
              className="h-px w-4 bg-text-dim transition-transform"
              style={{ transform: open ? "translateY(-5px) rotate(-45deg)" : "none" }}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto relative mx-auto mt-2 w-[min(88vw,340px)] overflow-hidden border p-2 backdrop-blur-xl md:hidden"
            style={{
              borderColor: "var(--hairline-strong)",
              background: "color-mix(in srgb, var(--ink) 92%, transparent)",
              borderRadius: 20,
              boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
            }}
          >
            {chapters.map((c, i) => (
              <button
                key={c.id}
                onClick={() => goTo(c.id)}
                aria-current={i === active ? "true" : undefined}
                className="relative flex min-h-[44px] w-full items-center gap-3 rounded-xl px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em]"
              >
                {i === active && (
                  <motion.span
                    layoutId="nav-active-pill-mobile"
                    className="absolute inset-0 rounded-xl"
                    style={{ background: "var(--accent)" }}
                    transition={{ type: "spring", stiffness: 420, damping: 36, mass: 0.8 }}
                  />
                )}
                <span
                  className={`relative z-10 text-[10px] opacity-70 ${i === active ? "text-ink" : ""}`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`relative z-10 transition-colors duration-300 ${
                    i === active ? "text-ink" : "text-text-dim"
                  }`}
                >
                  {c.label}
                </span>
              </button>
            ))}
            <div
              className="mt-1 flex items-center justify-between border-t px-4 pt-3"
              style={{ borderColor: "var(--hairline)" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-text-dim">
                Sound
              </span>
              <SoundToggle soundOn={soundOn} toggleSound={toggleSound} play={play} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SoundToggle({
  soundOn,
  toggleSound,
  play,
}: {
  soundOn: boolean;
  toggleSound: () => void;
  play: (name: "hover" | "click" | "enter" | "whoosh") => void;
}) {
  return (
    <button
      onClick={toggleSound}
      onMouseEnter={() => play("hover")}
      aria-pressed={soundOn}
      aria-label={soundOn ? "Mute" : "Enable sound"}
      className="flex items-center gap-2 rounded-full px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-text-dim transition-colors hover:text-text"
    >
      <span className="flex h-3 items-end gap-[2px]">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="w-[2px] bg-current"
            style={{ height: soundOn ? `${5 + i * 2}px` : "3px", opacity: soundOn ? 1 : 0.5 }}
          />
        ))}
      </span>
      {soundOn ? "On" : "Off"}
    </button>
  );
}
