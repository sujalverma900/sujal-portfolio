"use client";

import Reveal from "./Reveal";
import { RevealMarquee, type MarqueeItem } from "./ui/reveal-marquee";

const DISCIPLINES: MarqueeItem[] = [
  {
    id: "interface",
    label: "Interface",
    images: [
      "/work/roblox-ui-system.jpg",
      "/work/clicker-ui.jpg",
      "/work/teams-ui.jpg",
      "/work/skills-ui.jpg",
      "/work/edward-stats-ui.jpg",
    ],
  },
  {
    id: "thumbnails",
    label: "Thumbnails",
    images: ["/work/the-son.jpg", "/work/arcade-songwars.jpg", "/work/climb-banners.jpg"],
  },
  {
    id: "logotype",
    label: "Logotype",
    images: ["/work/game-logos-color.jpg", "/work/y2k-logos-bw.jpg", "/work/starhead-collage.jpg"],
  },
  {
    id: "key-art",
    label: "Key Art",
    images: [
      "/work/eye-hands-red.jpg",
      "/work/ethereal-eyes-red.jpg",
      "/work/heavens-eyes.jpg",
      "/work/neon-eyes.jpg",
    ],
  },
  {
    id: "branding",
    label: "Branding",
    images: [
      "/work/blue-y2k-collage.jpg",
      "/work/pink-stars-y2k.jpg",
      "/work/y2k-stars-blue.jpg",
      "/work/y2k-logos-bw.jpg",
    ],
  },
  {
    id: "3d",
    label: "3D",
    images: ["/work/chess-3d.jpg", "/work/crystal-emblem.jpg", "/work/purple-eyes.jpg"],
  },
];

export default function Disciplines() {
  return (
    <section
      aria-label="Disciplines"
      className="relative w-full overflow-x-clip py-[clamp(64px,10vh,120px)]"
      style={{ background: "#000" }}
    >
      <div className="px-[clamp(20px,5vw,64px)]">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <span data-reveal className="eyebrow block" style={{ color: "var(--blood)" }}>
              What I make
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <p
              data-reveal
              className="mt-3 max-w-md font-mono text-[11px] uppercase tracking-[0.24em] text-text-dim"
            >
              Hover a word to summon the work behind it.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-10">
        <RevealMarquee items={DISCIPLINES} />
      </div>
    </section>
  );
}
