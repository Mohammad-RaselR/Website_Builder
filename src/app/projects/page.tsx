"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { useLanguage } from "@/lib/i18n";
import { CtaBanner } from "@/components/CtaBanner";

export default function ProjectsPage() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "featured" | "other">("all");

  const featured = PROJECTS.filter((p) => p.featured);
  const others = PROJECTS.filter((p) => !p.featured);

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Projects", ar: "المشاريع" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "04 · Featured & Active Programs", ar: "04 · المشاريع والنطاقات التنفيذية" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "A track record built in concrete, steel & uptime.", ar: "سجل تنفيذي في الخرسانة والفولاذ واستمرارية التشغيل." })}
          </h1>
          <div className="flex flex-wrap gap-2 pt-2">
            {[
              { id: "all", label: { en: "All 12 Programs", ar: "جميع البرامج (12)" } },
              { id: "featured", label: { en: "Flagship Scopes (01–06)", ar: "البرامج الرئيسية (01–06)" } },
              { id: "other", label: { en: "Specialized Packages (07–12)", ar: "الحزم المتخصصة (07–12)" } },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as "all" | "featured" | "other")}
                className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border transition-colors ${
                  filter === tab.id
                    ? "border-crimson bg-crimson text-white"
                    : "border-white/20 text-slate-300 hover:border-white hover:text-white"
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {filter !== "other" && (
        <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
          <div className="container-wide space-y-8">
            <div className="flex items-center justify-between border-b border-stone-line pb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                {t({ en: "Flagship Execution Programs", ar: "البرامج التنفيذية الرئيسية" })}
              </h2>
              <span className="font-mono text-xs text-steel">01 — 06</span>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featured.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group border border-stone-line bg-white hover:border-navy transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      <img
                        src={proj.image}
                        alt={t(proj.title)}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="text-steel font-bold">{t(proj.sector)}</span>
                        <span className="text-ink-subtle">#{proj.number}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-navy group-hover:text-crimson">
                        {t(proj.title)}
                      </h3>
                      <p className="text-xs leading-relaxed text-ink-muted line-clamp-3">
                        {t(proj.summary)}
                      </p>
                    </div>
                  </div>
                  <div className="border-t border-stone-line px-6 py-4 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1 text-ink-muted">
                      <MapPin className="h-3.5 w-3.5 text-steel" />
                      {t(proj.location)}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-crimson shrink-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {filter !== "featured" && (
        <section className="py-16 lg:py-20 bg-white border-b border-stone-line">
          <div className="container-wide space-y-8">
            <div className="flex items-center justify-between border-b border-stone-line pb-4">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
                {t({ en: "Active Industrial & Support Packages", ar: "الحزم الصناعية واللوجستية النشطة" })}
              </h2>
              <span className="font-mono text-xs text-steel">07 — 12</span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {others.map((proj) => (
                <Link
                  key={proj.slug}
                  href={`/projects/${proj.slug}`}
                  className="group border border-stone-line bg-stone-warm p-6 hover:border-navy hover:bg-white transition-colors flex flex-col justify-between space-y-4"
                >
                  <div>
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="font-bold text-steel">{t(proj.sector)}</span>
                      <span className="text-ink-subtle">#{proj.number}</span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-crimson">
                      {t(proj.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">{t(proj.summary)}</p>
                  </div>
                  <div className="border-t border-stone-line pt-3 flex items-center justify-between text-xs font-semibold text-navy">
                    <span>{t(proj.scaleBadge)}</span>
                    <span className="text-crimson">{t({ en: "View details →", ar: "التفاصيل ←" })}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBanner />
    </div>
  );
}

