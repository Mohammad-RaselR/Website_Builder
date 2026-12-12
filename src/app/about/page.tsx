"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, FileDown, ShieldCheck, HeartPulse } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { openCapabilityModal } from "@/components/CapabilityModal";

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "About", ar: "عن الشركة" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "02 · About · Company Profile", ar: "02 · الملف المؤسسي" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "About AL NASR General Contracting", ar: "عن مؤسسة النصر الجديد للمقاولات العامة" })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {t({
              en: "Headquartered on Jeddah Street (Road 274), Al Dana District, Al Jubail 35514 with a registered branch in Baysh, Jizan, AL NASR delivers integrated civil, E&I, PEB fabrication, manpower, heavy equipment rental, and material supply with a zero-waste ethos across Saudi Arabia.",
              ar: "يقع مقرنا الرئيسي في شارع جدة (طريق 274)، حي الدانة، الجبيل 35514 مع فرع مسجل في بيش – جازان، ونقدم خدمات متكاملة في المقاولات المدنية والكهرباء والأجهزة وتصنيع PEB والقوى العاملة وتأجير المعدات وتوريد المواد في كافة أنحاء المملكة.",
            })}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="/company-profile.pdf"
              download="AL-NASR-General-Contracting-Profile.pdf"
              className="inline-flex items-center gap-2 bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              <FileDown className="h-4 w-4" />
              {t({ en: "Download Company Profile (PDF)", ar: "تنزيل الملف التعريفي (PDF)" })}
            </a>
            <button
              type="button"
              onClick={openCapabilityModal}
              className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
            >
              {t({ en: "View Registrations", ar: "السجلات الرسمية" })}
            </button>
          </div>
        </div>
      </section>

      {/* Company Overview & Stats */}
      <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-5">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
              {t({ en: "Introduction & Scope", ar: "مقدمة ونطاق العمل" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy leading-tight">
              {t({ en: "A Saudi contracting partner engineered for dependability.", ar: "شريك مقاولات سعودي مصمم للاعتمادية والجودة." })}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
              {t({
                en: "AL NASR Industrial Corporation for AL NASR Contracting Est. focuses on industrial sectors—delivering unique solutions across Project Support Services, Equipment & Vehicle Rentals, and Industrial Material Supply, alongside diversified PEB Structural Fabrication & Erection, civil works, E&I, and oil, gas & petrochemical plant maintenance.",
                ar: "تركز مؤسسة النصر على القطاعات الصناعية عبر خدمات دعم المشاريع وتأجير المعدات والمركبات وتوريد المواد الصناعية، إلى جانب تصنيع وتركيب هياكل PEB والأعمال المدنية والكهرباء والأجهزة وصيانة منشآت النفط والغاز والبتروكيماويات.",
              })}
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-ink-muted">
              {t({
                en: "Our civil and electro-mechanical teams regularly execute substation buildings, cable trenches, underground duct-banks, heavy concrete structures, equipment foundations, pre-cast manholes, pre-cast pipe-rack frames, concrete paving, U/V-ditches, SSD fences, excavation, backfilling, temporary facilities, and diesel generator O&M.",
                ar: "تنفذ فرقنا المدنية والكهروميكانيكية مباني المحطات الفرعية وخنادق الكابلات والقنوات الأرضية والخرسانة الثقيلة وأساسات المعدات وغرف التفتيش وحوامل الأنابيب مسبقة الصب وأعمال السفلتة ونزح المياه وتشغيل وصيانة المولدات.",
              })}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px border border-stone-line bg-stone-line pt-2">
              {[
                { n: 8, suf: "+", label: { en: "Yrs Zero Fatality", ar: "سنوات بلا وفيات" } },
                { n: 17, suf: "", label: { en: "Service Divisions", ar: "أقسام خدمات" } },
                { n: 35, suf: "+", label: { en: "Equipment Types", ar: "فئة معدات" } },
                { n: 4000, suf: "+ MT", label: { en: "Waste Fleet", ar: "سعة النفايات" } },
              ].map((s) => (
                <div key={s.label.en} className="bg-white p-4">
                  <div className="font-display text-2xl font-extrabold text-navy">
                    <AnimatedCounter target={s.n} suffix={s.suf} />
                  </div>
                  <div className="mt-1 text-[11px] text-ink-muted">{t(s.label)}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="border border-stone-line bg-white p-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-crimson font-bold">
                <ShieldCheck className="h-4 w-4" />
                {t({ en: "Safety & Environmental Policy", ar: "سياسة السلامة والبيئة" })}
              </div>
              <p className="text-sm leading-relaxed text-ink-muted">
                {t({
                  en: "For the past eight years, AL NASR has not suffered a single fatality or serious injury, earning Safety and QC awards from our clients. All line management enforces our Environment, Health & Safety Manual across every work front.",
                  ar: "على مدى ثماني سنوات متواصلة، لم تسجل مؤسسة النصر أي حالة وفاة أو إصابة جسيمة، وحصدت جوائز السلامة والجودة من عملائها عبر التزام كافة مستويات الإدارة بدليل السلامة والبيئة.",
                })}
              </p>
            </div>

            <div className="border border-stone-line bg-white p-7 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-steel font-bold">
                <HeartPulse className="h-4 w-4" />
                {t({ en: "Medical & Insurance Coverage", ar: "التأمين الطبي والاجتماعي" })}
              </div>
              <ul className="space-y-2 text-xs text-ink-muted">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-steel shrink-0" />
                  {t({ en: "All expatriate employees medically insured at approved KSA hospitals.", ar: "تأمين طبي لجميع الموظفين في المستشفيات المعتمدة بالمملكة." })}
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-steel shrink-0" />
                  {t({ en: "100% GOSI coverage (Reg. 641665282) & Workmen Compensation.", ar: "تغطية كاملة بالتأمينات الاجتماعية وتأمين إصابات العمل." })}
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 text-steel shrink-0" />
                  {t({ en: "All vehicles and equipment covered under motor & equipment policy.", ar: "تأمين شامل لكافة المركبات والمعدات الثقيلة." })}
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Objective, Vision, Goal */}
      <section className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide grid gap-6 lg:grid-cols-3">
          <div className="border border-stone-line p-7 space-y-3">
            <div className="font-mono text-xs text-steel uppercase tracking-wider">
              {t({ en: "01 · Our Objective", ar: "01 · هدفنا التشغيلي" })}
            </div>
            <h3 className="font-display text-xl font-bold text-navy">
              {t({ en: "Long-term client confidence.", ar: "ثقة طويلة الأمد عبر النتائج." })}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t({
                en: "Devoted to requirement fulfillment through swift customer service, dependability, excellence, and accurate resource forecasting for day-to-day operational needs.",
                ar: "تلبية متطلبات العملاء بسرعة الاستجابة والاعتمادية والتميز والإدارة الدقيقة للموارد لضمان استقرار العمليات.",
              })}
            </p>
          </div>
          <div className="border border-stone-line p-7 space-y-3">
            <div className="font-mono text-xs text-steel uppercase tracking-wider">
              {t({ en: "02 · Business Vision", ar: "02 · رؤيتنا التجارية" })}
            </div>
            <h3 className="font-display text-xl font-bold text-navy">
              {t({ en: "Outstanding industrial partner.", ar: "الشريك المتميز في المملكة." })}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t({
                en: "To be recognized as an outstanding supplier of professional services to the construction industry, playing a major role in industrial growth across the Kingdom of Saudi Arabia.",
                ar: "أن نكون المورد الأبرز للخدمات الاحترافية في قطاع الإنشاءات، ومساهماً رئيسياً في نجاح القطاعات الصناعية بالمملكة.",
              })}
            </p>
          </div>
          <div className="border border-stone-line p-7 space-y-3">
            <div className="font-mono text-xs text-steel uppercase tracking-wider">
              {t({ en: "03 · Business Goal", ar: "03 · غايتنا الاستراتيجية" })}
            </div>
            <h3 className="font-display text-xl font-bold text-navy">
              {t({ en: "Aligned with Kingdom growth.", ar: "مواكبة النمو الاقتصادي." })}
            </h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              {t({
                en: "Combining specialized multi-discipline services, proven experience, and disciplined delivery standards to support Saudi Arabia's industrial and economic expansion.",
                ar: "الجمع بين الخبرة الميدانية ومعايير التنفيذ العالية للمشاركة الفاعلة في النمو الصناعي والاقتصادي للمملكة.",
              })}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 lg:py-24 bg-navy-deep text-white">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
                {t({ en: "Our Core Values", ar: "قيمنا الأساسية" })}
              </div>
              <h2 className="font-display text-3xl font-bold">
                {t({ en: "Six principles guiding every shift.", ar: "ستة مبادئ تحكم أداءنا في كل موقع." })}
              </h2>
            </div>
            <Link href="/contact" className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-white">
              {t({ en: "Connect with leadership →", ar: "تواصل مع الإدارة ←" })}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="grid gap-px border border-navy-border bg-navy-border sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.coreValues.map((val) => (
              <div key={val.number} className="bg-navy p-6">
                <div className="font-mono text-xs font-bold text-steel">{val.number}</div>
                <h3 className="mt-2 font-display text-lg font-bold">{t(val.title)}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-300">{t(val.description)}</p>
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

