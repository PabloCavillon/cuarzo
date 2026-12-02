"use client";

import { ArrowUpRight } from "lucide-react";
import { PRODUCT_URL } from "@/lib/contact";
import { useT } from "@/lib/i18n/provider";

// Products have their own sites; here they only get a doorway.
export default function Products() {
  const t = useT();
  const { item } = t.products;

  const body = (
    <>
      <span className="mono accent flex items-center gap-2.5">
        {PRODUCT_URL ? <span className="beacon" /> : null}
        {PRODUCT_URL ? t.products.visit : t.products.soon}
      </span>
      <span className="subtitle-lg block mt-6">{item.name}</span>
      <span className="ink-2 block mt-2 max-w-[40ch]">{item.description}</span>
      {PRODUCT_URL ? <ArrowUpRight className="absolute top-6 right-6 w-5 h-5 ink-2 group-hover:text-(--accent) transition-colors" aria-hidden /> : null}
    </>
  );

  return (
    <section id="productos" className="section grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-16 items-start">
      <div>
        <h2 className="title" data-reveal>{t.products.heading}</h2>
        <p className="ink-2 text-lg mt-4 max-w-[40ch]" data-reveal>{t.products.description}</p>
      </div>
      {PRODUCT_URL ? (
        <a href={PRODUCT_URL} target="_blank" rel="noopener noreferrer" data-reveal className="facet group relative block p-6 lg:p-10">{body}</a>
      ) : (
        <div data-reveal className="facet relative p-6 lg:p-10">{body}</div>
      )}
    </section>
  );
}
