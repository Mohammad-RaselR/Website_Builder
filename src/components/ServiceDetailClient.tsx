"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Phone } from "lucide-react";
import { SERVICE_PILLARS, EQUIPMENT_FLEET, type ServicePillar } from "@/data/services";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export function ServiceDetailClient({ pillar }: { pillar: ServicePillar }) {
  const { t } = useLanguage();
  const [fleetCat, setFleetCat] = useState<string>("All");
  const others = SERVICE_PILLARS.filter((s) => s.slug !== pillar.slug);

  const fleetCategories = [
    "All",
    "Cranes & Lifting",
    "Earthmoving & Compaction",
    "Power & Welding",
    "Transport & Tankers",
  ];
  const filteredFleet = EQUIPMENT_FLEET.filter(
    (e) => fleetCat === "All" || e.category === fleetCat
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border overflow-hidden">
        <div className="absolute inset-0">
          <img src={pillar.image} alt={t(pillar.title)} className="h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/95 to-navy-deep/75" />
        </div>
        <div className="relative container-wide space-y-6">
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <Link href="/services" className="hover:text-white">{t({ en: "Services", ar: "الخدمات" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t(pillar.title)}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {pillar.code} · {t({ en: "Service Vertical", ar: "قطاع خدمات متخصص" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
            {t(pillar.title)}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t(pillar.heroSubtitle)}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href={`/rfq?service=${encodeURIComponent(pillar.title.en)}`}
              className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              {t({ en: "Request Quote", ar: "طلب عرض سعر" })}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={`tel:+${COMPANY.phoneRaw}`}
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
            >
              <Phone className="h-4 w-4" />
              {t({ en: "Speak to Sales", ar: "تحدث مع المبيعات" })}
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px border border-white/15 bg-white/15 pt-2 mt-6">
            {pillar.kpis.map((kpi) => (
              <div key={kpi.value + kpi.label.en} className="bg-navy-deep/90 p-5">
                <div className="font-display text-2xl font-extrabold text-white">{kpi.value}</div>
                <div className="mt-1 text-xs text-slate-300">{t(kpi.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview & Checklist */}
      <section className="py-16 lg:py-20 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
              {t({ en: "On-site Capability", ar: "القدرات الميدانية" })}
            </div>
            <h2 className="font-display text-3xl font-bold text-navy">{t(pillar.title)}</h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">{t(pillar.overview)}</p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {pillar.checklist.map((c) => (
                <div key={c.en} className="flex items-start gap-2.5 border border-stone-line bg-white p-3.5 text-xs font-semibold text-navy">
                  <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                  <span>{t(c)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-stone-line bg-white p-6 space-y-4">
              <div className="font-mono text-xs uppercase tracking-wider text-steel font-bold">
                {t(pillar.capabilitiesTitle)}
              </div>
              <div className="divide-y divide-stone-line">
                {pillar.capabilities.map((row) => (
                  <div key={row.label.en} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-xs">
                    <span className="font-semibold text-ink-muted">{t(row.label)}</span>
                    <span className="font-bold text-navy sm:text-end">{t(row.value)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scope Breakdown */}
      <section className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
              {t({ en: "What We Do", ar: "تفاصيل النطاق" })}
            </div>
            <h2 className="font-display text-3xl font-bold text-navy">
              {t({ en: "Inside our service scope.", ar: "مكونات العمل والتنفيذ." })}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {pillar.scopeItems.map((item, idx) => (
              <div key={item.title.en} className="border border-stone-line bg-stone-warm p-6 space-y-2">
                <div className="font-mono text-xs font-bold text-steel">0{idx + 1}</div>
                <h3 className="font-display text-lg font-bold text-navy">{t(item.title)}</h3>
                <p className="text-xs leading-relaxed text-ink-muted">{t(item.desc)}</p>
              </div>
            ))}
          </div>

          {/* Interactive Full Fleet Filter ONLY on Rental Page */}
          {pillar.slug === "rental" && (
            <div className="mt-12 border border-stone-line bg-stone-warm p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="font-mono text-xs uppercase tracking-wider text-crimson font-bold">
                    {t({ en: "Complete Rental Inventory (PDF Page 10)", ar: "قائمة المعدات الكاملة للتأجير" })}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-navy mt-1">
                    {t({ en: "Filter 35+ Equipment & Vehicle Units", ar: "تصفية قائمة الـ 35+ معدة ومركبة" })}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {fleetCategories.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setFleetCat(c)}
                      className={`px-3 py-1.5 text-xs font-semibold border ${
                        fleetCat === c
                          ? "border-navy bg-navy text-white"
                          : "border-stone-line bg-white text-ink-muted hover:text-navy"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {filteredFleet.map((eq) => (
                  <div key={eq.name} className="border border-stone-line bg-white p-4 flex items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-bold text-navy">{eq.name}</div>
                      <div className="text-[11px] text-ink-muted">{eq.spec}</div>
                    </div>
                    <Link
                      href={`/rfq?service=${encodeURIComponent("Heavy Equipment Rental")}&item=${encodeURIComponent(eq.name)}`}
                      className="shrink-0 bg-stone px-2.5 py-1.5 text-[10px] font-bold uppercase text-navy hover:bg-crimson hover:text-white transition-colors"
                    >
                      {t({ en: "Quote →", ar: "تسعير" })}
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Reference Projects */}
          <div className="pt-8 space-y-5">
            <h3 className="font-display text-2xl font-bold text-navy">
              {t({ en: "Representative Scopes Delivered", ar: "نماذج أعمال منجزة" })}
            </h3>
            <div className="grid gap-4 md:grid-cols-3">
              {pillar.referenceProjects.map((rp) => (
                <div key={rp.title.en} className="border border-stone-line bg-white p-5 space-y-2">
                  <div className="font-mono text-xs text-steel">{rp.year} · {t(rp.metric)}</div>
                  <div className="font-display text-base font-bold text-navy">{t(rp.title)}</div>
                  <div className="text-xs text-ink-muted">{t(rp.client)}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Divisions */}
      <section className="py-12 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-6">
          <h3 className="font-display text-xl font-bold text-navy">
            {t({ en: "Explore Other Divisions", ar: "استكشف الأقسام الأخرى" })}
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/services/${o.slug}`}
                className="border border-stone-line bg-white p-4 hover:border-navy transition-colors"
              >
                <div className="font-mono text-[10px] text-steel">{o.code}</div>
                <div className="mt-1 text-xs font-bold text-navy">{t(o.title)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {pillar.faqs.length > 0 && <FaqAccordion items={pillar.faqs} />}
      <CtaBanner />
    </div>
  );
}

