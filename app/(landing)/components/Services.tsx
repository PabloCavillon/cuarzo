"use client";

import { ArrowRight } from "lucide-react";
import { SERVICE_EVENT } from "@/lib/contact";
import { useT } from "@/lib/i18n/provider";
import { ApiDemo, AutomationDemo, CommerceDemo, DesignDemo, ManagementDemo } from "./ServiceDemos";

const DEMOS = [CommerceDemo, ManagementDemo, ApiDemo, AutomationDemo, DesignDemo];

// One beam per service: full-width rows instead of a grid of cards.
export default function Services() {
  const t = useT();

  return (
    <section id="servicios" className="section">
      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-16">
        <h2 className="title" data-reveal>{t.services.heading}</h2>
        <p className="ink-2 text-lg max-w-[48ch] lg:pt-3" data-reveal>{t.services.description}</p>
      </div>

      <ol className="mt-12 lg:mt-20">
        {t.services.items.map((s, i) => {
          const Demo = DEMOS[i];
          return (
            <li key={s.title} data-reveal>
              <a
                href="#contacto"
                onClick={() => window.dispatchEvent(new CustomEvent(SERVICE_EVENT, { detail: s.title }))}
                className="service loops group grid md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[4rem_minmax(0,1.2fr)_minmax(0,1fr)] gap-x-8 gap-y-4 items-center py-8 lg:py-10"
              >
                <span className="mono ink-2">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="subtitle-lg flex items-center gap-3">
                    {s.title}
                    <ArrowRight className="w-5 h-5 shrink-0 ink-2 transition-all group-hover:text-(--accent) group-hover:translate-x-1" aria-hidden />
                  </span>
                  <span className="ink-2 block mt-2 max-w-[44ch]">{s.description}</span>
                </span>
                <span aria-hidden className="block max-w-sm md:justify-self-end w-full"><Demo /></span>
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
