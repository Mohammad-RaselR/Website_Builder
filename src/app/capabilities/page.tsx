"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileText } from "lucide-react";
import { SERVICE_PILLARS, EQUIPMENT_FLEET } from "@/data/services";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { CtaBanner } from "@/components/CtaBanner";
import { openCapabilityModal } from "@/components/CapabilityModal";

export default function CapabilitiesPage() {
  const { t } = useLanguage();

  const steps = [
    {
      num: "01",
      title: { en: "RFQ & Technical Scoping", ar: "استلام الطلب ودراسة النطاق" },
      desc: { en: "BOQ, drawings, and site condition review with fast, transparent commercial quotations.", ar: "مراجعة جدول الكميات والمخططات وظروف الموقع وتقديم عرض سعر واضح وسريع." },
    },
    {
      num: "02",
      title: { en: "EHS Plans & Resource Allocation", ar: "خطط السلامة وتخصيص الموارد" },
      desc: { en: "Method statements, EHS Manual alignment, GOSI/medical clearance, and equipment inspection.", ar: "تجهيز بيانات العمل وخطط السلامة والتأكد من جاهزية التأمين الطبي والاجتماعي والمعدات." },
    },
    {
      num: "03",
      title: { en: "Mobilization & Site Setup", ar: "التعبئة وتجهيز الموقع" },
      desc: { en: "TUV/Aramco trades, heavy fleet, portacabins, fencing, and materials dispatched directly to site.", ar: "دفع الكوادر المعتمدة والمعدات والغرف الجاهزة والأسيجة والمواد مباشرة للموقع." },
    },
    {
      num: "04",
      title: { en: "Supervised Field Execution", ar: "التنفيذ الميداني تحت إشراف مباشر" },
      desc: { en: "Civil, mechanical, PEB, E&I, scaffolding, or maintenance shifts led by discipline supervisors and safety officers.", ar: "تنفيذ الأعمال المدنية والميكانيكية والكهربائية بإشراف مباشر وضوابط سلامة صارمة." },
    },
    {
      num: "05",
      title: { en: "QA/QC Testing & Handover", ar: "الاختبار وضبط الجودة والتسليم" },
      desc: { en: "Loop checking, pressure/hydro verification, snag clearance, and clean documentation handover.", ar: "معايرة واختبار الأنظمة وإنهاء الملاحظات وتسليم كافة المستندات النهائية." },
    },
  ];

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Capabilities", ar: "القدرات الهندسية" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "03 · Capabilities · Six Pillars", ar: "03 · القدرات · ستة قطاعات" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "Our Industrial Capabilities", ar: "قدراتنا الصناعية والميدانية" })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {t({
              en: "Six integrated contracting pillars uniting 17 service divisions, 35+ equipment categories, and TUV/Aramco-certified manpower under one accountable Saudi registration.",
              ar: "ستة قطاعات متكاملة تضم 17 قسماً متخصصاً وأكثر من 35 فئة معدات ثقيلة وقوى عاملة معتمدة تحت مظلة تجارية سعودية واحدة.",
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
            <button
              type="button"
              onClick={openCapabilityModal}
              className="inline-flex items-center gap-2 border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
            >
              <FileText className="h-4 w-4" />
              {t({ en: "Printable Capability Sheet", ar: "ورقة القدرات للطباعة" })}
            </button>
          </div>
        </div>
      </section>

      {/* Six Pillars */}
      <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
              {t({ en: "What We Do", ar: "القطاعات الستة" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
              {t({ en: "Six pillars. One accountable partner.", ar: "ستة أعمدة. شريك تنفيذي واحد." })}
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((svc) => (
              <Link
                key={svc.slug}
                href={`/services/${svc.slug}`}
                className="group border border-stone-line bg-white p-7 hover:border-navy transition-colors flex flex-col justify-between space-y-5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-steel">{svc.code}</span>
                    <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-crimson" />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-navy group-hover:text-crimson">
                    {t(svc.title)}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">{t(svc.shortDesc)}</p>
                </div>
                <div className="space-y-1.5 border-t border-stone-line pt-4">
                  {svc.checklist.slice(0, 2).map((chk) => (
                    <div key={chk.en} className="flex items-center gap-2 text-[11px] font-medium text-navy">
                      <CheckCircle2 className="h-3.5 w-3.5 text-steel shrink-0" />
                      <span>{t(chk)}</span>
                    </div>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="py-16 bg-white border-b border-stone-line">
        <div className="container-wide grid grid-cols-2 lg:grid-cols-4 gap-px border border-stone-line bg-stone-line">
          <div className="bg-white p-7">
            <div className="font-display text-3xl font-extrabold text-navy">
              <AnimatedCounter target={8} suffix="+" />
            </div>
            <div className="mt-1 text-sm font-bold text-navy">{t({ en: "Years Zero Fatalities", ar: "سنوات دون وفيات" })}</div>
            <div className="text-xs text-ink-muted">{t({ en: "Awarded Safety & QC record", ar: "جوائز السلامة والجودة" })}</div>
          </div>
          <div className="bg-white p-7">
            <div className="font-display text-3xl font-extrabold text-navy">
              <AnimatedCounter target={17} />
            </div>
            <div className="mt-1 text-sm font-bold text-navy">{t({ en: "Major Services", ar: "خدمات رئيسية" })}</div>
            <div className="text-xs text-ink-muted">{t({ en: "Multi-discipline execution", ar: "تنفيذ متعدد التخصصات" })}</div>
          </div>
          <div className="bg-white p-7">
            <div className="font-display text-3xl font-extrabold text-navy">
              <AnimatedCounter target={35} suffix="+" />
            </div>
            <div className="mt-1 text-sm font-bold text-navy">{t({ en: "Rental Fleet Types", ar: "فئة معدات تأجير" })}</div>
            <div className="text-xs text-ink-muted">{t({ en: "Insured cranes, earthmoving & buses", ar: "رافعات، حفارات وحافلات مؤمنة" })}</div>
          </div>
          <div className="bg-white p-7">
            <div className="font-display text-3xl font-extrabold text-navy">
              <AnimatedCounter target={4000} suffix="+ MT" />
            </div>
            <div className="mt-1 text-sm font-bold text-navy">{t({ en: "Liquid Waste Fleet", ar: "سعة النفايات السائلة" })}</div>
            <div className="text-xs text-ink-muted">{t({ en: "Vacuum tankers & sanitation", ar: "صهاريج شفط وتعقيم" })}</div>
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-16 lg:py-24 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div>
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
              {t({ en: "How We Work", ar: "منهجية التنفيذ" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
              {t({ en: "From RFQ to handover. A disciplined five-step path.", ar: "من طلب السعر حتى التسليم النهائي في 5 خطوات واضحة." })}
            </h2>
          </div>

          <div className="grid gap-px border border-stone-line bg-stone-line md:grid-cols-5">
            {steps.map((s) => (
              <div key={s.num} className="bg-white p-6 space-y-3">
                <div className="font-mono text-xs font-bold text-crimson">{s.num}</div>
                <h3 className="font-display text-base font-bold text-navy">{t(s.title)}</h3>
                <p className="text-xs leading-relaxed text-ink-muted">{t(s.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Equipment Inventory Table */}
      <section className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
                {t({ en: "Equipment Division Snapshot", ar: "لمحة عن أسطول المعدات" })}
              </div>
              <h2 className="font-display text-3xl font-bold text-navy">
                {t({ en: "Ready-to-dispatch machinery & transport fleet.", ar: "معدات وآليات جاهزة للانتشار بالمواقع." })}
              </h2>
            </div>
            <Link href="/services/rental" className="text-xs font-bold uppercase tracking-wider text-crimson hover:underline">
              {t({ en: "Filter Full Fleet List →", ar: "تصفية القائمة الكاملة ←" })}
            </Link>
          </div>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 text-xs">
            {EQUIPMENT_FLEET.slice(0, 16).map((eq) => (
              <div key={eq.name} className="border border-stone-line px-3.5 py-2.5 flex items-center justify-between">
                <span className="font-semibold text-navy">{eq.name}</span>
                <span className="font-mono text-[10px] text-steel">{eq.category.split(" ")[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-navy-deep text-white">
        <div className="container-wide grid gap-px border border-navy-border bg-navy-border sm:grid-cols-2 lg:grid-cols-3">
          {COMPANY.coreValues.map((v) => (
            <div key={v.number} className="bg-navy p-6">
              <div className="font-mono text-xs font-bold text-steel">{v.number}</div>
              <div className="mt-1.5 font-display text-lg font-bold">{t(v.title)}</div>
              <div className="mt-1.5 text-xs text-slate-300 leading-relaxed">{t(v.description)}</div>
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </div>
  );
}

