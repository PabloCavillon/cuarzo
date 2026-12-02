"use client";

import { useT } from "@/lib/i18n/provider";

// Two identical halves, so the loop that shifts it by half has no visible seam.
const WAVE = `M0 40 Q 25 0 50 40${Array.from({ length: 79 }, (_, i) => ` T ${100 + i * 50} 40`).join("")}`;

// The manifesto: right after the hero, the name explains what the studio does.
export default function WhyCuarzo() {
  const t = useT();

  return (
    <section id="nombre" className="relative overflow-hidden border-y border-(--line)">
      <div aria-hidden className="wave loops">
        <svg viewBox="0 0 4000 80" preserveAspectRatio="none" fill="none">
          <path d={WAVE} stroke="var(--accent)" strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
        </svg>
        <svg viewBox="0 0 4000 80" preserveAspectRatio="none" fill="none" className="wave-slow">
          <path d={WAVE} stroke="var(--violet)" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <div className="section grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-16">
        <h2 className="mono accent" data-reveal>{t.whyCuarzo.heading}</h2>
        <div data-reveal>
          <p className="lead">{t.whyCuarzo.body1}</p>
          <p className="lead ink-2 mt-8">{t.whyCuarzo.body2}</p>
          <p className="title accent mt-12 max-w-[18ch]">{t.whyCuarzo.closing}</p>
        </div>
      </div>
    </section>
  );
}
