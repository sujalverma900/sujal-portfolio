"use client";

export default function Frame({ visible }: { visible: boolean }) {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[8000]"
      style={{
        opacity: visible ? 1 : 0,
        transition: "opacity 0.8s var(--ease-out)",
      }}
      aria-hidden={!visible}
    >
      <div
        className="absolute inset-x-0 top-0"
        style={{
          height: "calc(var(--frame-pad) + 80px)",
          background: "linear-gradient(180deg, var(--bg) 6%, transparent)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0"
        style={{
          height: "calc(var(--frame-pad) + 64px)",
          background: "linear-gradient(0deg, var(--bg) 6%, transparent)",
        }}
      />

      <div
        className="absolute"
        style={{ inset: "var(--frame-pad)", border: "1px solid var(--hairline)" }}
      />
    </div>
  );
}
