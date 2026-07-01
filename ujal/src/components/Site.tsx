"use client";

import { useCallback, useState } from "react";
import { SiteContext, type SiteState } from "@/lib/site-context";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { playSound, setMuted, unlockAudio } from "@/lib/sound";

import Grain from "./Grain";
import Frame from "./Frame";
import DynamicIsland from "./DynamicIsland";
import SmoothScroll from "./SmoothScroll";
import { HalftoneTrail } from "./ui/halftone-trail";

import Hero from "./Hero";
import Disciplines from "./Disciplines";
import Works from "./Works";
import Summoning from "./Summoning";
import About from "./About";
import ExperienceSection from "./Experience";
import Contact from "./Contact";

export default function Site() {
  const reducedMotion = useReducedMotion();
  const [entered, setEntered] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  const play = useCallback<SiteState["play"]>(
    (name) => {
      if (soundOn) playSound(name);
    },
    [soundOn],
  );

  const toggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      unlockAudio();
      setMuted(!next);
      if (next) playSound("click");
      return next;
    });
  }, []);

  const enter = useCallback(() => setEntered(true), []);

  const value: SiteState = {
    entered,
    enter,
    soundOn,
    toggleSound,
    reducedMotion,
    play,
  };

  return (
    <SiteContext.Provider value={value}>
      {!reducedMotion && entered && (
        <div className="pointer-events-none fixed inset-0 z-[60]" aria-hidden>
          <HalftoneTrail
            color="var(--text)"
            cellSize={9}
            decay={0.95}
            brushSize={0.04}
            hoverBrushSize={0.014}
            opacity={0.6}
            hoverOpacity={0.12}
            speedScale={38}
          />
        </div>
      )}

      <Grain />

      <Frame visible={entered} />
      <DynamicIsland visible={entered} />

      <SmoothScroll active={entered}>
        <main
          style={{
            opacity: entered ? 1 : 0,
            transition: "opacity 0.9s var(--ease-out) 0.1s",
          }}
        >
          <Hero entered={entered} />
          <Disciplines />
          <Works />
          <Summoning />
          <About />
          <ExperienceSection />
          <Contact />
        </main>
      </SmoothScroll>
    </SiteContext.Provider>
  );
}
