"use client";

import { useT } from "@/lib/i18n/provider";

export default function ValueProp() {
  const t = useT();

  return (
    <section id="propuesta" className="layer scroll-mt-16">
      <div className="section">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-16">
          <h2 className="title" data-reveal>{t.values.heading}</h2>
          <p className="ink-2 text-lg max-w-[48ch] lg:pt-3" data-reveal>{t.values.description}</p>
        </div>

        <ol className="pipeline loops mt-14 lg:mt-20" data-reveal>
          {t.values.steps.map((step, i) => (
            <li key={step} className="pipeline-step">
              <span className="pipeline-node" style={{ animationDelay: `${i * 0.75}s` }} />
              <span className="mono ink-2 block">{String(i + 1).padStart(2, "0")}</span>
              <span className="subtitle-lg block mt-1">{step}</span>
            </li>
          ))}
        </ol>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 mt-16 lg:mt-24">
          {t.values.items.map((v) => (
            <div key={v.title} data-reveal className="border-t border-(--wire) pt-5">
              <h3 className="font-medium text-base mb-2">{v.title}</h3>
              <p className="ink-2">{v.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
