"use client";

import { useState } from "react";
import { identity } from "@/lib/content";
import { useHoverSound, useSite } from "@/lib/site-context";
import { socialIcons } from "./icons";
import Reveal from "./Reveal";
import Halftone from "./Halftone";
import Magnetic from "./Magnetic";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const { play } = useSite();
  const copyHover = useHoverSound();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(identity.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = identity.email;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
      } catch {
      }
      document.body.removeChild(ta);
    }
    play("click");
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden px-[clamp(20px,5vw,64px)] pb-[clamp(96px,15vh,150px)]"
      style={{ paddingTop: "clamp(120px, 18vh, 190px)", background: "#000" }}
    >
      <Halftone opacity={0.12} />

      <div className="relative mx-auto w-full max-w-6xl">
        <Reveal>
          <span data-reveal className="eyebrow block">
            05 — Contact
          </span>
        </Reveal>

        <Reveal delay={0.05} stagger={0.06}>
          <h2
            className="font-gothic mt-6 italic leading-[0.92]"
            style={{ fontSize: "clamp(46px, 10vw, 180px)", textShadow: "0 0 40px rgba(224,20,20,0.35)" }}
          >
            <span data-reveal className="block">Summon me.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p data-reveal className="mt-8 max-w-md text-lg text-text/80">
            {identity.cta.blurb}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div data-reveal className="mt-10">
            <Magnetic strength={0.3}>
              <button
                {...copyHover}
                onClick={copyEmail}
                className="group flex items-center gap-4 rounded-full border px-7 py-4 transition-colors hover:border-[var(--text)]"
                style={{ borderColor: "var(--hairline-strong)" }}
              >
                <span className="font-mono text-sm tracking-[0.04em] text-text">
                  {identity.email}
                </span>
                <span
                  className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors"
                  style={{ color: copied ? "var(--accent)" : "var(--text-dim)" }}
                >
                  {copied ? "✓ Copied" : "Copy"}
                </span>
              </button>
            </Magnetic>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <div data-reveal className="mt-14">
            <span className="eyebrow mb-5 block">Find me</span>
            <div className="flex flex-wrap gap-3">
              {identity.socials.map((s) => (
                <SocialLink key={s.label} {...s} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SocialLink({
  label,
  handle,
  href,
  icon,
}: {
  label: string;
  handle: string;
  href: string;
  icon: string;
}) {
  const hover = useHoverSound();
  const Icon = socialIcons[icon];
  return (
    <a
      {...hover}
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      aria-label={`${label} — ${handle}`}
      className="lift press group flex items-center gap-3 rounded-full border px-5 py-3 hover:border-[var(--accent)]"
      style={{ borderColor: "var(--hairline-strong)" }}
    >
      {Icon && (
        <Icon
          width={18}
          height={18}
          className="text-text-dim transition-colors group-hover:text-[var(--accent)]"
        />
      )}
      <span className="font-ui text-sm text-text">{label}</span>
      <span className="font-mono text-[10px] text-text-dim transition-transform duration-500 group-hover:translate-x-0.5">
        {handle}
      </span>
    </a>
  );
}
