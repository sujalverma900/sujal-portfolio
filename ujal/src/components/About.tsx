"use client";

import { identity, toolkit, trustSignals, trustLine } from "@/lib/content";
import Reveal from "./Reveal";
import Halftone from "./Halftone";

export default function About() {
  return (
    <section
      id="about"
      className="relative w-full overflow-hidden px-[clamp(20px,5vw,64px)] pb-32"
      style={{ paddingTop: "clamp(120px, 16vh, 180px)", background: "#000" }}
    >
      <Halftone opacity={0.08} />

      <div className="relative mx-auto max-w-6xl">
        <span
          className="outline-num pointer-events-none absolute right-0 top-0 hidden select-none lg:block"
          style={{ fontSize: "clamp(80px,10vw,160px)", opacity: 0.5 }}
        >
          03
        </span>

        <Reveal>
          <span data-reveal className="eyebrow block">
            03 — About
          </span>
        </Reveal>

        <Reveal delay={0.05} stagger={0.05}>
          <h2
            className="font-gothic mt-8 max-w-[18ch] leading-[1.02]"
            style={{ fontSize: "clamp(30px, 4.6vw, 76px)" }}
          >
            <span data-reveal className="block">Loud where it counts,</span>
            <span data-reveal className="block text-text-dim">quiet where it doesn&apos;t,</span>
            <span data-reveal className="block">organized when I hand it off.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Reveal>
            <div data-reveal className="space-y-5 text-lg text-text/80">
              {identity.bio.map((b) => (
                <p key={b}>{b}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div data-reveal>
              <span className="eyebrow mb-6 block">How I work</span>
              <ol
                className="space-y-px overflow-hidden"
                style={{ border: "2px solid var(--bone)", boxShadow: "6px 6px 0 rgba(236,230,214,0.15)" }}
              >
                {identity.process.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-center gap-4 bg-[var(--ink-2)] px-5 py-4 transition-colors hover:bg-[var(--panel)]"
                  >
                    <span className="font-mono text-[11px] text-text-dim">0{i + 1}</span>
                    <span className="text-text/85">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <span data-reveal className="eyebrow mb-8 block">Toolkit</span>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {toolkit.map((t, i) => (
              <Reveal key={t.title} delay={i * 0.08}>
                <article
                  data-reveal
                  className={`brut group relative h-full bg-[var(--ink-2)] p-7 ${
                    i % 2 === 0 ? "tilt-l" : "tilt-r"
                  }`}
                >
                  <span className="font-display block text-3xl uppercase italic">{t.title}</span>
                  <p className="mt-4 text-sm text-text/70">{t.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.05}>
          <div data-reveal className="mt-20">
            <div className="flex flex-wrap gap-3">
              {trustSignals.map((t) => (
                <span
                  key={t}
                  className="sticker px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em]"
                >
                  {t}
                </span>
              ))}
            </div>
            <p className="mt-6 max-w-lg text-text/60">{trustLine}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
