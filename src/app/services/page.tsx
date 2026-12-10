"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, CheckCircle2 } from "lucide-react";
import { SERVICE_PILLARS, ALL_MAJOR_SERVICES, type MajorServiceDirectoryItem } from "@/data/services";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

type CategoryFilter = "All" | MajorServiceDirectoryItem["category"];

export default function ServicesPage() {
  const { t } = useLanguage();
  const [cat, setCat] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");

  const categories: CategoryFilter[] = [
    "All",
    "Civil & Infrastructure",
    "MEP & Fabrication",
    "Equipment & Fleet",
    "Manpower & Safety",
    "Industrial & Environmental",
  ];

  const filtered = ALL_MAJOR_SERVICES.filter((item) => {
    const matchCat = cat === "All" || item.category === cat;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.en.toLowerCase().includes(q) ||
      item.title.ar.includes(q) ||
      item.summary.en.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Services", ar: "الخدمات" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "01 · Services · Complete Industrial Scope", ar: "01 · الخدمات · النطاق الصناعي الكامل" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "Our Services", ar: "خدماتنا المتكاملة" })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {t({
              en: "17 specialized divisions organized across 6 core contracting pillars—covering civil engineering, PEB fabrication, E&I, manpower supply, 35+ equipment rentals, waste management, and materials trading.",
              ar: "17 قسماً متخصصاً ضمن 6 قطاعات رئيسية — تغطي الهندسة المدنية وتصنيع PEB والكهرباء والأجهزة وتوريد القوى العاملة وتأجير أكثر من 35 معدة وإدارة النفايات وتوريد المواد.",
            })}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              {t({ en: "Request Quote", ar: "طلب عرض سعر" })}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
            >
              {t({ en: "Speak to Commercial Desk", ar: "التحدث مع الإدارة التجارية" })}
            </Link>
          </div>
        </div>
      </section>

      {/* Six Core Verticals */}
      <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
              {t({ en: "Six Verticals", ar: "ستة قطاعات رئيسية" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
              {t({ en: "One accountable Saudi contractor.", ar: "مقاول سعودي واحد يتحمل كامل المسؤولية." })}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/services/${pillar.slug}`}
                className="group border border-stone-line bg-white hover:border-navy transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={t(pillar.title)}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 space-y-3">
                    <div className="font-mono text-xs font-bold text-steel">{pillar.code} · {t({ en: "Division", ar: "قسم" })}</div>
                    <h3 className="font-display text-xl font-bold text-navy group-hover:text-crimson">
                      {t(pillar.title)}
                    </h3>
                    <p className="text-xs leading-relaxed text-ink-muted">{t(pillar.shortDesc)}</p>
                  </div>
                </div>
                <div className="border-t border-stone-line px-6 py-4 flex items-center justify-between text-xs font-bold text-navy">
                  <span>{t({ en: "Learn more & inspect specs", ar: "التفاصيل والمواصفات" })}</span>
                  <ArrowUpRight className="h-4 w-4 text-crimson" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Complete 17-Service Filterable Directory */}
      <section id="directory" className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
                {t({ en: "Official Profile Directory", ar: "دليل الخدمات المعتمد" })}
              </div>
              <h2 className="font-display text-3xl font-bold text-navy">
                {t({ en: "All 17 Major Services", ar: "جميع الـ 17 خدمة رئيسية" })}
              </h2>
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-ink-subtle absolute start-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t({ en: "Search services (e.g. scaffolding, asphalt...)", ar: "ابحث عن خدمة..." })}
                className="w-full border border-stone-line bg-stone-warm py-2.5 ps-9 pe-3 text-xs text-navy focus:border-navy focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-3.5 py-2 text-xs font-semibold border transition-colors ${
                  cat === c
                    ? "border-navy bg-navy text-white"
                    : "border-stone-line bg-white text-ink-muted hover:text-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <div key={item.id} className="border border-stone-line bg-stone-warm p-6 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-bold text-steel">{item.number}</span>
                    <span className="text-ink-subtle">{item.category}</span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy">{t(item.title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{t(item.summary)}</p>
                </div>
                <div className="space-y-3 border-t border-stone-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((h) => (
                      <span key={h.en} className="inline-flex items-center gap-1 bg-white border border-stone-line px-2 py-1 text-[10px] font-semibold text-navy">
                        <CheckCircle2 className="h-3 w-3 text-steel" />
                        {t(h)}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center justify-between text-xs font-bold">
                    <Link href={`/services/${item.pillarSlug}`} className="text-navy hover:text-crimson">
                      {t({ en: "Division Specs →", ar: "تفاصيل القسم ←" })}
                    </Link>
                    <Link href={`/rfq?service=${encodeURIComponent(item.title.en)}`} className="text-crimson hover:underline">
                      {t({ en: "Request Quote", ar: "اطلب عرض سعر" })}
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion />
      <CtaBanner />
    </div>
  );
}

