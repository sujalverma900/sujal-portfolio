"use client";

import { createContext, useContext } from "react";

export type SiteState = {
  entered: boolean;
  enter: () => void;
  soundOn: boolean;
  toggleSound: () => void;
  reducedMotion: boolean;
  play: (name: "hover" | "click" | "enter" | "whoosh") => void;
};

export const SiteContext = createContext<SiteState | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within <Site>");
  return ctx;
}

export function useHoverSound() {
  const { play } = useSite();
  return {
    onMouseEnter: () => play("hover"),
  };
}
