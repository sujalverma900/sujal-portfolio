"use client";

type SoundName = "hover" | "click" | "enter" | "whoosh";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;

function ensureCtx() {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.0;
    master.connect(ctx.destination);
  }
  return ctx;
}

export function unlockAudio() {
  const c = ensureCtx();
  if (c && c.state === "suspended") c.resume();
}

export function setMuted(muted: boolean) {
  ensureCtx();
  if (master && ctx) {
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(
      muted ? 0 : 0.5,
      ctx.currentTime + 0.15,
    );
  }
}

const recipes: Record<
  SoundName,
  { freq: number; to: number; dur: number; type: OscillatorType; gain: number }
> = {
  hover: { freq: 880, to: 1040, dur: 0.06, type: "sine", gain: 0.05 },
  click: { freq: 420, to: 220, dur: 0.12, type: "triangle", gain: 0.14 },
  enter: { freq: 180, to: 520, dur: 0.5, type: "sawtooth", gain: 0.12 },
  whoosh: { freq: 120, to: 60, dur: 0.4, type: "sine", gain: 0.08 },
};

export function playSound(name: SoundName) {
  const c = ensureCtx();
  if (!c || !master) return;
  if (c.state === "suspended") c.resume();
  const r = recipes[name];
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = r.type;
  osc.frequency.setValueAtTime(r.freq, c.currentTime);
  osc.frequency.exponentialRampToValueAtTime(r.to, c.currentTime + r.dur);
  g.gain.setValueAtTime(0.0001, c.currentTime);
  g.gain.exponentialRampToValueAtTime(r.gain, c.currentTime + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + r.dur);
  osc.connect(g);
  g.connect(master);
  osc.start();
  osc.stop(c.currentTime + r.dur + 0.02);
}
