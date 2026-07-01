"use client";

import { experience, identity, trustSignals } from "@/lib/content";
import Reveal from "./Reveal";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative w-full px-[clamp(20px,5vw,64px)] pb-32"
      style={{ paddingTop: "clamp(120px, 16vh, 180px)", background: "#000" }}
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <span data-reveal className="eyebrow block">
            04 — Experience
          </span>
        </Reveal>
        <Reveal delay={0.05}>
          <h2
            data-reveal
            className="font-gothic mt-6 italic leading-[0.9]"
            style={{ fontSize: "clamp(44px, 8vw, 150px)" }}
          >
            History
          </h2>
        </Reveal>

        <div className="mt-14 border-t" style={{ borderColor: "var(--hairline)" }}>
          {experience.map((item, i) => (
            <Reveal key={item} delay={i * 0.04}>
              <div
                data-reveal
                className="group grid grid-cols-[auto_1fr] gap-6 border-b py-8 transition-all duration-500 hover:px-4 sm:gap-12"
                style={{ borderColor: "var(--hairline)" }}
              >
                <span
                  className="font-display text-3xl leading-none transition-colors group-hover:text-[var(--accent)] sm:text-5xl"
                  style={{ color: "var(--text-dim)" }}
                >
                  0{i + 1}
                </span>
                <p className="max-w-2xl text-lg text-text/80 sm:text-xl">{item}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <Reveal>
            <div data-reveal>
              <span className="eyebrow mb-6 block">Tools</span>
              <div className="flex flex-wrap gap-3">
                {identity.tools.map((t, i) => (
                  <span
                    key={t}
                    className={`font-display brut bg-[var(--ink-2)] px-5 py-3 text-2xl uppercase italic ${
                      i % 2 === 0 ? "tilt-l" : "tilt-r"
                    }`}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div data-reveal>
              <span className="eyebrow mb-6 block">What you get</span>
              <ul className="space-y-3">
                {trustSignals.map((s) => (
                  <li key={s} className="flex items-center gap-3 text-text/80">
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: "var(--accent)" }}
                    />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
