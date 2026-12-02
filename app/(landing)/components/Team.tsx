"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useT } from "@/lib/i18n/provider";

export default function Team() {
  const t = useT();

  return (
    <section id="equipo" className="layer scroll-mt-16">
      <div className="section">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 lg:gap-16">
          <h2 className="title" data-reveal>{t.team.heading}</h2>
          <p className="ink-2 text-lg max-w-[48ch] lg:pt-3" data-reveal>{t.team.description}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12 mt-14 lg:mt-20">
          {t.team.items.map((p) => (
            <article key={p.name} data-reveal className="border-t border-(--wire) pt-6 flex flex-col items-start">
              <p className="mono accent">{p.role}</p>
              <h3 className="title mt-4 mb-4">{p.name}</h3>
              <p className="ink-2 max-w-[52ch] mb-8">{p.bio}</p>
              <Link href={p.href} aria-label={`${t.team.cv}: ${p.name}`} className="btn btn-quiet mt-auto">
                {t.team.cv}
                <ArrowRight className="w-4 h-4" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
