export const identity = {
  name: "Sujal",
  roles: ["Interface Designer", "Graphic Designer", "3D Modeler"],
  rolesFocus: "Building for Roblox",
  tagline: "I make Roblox games look like they had a budget.",
  bio: [
    "I'm Sujal. I build the UI, the graphics, and the 3D that make Roblox games feel like actual products — not weekend projects.",
    "Been taking commissions for a while: HUDs, shops, thumbnails, prop packs. If it's on screen and it has to look good, that's my lane.",
  ],
  philosophy: "Loud where it counts, quiet where it doesn't, organized when I hand it off.",
  process: ["Research", "Sketch", "Wireframe", "Prototype", "Feedback", "Handoff"],
  status: "Open for commissions",
  cta: {
    label: "Let's make something",
    blurb: "Roblox UI, graphics, and game-ready 3D. My DMs are open — grab whichever's easiest below.",
  },
  email: "hello@sujal.studio",
  tools: ["Figma", "Blender"],
  socials: [
    { label: "Twitter", icon: "x", handle: "@sujal", href: "https://twitter.com/" },
    { label: "LinkedIn", icon: "linkedin", handle: "in/sujal", href: "https://linkedin.com/" },
    { label: "GitHub", icon: "github", handle: "sujal", href: "https://github.com/" },
    {
      label: "Discord",
      icon: "discord",
      handle: "DM me",
      href: "https://discord.com/users/1127553410279940127",
    },
  ],
} as const;

export const toolkit = [
  { title: "Interface", body: "HUDs, shops, inventories — systems that don't fall apart on mobile." },
  { title: "Motion", body: "The little reveals and loops that make a menu feel alive instead of dead." },
  { title: "3D", body: "Low-poly props with clean topology that won't tank your frame rate." },
] as const;

export const trustSignals = [
  "Ships on time",
  "Runs in-engine",
  "No messy files",
  "Actually replies",
] as const;

export const trustLine =
  "Clean files, honest timelines, and assets that actually run in-engine. That's the whole pitch.";

export const experience = [
  "Built UI, thumbnails, and assets on commission for creators who needed it polished — and needed it yesterday.",
  "Sat in with teams to keep UI, branding, motion, and asset style all speaking the same language.",
  "Shipped focused packages: shops, inventories, HUDs, icons, banners, prop sets.",
  "Left every project with organized files, sane naming, and handoff notes people actually read.",
] as const;

export const preloaderCopy = {
  soundPrompt: "Sound on for the full thing",
  enterPrompt: "Click anywhere to enter",
  loadingLabel: "Loading",
} as const;

export const chapters = [
  { id: "hero", label: "Intro" },
  { id: "work", label: "Works" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const heroStickers = [
  "/work/y2k-logos-bw.jpg",
  "/work/the-son.jpg",
  "/work/game-logos-color.jpg",
  "/work/eye-hands-red.jpg",
  "/work/starhead-collage.jpg",
];

export type WorkFolder = {
  key: string;
  label: string;
  sub: string;
  photos: { id: number; image: string }[];
};

export const workFolders: WorkFolder[] = [
  {
    key: "interface",
    label: "Interface",
    sub: "Roblox UI systems",
    photos: [
      "/work/roblox-ui-system.jpg",
      "/work/teams-ui.jpg",
      "/work/clicker-ui.jpg",
      "/work/edward-stats-ui.jpg",
      "/work/options-buttons.jpg",
      "/work/equipment-sheet-ui.jpg",
      "/work/skills-ui.jpg",
      "/work/music-sound-ui.jpg",
    ].map((image, i) => ({ id: i + 1, image })),
  },
  {
    key: "graphics",
    label: "Graphics",
    sub: "Logos, key art, collage",
    photos: [
      "/work/game-logos-color.jpg",
      "/work/y2k-logos-bw.jpg",
      "/work/climb-banners.jpg",
      "/work/arcade-songwars.jpg",
      "/work/starhead-collage.jpg",
      "/work/y2k-stars-blue.jpg",
      "/work/blue-y2k-collage.jpg",
      "/work/pink-stars-y2k.jpg",
    ].map((image, i) => ({ id: i + 1, image })),
  },
  {
    key: "illustration",
    label: "Illustration",
    sub: "Posters, studies, 3D",
    photos: [
      "/work/the-son.jpg",
      "/work/eye-hands-red.jpg",
      "/work/ethereal-eyes-red.jpg",
      "/work/heavens-eyes.jpg",
      "/work/purple-eyes.jpg",
      "/work/neon-eyes.jpg",
      "/work/eyes-bw-1.jpg",
      "/work/eye-teeth-bw.jpg",
      "/work/chess-3d.jpg",
      "/work/crystal-emblem.jpg",
    ].map((image, i) => ({ id: i + 1, image })),
  },
];

export const meta = {
  title: "Sujal — Roblox UI, Graphics & 3D",
  description:
    "I design the interfaces, graphics, and 3D that make Roblox games feel like real products. Roblox visuals that look like they had a budget.",
} as const;
