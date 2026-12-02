"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Prism from "./Prism";
import { whatsappUrl } from "@/lib/contact";
import { useT } from "@/lib/i18n/provider";

export default function Hero() {
  const t = useT();

  return (
    <section id="inicio" className="hero relative overflow-hidden">
      <div className="relative max-w-360 mx-auto px-4 lg:px-8 pt-28 pb-12 lg:py-0 lg:min-h-svh grid lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)] items-center gap-8">
        <div className="relative z-10">
          <p className="mono ink-2 flex items-center gap-2.5 fade-in">
            <span className="beacon" />
            {t.hero.eyebrow}
          </p>
          <h1 className="display rise mt-6">
            <span><span>{t.hero.heading1}</span></span>
            <span><span className="ink-2" style={{ animationDelay: "120ms" }}>{t.hero.heading2} {t.hero.heading3}</span></span>
          </h1>
          <p className="ink-2 text-lg lg:text-xl mt-8 max-w-[44ch] fade-in">{t.hero.description}</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-10 fade-in">
            <a href={whatsappUrl(t.contact.whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-lg">
              <MessageCircle className="w-4 h-4" aria-hidden />
              {t.contact.whatsappCta}
            </a>
            <a href="#contacto" className="btn btn-lg btn-quiet">
              {t.hero.ctaPrimary}
              <ArrowRight className="w-4 h-4" aria-hidden />
            </a>
          </div>
        </div>
        <Prism className="h-[26rem] sm:h-[34rem] lg:h-[46rem] pointer-events-none lg:pointer-events-auto" />
      </div>
    </section>
  );
}
