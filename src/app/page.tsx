"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Building2,
  Factory,
  Flame,
  HardHat,
  Mail,
  MessageCircle,
  ShieldCheck,
  Truck,
  Wrench,
  Zap,
  Calendar,
  MapPin,
  ArrowDownToLine,
} from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS, ALL_MAJOR_SERVICES } from "@/data/services";
import { PROJECTS } from "@/data/projects";
import { ARTICLES, EVENTS } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";
import { openCapabilityModal } from "@/components/CapabilityModal";

export default function HomePage() {
  const { t } = useLanguage();
  const featuredProjects = PROJECTS.filter((p) => p.featured);
  const [activeProjIdx, setActiveProjIdx] = useState(0);
  const activeProject = featuredProjects[activeProjIdx] || featuredProjects[0];

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const latestArticles = ARTICLES.filter((a) => a.slug !== featuredArticle.slug).slice(0, 3);

  const sectors = [
    {
      icon: Flame,
      title: { en: "Oil & Gas", ar: "النفط والغاز" },
      desc: { en: "Pipeline welding, TUV/Aramco trades, hydro jetting, scaffolding & site support.", ar: "لحام خطوط الأنابيب، كوادر TUV وأرامكو، التنظيف بالضغط والسقالات." },
    },
    {
      icon: Factory,
      title: { en: "Petrochemicals", ar: "البتروكيماويات" },
      desc: { en: "PEB fabrication, pipe-rack frames, E&I loop checking, vessel & exchanger cleaning.", ar: "تصنيع PEB، حوامل الأنابيب، فحص الكهرباء والأجهزة وتنظيف المبادلات." },
    },
    {
      icon: Zap,
      title: { en: "Power & Substations", ar: "الطاقة والمحطات الفرعية" },
      desc: { en: "Substation buildings, cable trenches, duct-banks, DCS/PLC/SCADA & generator O&M.", ar: "مباني المحطات الفرعية، خنادق الكابلات، أنظمة التحكم وتشغيل المولدات." },
    },
    {
      icon: Building2,
      title: { en: "Civil & Infrastructure", ar: "البنية التحتية والإنشاءات" },
      desc: { en: "Heavy equipment foundations, asphalt paving, dewatering, pre-cast manholes & buildings.", ar: "أساسات المعدات، السفلتة، نزح المياه، غرف التفتيش والمباني المتكاملة." },
    },
    {
      icon: Wrench,
      title: { en: "Manufacturing & Metals", ar: "التصنيع والمعادن والأسمنت" },
      desc: { en: "Annual plant maintenance for food, steel, metals & cement facilities plus material supply.", ar: "صيانة مصانع الأغذية والحديد والأسمنت وتوريد المواد الصناعية." },
    },
    {
      icon: Truck,
      title: { en: "Municipal & Camps", ar: "البلديات والمجمعات والمخيمات" },
      desc: { en: "Solid/liquid waste (4,000+ MT), portable toilets, portacabins, fencing & road signage.", ar: "إدارة النفايات (+4000 طن)، دورات المياه المتنقلة، الغرف الجاهزة واللوحات." },
    },
  ];

  const clientHighlights = [
    {
      badge: { en: "Safety & QC Awards", ar: "جوائز السلامة والجودة" },
      quote: {
        en: "Over the past eight consecutive years, AL NASR has recorded zero fatalities and zero serious injuries — earning Safety and QC recognition awards from our industrial clients.",
        ar: "خلال أكثر من ثماني سنوات متتالية، حافظت مؤسسة النصر على صفر وفيات وصفر إصابات جسيمة، وحصلت على جوائز السلامة وضبط الجودة من عملائها.",
      },
      source: { en: "Safety & Quality Track Record", ar: "سجل السلامة وضبط الجودة" },
      meta: { en: "Verified EHS & QC Performance", ar: "أداء معتمد في السلامة والجودة" },
    },
    {
      badge: { en: "Resource Dependability", ar: "الاعتمادية في الموارد" },
      quote: {
        en: "Whether a project demands TUV & Aramco manpower, heavy cranes and generators, or civil and E&I execution, our competent crews and forecasting deliver reliable day-to-day solutions.",
        ar: "سواء احتاج المشروع إلى قوى عاملة معتمدة أو معدات ثقيلة ومولدات أو تنفيذ مدني وكهربائي، تضمن فرقنا المتخصصة حلولاً يومية موثوقة.",
      },
      source: { en: "Operational Promise", ar: "الالتزام التشغيلي" },
      meta: { en: "Al Jubail · Jazan & Kingdom-Wide", ar: "الجبيل · جازان وكافة مناطق المملكة" },
    },
    {
      badge: { en: "Zero-Waste Direction", ar: "الاستدامة وتقليل النفايات" },
      quote: {
        en: "AL NASR Industrial Corporation is established with a dual aim: execute heavy industrial contracting cleanly while reducing carbon footprint and working toward zero site waste.",
        ar: "تأسست مؤسسة النصر بهدف واضح يجمع بين كفاءة المقاولات الصناعية وتقليل البصمة الكربونية والوصول إلى صفر نفايات في مواقع العمل.",
      },
      source: { en: "Environmental Mandate", ar: "الالتزام البيئي" },
      meta: { en: "EHS & Waste Division", ar: "قسم السلامة والبيئة والنفايات" },
    },
  ];

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-navy-deep text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero-industrial.jpg"
            alt="Saudi Arabian industrial petrochemical and civil infrastructure site"
            className="h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/55" />
        </div>

        <div className="relative container-wide py-16 sm:py-24 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-6">
              <div className="inline-flex flex-wrap items-center gap-3 border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs">
                <span className="font-semibold text-sky-300" dir="rtl">
                  مؤسسة النصر الجديد للمقاولات العامة
                </span>
                <span className="text-white/30">|</span>
                <span className="font-mono uppercase tracking-wider text-slate-200">
                  Al Dana, Al Jubail 35514 · Saudi Arabia
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-extrabold tracking-tight leading-[1.06]">
                {t({
                  en: "Industrial Contracting, Manpower & Fleet Built for Saudi Arabia.",
                  ar: "مقاولات صناعية، قوى عاملة معتمدة وأسطول معدات لنهضة المملكة.",
                })}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
                {t({
                  en: "From substation civil works, PEB fabrication, and E&I commissioning to TUV/Aramco manpower, 35+ equipment rental categories, and industrial materials supply — AL NASR delivers with an 8+ year zero-fatality safety record.",
                  ar: "من مباني المحطات الفرعية والأعمال المدنية وتصنيع الهياكل الفولاذية والكهرباء والأجهزة الدقيقة إلى توريد القوى العاملة المعتمدة وتأجير المعدات والمواد الصناعية — بسجل سلامة يتجاوز 8 سنوات دون وفيات.",
                })}
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/capabilities"
                  className="inline-flex items-center gap-2 bg-crimson px-6 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
                >
                  {t({ en: "Discover Our Capabilities", ar: "استكشف قدراتنا الهندسية" })}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href="/company-profile.pdf"
                  download="AL-NASR-General-Contracting-Profile.pdf"
                  className="inline-flex items-center gap-2 border border-white/30 bg-white/10 px-6 py-4 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
                >
                  <ArrowDownToLine className="h-4 w-4" />
                  {t({ en: "Company Profile (PDF)", ar: "الملف التعريفي (PDF)" })}
                </a>
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-xs font-semibold text-sky-300 hover:text-white transition-colors"
                >
                  {t({ en: "Request RFQ", ar: "طلب عرض سعر" })}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* At a Glance Card */}
            <div className="lg:col-span-4 border border-white/15 bg-navy/90 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                  {t({ en: "At a Glance", ar: "نظرة سريعة" })}
                </span>
                <span className="font-mono text-[11px] text-emerald-400">
                  CR 5900143144
                </span>
              </div>
              <div className="grid grid-cols-2 gap-px bg-white/10 mt-4 border border-white/10">
                <div className="bg-navy-deep p-4">
                  <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                    8+ Yrs
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    {t({ en: "Zero Fatalities", ar: "صفر وفيات وإصابات" })}
                  </div>
                </div>
                <div className="bg-navy-deep p-4">
                  <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                    17
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    {t({ en: "Service Divisions", ar: "أقسام خدمات متخصصة" })}
                  </div>
                </div>
                <div className="bg-navy-deep p-4">
                  <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                    35+
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    {t({ en: "Equipment Types", ar: "فئة معدات ومركبات" })}
                  </div>
                </div>
                <div className="bg-navy-deep p-4">
                  <div className="font-display text-2xl font-extrabold text-white tabular-nums">
                    4,000+ MT
                  </div>
                  <div className="mt-1 text-[11px] text-slate-300">
                    {t({ en: "Tanker Capacity", ar: "سعة صهاريج النفايات" })}
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                <span>{t(COMPANY.shortLocation)}</span>
                <a
                  href="/company-profile.pdf"
                  download="AL-NASR-General-Contracting-Profile.pdf"
                  className="font-semibold text-sky-300 hover:text-white"
                >
                  {t({ en: "Profile PDF ↓", ar: "الملف التعريفي ↓" })}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CAPABILITIES & SERVICE DIVISIONS TICKER */}
      <section className="relative overflow-hidden bg-navy text-white border-y border-navy-border">
        <div className="flex items-center">
          <Link
            href="/services"
            className="shrink-0 z-10 flex items-center gap-2 bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
          >
            <span>
              {t({ en: "17 Core Divisions", ar: "17 قسماً متخصصاً" })}
            </span>
          </Link>
          <div className="flex-1 overflow-hidden">
            <div className="animate-marquee py-3">
              {[...ALL_MAJOR_SERVICES, ...ALL_MAJOR_SERVICES].map((svc, idx) => (
                <Link
                  key={`${svc.id}-${idx}`}
                  href={`/services/${svc.pillarSlug}`}
                  className="mx-6 inline-flex items-center gap-2.5 text-xs text-slate-200 hover:text-white transition-colors"
                >
                  <span className="font-mono text-sky-300">{svc.number}</span>
                  <span className="font-bold text-white">{t(svc.title)}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-slate-400">{svc.category}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT OVERVIEW */}
      <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel">
              <span className="h-px w-8 bg-steel" />
              {t({ en: "About AL NASR", ar: "عن مؤسسة النصر" })}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-navy leading-[1.08]">
              {t({
                en: "Built on trust. Proven on Saudi industrial sites.",
                ar: "شراكة قائمة على الثقة وأداء مثبت في المواقع الصناعية.",
              })}
            </h2>
            <p className="text-base leading-relaxed text-ink-muted">
              {t({
                en: "AL NASR Contracting Est. for General & Contracting Ltd. operates from Jeddah Street (Road 274), Al Dana District, Al Jubail 35514 alongside our registered Jazan branch in Baysh — executing demanding civil, electro-mechanical, fabrication, equipment rental, and manpower projects while targeting zero site waste.",
                ar: "تعمل مؤسسة النصر الجديد للمقاولات العامة انطلاقاً من شارع جدة (طريق 274)، حي الدانة، الجبيل 35514 إلى جانب فرعنا المسجل في بيش – جازان، لتنفيذ المشاريع المدنية والكهروميكانيكية وتوريد القوى العاملة والمعدات والمواد الصناعية مع الالتزام بخفض البصمة الكربونية وتحقيق صفر نفايات.",
              })}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                { label: { en: "Manpower Supply", ar: "القوى العاملة المعتمدة" }, sub: { en: "TUV & Aramco trades", ar: "كوادر TUV وأرامكو" } },
                { label: { en: "Equipment Supply", ar: "توريد وتأجير المعدات" }, sub: { en: "35+ insured fleet units", ar: "+35 فئة معدات مؤمنة" } },
                { label: { en: "Industrial Materials", ar: "المواد الصناعية" }, sub: { en: "Stock + special orders", ar: "مخزون + طلبات خاصة" } },
              ].map((item) => (
                <div key={item.label.en} className="border border-stone-line bg-white p-4">
                  <div className="text-xs font-bold text-navy">{t(item.label)}</div>
                  <div className="mt-1 text-[11px] text-ink-muted">{t(item.sub)}</div>
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-navy-mid transition-colors"
              >
                {t({ en: "Full Company Profile", ar: "الملف التعريفي الكامل" })}
                <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 border border-stone-line bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy hover:bg-stone transition-colors"
              >
                {t({ en: "Browse All 17 Services", ar: "استعرض جميع الـ 17 خدمة" })}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-stone-line bg-white p-3">
              <img
                src="/images/civil-construction.jpg"
                alt="AL NASR Civil Engineering and Construction Team"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-2 py-1 text-xs text-ink-muted">
                <span className="font-semibold text-navy">
                  {t({ en: "Primary Divisions · Civil, E&I, PEB, Manpower & Fleet", ar: "الأقسام الرئيسية · مدني، كهرباء، هياكل، قوى عاملة ومعدات" })}
                </span>
                <span className="font-mono text-steel">Al Jubail · Baysh · KSA</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BY THE NUMBERS */}
      <section className="py-16 lg:py-20 bg-white border-b border-stone-line">
        <div className="container-wide grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel">
              <span className="h-px w-8 bg-steel" />
              {t({ en: "By the Numbers", ar: "أرقام موثقة" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-navy leading-tight">
              {t({ en: "Operational depth measured in safety and scope.", ar: "قدرات ميدانية تقاس بالسلامة واتساع النطاق." })}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted">
              {t({
                en: "Every figure below comes directly from our operational fleet, waste capacity, service divisions, and multi-year safety track record.",
                ar: "تعكس الأرقام التالية قدراتنا الفعلية في السلامة المهنية وتعدد الأقسام وأسطول المعدات وإدارة النفايات.",
              })}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-2 gap-px border border-stone-line bg-stone-line">
            <div className="bg-white p-6 sm:p-8">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                <AnimatedCounter target={8} suffix="+" />
              </div>
              <div className="mt-2 text-sm font-bold text-navy">
                {t({ en: "Years Zero Fatalities", ar: "سنوات دون وفيات" })}
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                {t({ en: "Zero serious injuries + Safety & QC awards", ar: "صفر إصابات جسيمة وجوائز سلامة وجودة" })}
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                <AnimatedCounter target={17} />
              </div>
              <div className="mt-2 text-sm font-bold text-navy">
                {t({ en: "Major Service Divisions", ar: "أقسام خدمات كبرى" })}
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                {t({ en: "Civil, PEB, E&I, manpower, maintenance, waste", ar: "مدني، هياكل، كهرباء، كوادر، صيانة ونفايات" })}
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                <AnimatedCounter target={35} suffix="+" />
              </div>
              <div className="mt-2 text-sm font-bold text-navy">
                {t({ en: "Equipment & Fleet Categories", ar: "فئة من المعدات والمركبات" })}
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                {t({ en: "Cranes, loaders, generators, tankers & buses", ar: "رافعات، شيولات، مولدات، صهاريج وحافلات" })}
              </div>
            </div>

            <div className="bg-white p-6 sm:p-8">
              <div className="font-display text-3xl sm:text-4xl font-extrabold text-navy">
                <AnimatedCounter target={4000} suffix="+ MT" />
              </div>
              <div className="mt-2 text-sm font-bold text-navy">
                {t({ en: "Liquid Waste Tanker Capacity", ar: "طن متري سعة النفايات السائلة" })}
              </div>
              <div className="mt-1 text-xs text-ink-muted">
                {t({ en: "Solid & liquid waste + portable sanitation", ar: "نفايات صلبة وسائلة + دورات مياه متنقلة" })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE SERVICES PREVIEW (6 PILLARS) */}
      <section className="py-16 lg:py-24 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
                <span className="h-px w-8 bg-steel" />
                {t({ en: "What We Deliver", ar: "نطاق خدماتنا" })}
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-navy">
                {t({ en: "Six integrated pillars. 17 specialized divisions.", ar: "ستة قطاعات متكاملة. 17 قسماً متخصصاً." })}
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-crimson hover:underline"
            >
              {t({ en: "View All 17 Major Services", ar: "عرض دليل الـ 17 خدمة" })}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICE_PILLARS.map((pillar) => (
              <Link
                key={pillar.slug}
                href={`/services/${pillar.slug}`}
                className="group flex flex-col border border-stone-line bg-white hover:border-navy transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-stone">
                  <img
                    src={pillar.image}
                    alt={t(pillar.title)}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6 space-y-4">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-steel">{pillar.code}</span>
                      <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-crimson transition-colors" />
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-crimson transition-colors">
                      {t(pillar.title)}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                      {t(pillar.shortDesc)}
                    </p>
                  </div>
                  <div className="border-t border-stone-line pt-3 font-mono text-[11px] font-semibold text-navy">
                    {t({ en: "Explore scope & specs →", ar: "استعرض التفاصيل والمواصفات ←" })}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Quick strip showing all 17 major services from PDF */}
          <div className="border border-stone-line bg-white p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-line pb-3 mb-4">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-navy">
                {t({ en: "Complete 17-Service Index (Official Company Profile)", ar: "فهرس الـ 17 خدمة الرئيسية (الملف الرسمي)" })}
              </span>
              <Link href="/services#directory" className="text-xs font-semibold text-steel hover:underline">
                {t({ en: "Filter Directory →", ar: "تصفية الدليل ←" })}
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 text-xs">
              {ALL_MAJOR_SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={`/services/${svc.pillarSlug}`}
                  className="flex items-center gap-2 border border-stone-line/80 px-3 py-2 hover:border-navy hover:bg-stone-warm transition-colors"
                >
                  <span className="font-mono text-[10px] font-bold text-steel">{svc.number}</span>
                  <span className="font-medium text-navy truncate">{t(svc.title)}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SECTORS SERVED (DARK ARCHITECTURAL BAND) */}
      <section className="blueprint-grid py-16 lg:py-24 text-white">
        <div className="container-wide space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel">
                <span className="h-px w-8 bg-steel" />
                {t({ en: "Industries We Serve", ar: "القطاعات الصناعية" })}
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
                {t({ en: "Trusted across Saudi Arabia's heaviest sectors.", ar: "موثوقون في أهم القطاعات الصناعية والحيوية بالمملكة." })}
              </h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs font-mono">
              <span className="border border-white/15 bg-white/5 px-3 py-1.5">TUV & ARAMCO TRADES</span>
              <span className="border border-steel/40 bg-steel/10 px-3 py-1.5 text-sky-300">VISION 2030 ALIGNED</span>
            </div>
          </div>

          <div className="grid gap-px border border-navy-border bg-navy-border sm:grid-cols-2 lg:grid-cols-3">
            {sectors.map((sec) => {
              const Icon = sec.icon;
              return (
                <div key={sec.title.en} className="bg-navy-deep p-7 hover:bg-navy transition-colors">
                  <Icon className="h-6 w-6 text-steel mb-4" />
                  <h3 className="font-display text-lg font-bold text-white">{t(sec.title)}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{t(sec.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. VISION 2030 + HEALTH, SAFETY & ENVIRONMENT */}
      <section className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide grid gap-8 lg:grid-cols-2">
          {/* Vision 2030 & Zero Waste */}
          <div className="border border-stone-line bg-stone-warm p-8 sm:p-10 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-steel">
                {t({ en: "Vision 2030 & Zero Waste", ar: "رؤية 2030 وصفر نفايات" })}
              </span>
              <span className="border border-navy/20 bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-navy">
                KSA
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy leading-tight">
              {t({
                en: "Positioned to support the Kingdom's industrial growth.",
                ar: "مساهمون في التنمية الصناعية والاقتصادية للمملكة العربية السعودية.",
              })}
            </h3>
            <p className="text-sm leading-relaxed text-ink-muted">
              {t({
                en: "Our business vision is to serve as an outstanding supplier of professional contracting, manpower, and equipment services—playing a direct role in the success of industries across Saudi Arabia while honoring environmental sustainability and zero-waste engineering.",
                ar: "رؤيتنا أن نكون المورد الموثوق للخدمات الاحترافية في قطاع المقاولات والصناعة، والمساهمة الفاعلة في نجاح المشاريع الوطنية مع الحفاظ على البيئة وتقليل الانبعاثات.",
              })}
            </p>
            <ul className="space-y-2 pt-2 text-xs text-navy font-medium">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-steel shrink-0" />
                {t({ en: "Active in Al Jubail, Eastern Province, Baysh, Jazan & Kingdom-wide", ar: "حضور ميداني في الجبيل والمنطقة الشرقية وبيش وجازان وكافة المناطق" })}
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-steel shrink-0" />
                {t({ en: "Medical insurance at approved KSA hospitals + GOSI 100%", ar: "تأمين طبي بالمستشفيات المعتمدة + تغطية كاملة بالتأمينات" })}
              </li>
            </ul>
          </div>

          {/* HSE Zero Fatality */}
          <div className="border border-stone-line bg-navy-deep text-white p-8 sm:p-10 space-y-5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-sky-300">
                {t({ en: "Health, Safety & Environment", ar: "الصحة والسلامة والبيئة" })}
              </span>
              <span className="border border-crimson bg-crimson/20 px-2.5 py-1 font-mono text-[11px] font-bold text-red-200">
                8+ YRS ZERO FATALITY
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {t({
                en: "Zero fatalities. Zero serious injuries. Client Safety & QC award honoree.",
                ar: "صفر وفيات. صفر إصابات جسيمة. تكريم عملاء في السلامة وضبط الجودة.",
              })}
            </h3>
            <p className="text-sm leading-relaxed text-slate-300">
              {t({
                en: "Safety is a top everyday priority governed by AL NASR's Environment, Health & Safety Manual. All line management is directly responsible for enforcing safety rules, protecting every worker's welfare, and maintaining active GOSI and Workmen Compensation coverage.",
                ar: "تمثل السلامة أولوية يومية قصوى وفق دليل الصحة والسلامة والبيئة لمؤسسة النصر، مع تحميل الإدارة التنفيذية والمشرفين مسؤولية مباشرة عن سلامة جميع العاملين.",
              })}
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-white/10">
              <div>
                <div className="font-display text-2xl font-extrabold text-white">0</div>
                <div className="text-[11px] text-slate-300">{t({ en: "Fatalities (8+ Yrs)", ar: "حالات وفاة (+8 سنوات)" })}</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-white">0</div>
                <div className="text-[11px] text-slate-300">{t({ en: "Serious Injuries", ar: "إصابات جسيمة" })}</div>
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-white">100%</div>
                <div className="text-[11px] text-slate-300">{t({ en: "GOSI & Med Insured", ar: "تغطية طبية وتأمينية" })}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FEATURED PROJECTS INTERACTIVE STEPPER */}
      <section className="blueprint-grid py-16 lg:py-24 text-white">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
                <span className="h-px w-8 bg-steel" />
                {t({ en: "Featured Scopes & Programs", ar: "أبرز المشاريع والنطاقات" })}
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight">
                {t({ en: "A track record built in concrete, steel & uptime.", ar: "سجل تنفيذي راسخ في الخرسانة والفولاذ واستمرارية التشغيل." })}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-300">
                {String(activeProjIdx + 1).padStart(2, "0")} / {String(featuredProjects.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous project"
                onClick={() =>
                  setActiveProjIdx((prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length)
                }
                className="border border-white/20 p-2.5 hover:bg-white hover:text-navy transition-colors"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={() => setActiveProjIdx((prev) => (prev + 1) % featuredProjects.length)}
                className="border border-white/20 p-2.5 hover:bg-white hover:text-navy transition-colors"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-8 border border-navy-border bg-navy-deep lg:grid-cols-12">
            <div className="lg:col-span-6 aspect-[16/11] lg:aspect-auto overflow-hidden">
              <img
                src={activeProject.image}
                alt={t(activeProject.title)}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <span className="border border-steel/40 bg-steel/10 px-2.5 py-1 text-sky-300">
                    {t(activeProject.sector)}
                  </span>
                  <span className="border border-white/15 px-2.5 py-1 text-slate-300">
                    {t(activeProject.scaleBadge)}
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {t(activeProject.title)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {t(activeProject.summary)}
                </p>

                <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-xs">
                  <div>
                    <div className="font-mono text-[10px] uppercase text-slate-400">
                      {t({ en: "Client / Sector", ar: "العميل / القطاع" })}
                    </div>
                    <div className="mt-1 font-semibold text-white">{t(activeProject.client)}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] uppercase text-slate-400">
                      {t({ en: "Location", ar: "الموقع" })}
                    </div>
                    <div className="mt-1 font-semibold text-white">{t(activeProject.location)}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-2 bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
                >
                  {t({ en: "Inspect Scope Details", ar: "تفاصيل المشروع" })}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/projects" className="text-xs font-semibold text-sky-300 hover:text-white">
                  {t({ en: "All 12 Programs →", ar: "جميع المشاريع (12) ←" })}
                </Link>
              </div>
            </div>
          </div>

          {/* Stepper dots / thumbnails */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {featuredProjects.map((proj, idx) => (
              <button
                key={proj.slug}
                type="button"
                onClick={() => setActiveProjIdx(idx)}
                className={`border p-3 text-start transition-colors ${
                  idx === activeProjIdx
                    ? "border-crimson bg-navy text-white"
                    : "border-navy-border bg-navy-deep/70 text-slate-400 hover:text-white"
                }`}
              >
                <div className="font-mono text-[10px] text-steel">{proj.number}</div>
                <div className="mt-1 line-clamp-1 text-xs font-semibold">{t(proj.title)}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. RECOGNITION & CLIENT COMMITMENT */}
      <section className="py-16 lg:py-24 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
              <span className="h-px w-8 bg-steel" />
              {t({ en: "Client Recognition & Operating Ethos", ar: "التكريم والالتزام المؤسسي" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-navy">
              {t({ en: "Honored for Safety, Quality Control & Dependability.", ar: "مكرّمون في السلامة وضبط الجودة والالتزام الميداني." })}
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {clientHighlights.map((item) => (
              <div key={item.badge.en} className="flex flex-col justify-between border border-stone-line bg-white p-7 space-y-6">
                <div className="space-y-4">
                  <span className="inline-flex items-center gap-1.5 bg-steel-soft px-2.5 py-1 font-mono text-[11px] font-bold text-steel">
                    <Award className="h-3.5 w-3.5" />
                    {t(item.badge)}
                  </span>
                  <p className="text-sm leading-relaxed text-navy font-medium">
                    “{t(item.quote)}”
                  </p>
                </div>
                <div className="border-t border-stone-line pt-4">
                  <div className="text-xs font-bold text-navy">{t(item.source)}</div>
                  <div className="text-[11px] text-ink-muted">{t(item.meta)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. OFFICIAL REGISTRATIONS & COMPLIANCE */}
      <section className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
                <span className="h-px w-8 bg-steel" />
                {t({ en: "Verified Saudi Registrations", ar: "السجلات والاعتمادات السعودية الموثقة" })}
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-navy">
                {t({ en: "Commercial, Tax, Chamber & GOSI Compliance.", ar: "سجل تجاري، زكاة وضريبة، غرفة جازان وتأمينات موثقة." })}
              </h2>
            </div>
            <button
              type="button"
              onClick={openCapabilityModal}
              className="inline-flex items-center gap-2 border border-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-navy hover:bg-navy hover:text-white transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              {t({ en: "Inspect Full Credentials", ar: "عرض كافة السجلات" })}
            </button>
          </div>

          <div className="grid gap-px border border-stone-line bg-stone-line sm:grid-cols-2 lg:grid-cols-3">
            {COMPANY.registrations.map((reg) => (
              <div key={reg.code} className="bg-white p-6 hover:bg-stone-warm transition-colors">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-steel">{reg.code}</span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5">
                    {t(reg.status)}
                  </span>
                </div>
                <div className="mt-3 text-sm font-bold text-navy">{t(reg.title)}</div>
                <div className="mt-1 font-mono text-lg font-extrabold text-crimson" dir="ltr">
                  {reg.number}
                </div>
                <div className="mt-1 text-xs text-ink-muted">{t(reg.authority)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. LEADERSHIP MESSAGE + 12. CORE VALUES */}
      <section className="py-16 lg:py-24 bg-navy-deep text-white">
        <div className="container-wide grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
              {t({ en: "Management Objective", ar: "رسالة الإدارة والهدف المؤسسي" })}
            </div>
            <blockquote className="font-display text-2xl sm:text-3xl font-bold leading-snug">
              {t({
                en: "“Without our clients' confidence earned through proven results, we cannot achieve lasting partnership.”",
                ar: "«بلا ثقة عملائنا المكتسبة عبر النتائج المثبتة على أرض الواقع، لا يمكن بناء شراكة طويلة الأمد.»",
              })}
            </blockquote>
            <p className="text-sm leading-relaxed text-slate-300">
              {t({
                en: "We are devoted to fulfilling client requirements through swift customer service, dependability, performance, and advanced resource forecasting—treating every customer as our most valued partner.",
                ar: "نكرّس جهودنا لتلبية متطلبات العملاء عبر سرعة الاستجابة، والاعتمادية، والأداء المتميز، وإدارة الموارد بدقة تضمن نجاح كل مشروع.",
              })}
            </p>
            <div className="border-t border-white/15 pt-5">
              <div className="font-bold text-white">{t(COMPANY.directorName)}</div>
              <div className="text-xs text-sky-300">{t(COMPANY.directorTitle)} · {t(COMPANY.legalName)}</div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-4 font-mono text-xs uppercase tracking-[0.24em] text-steel">
              {t({ en: "Six Core Values Conducting Every Project", ar: "القيم الست الأساسية لعملنا" })}
            </div>
            <div className="grid gap-px border border-navy-border bg-navy-border sm:grid-cols-2">
              {COMPANY.coreValues.map((val) => (
                <div key={val.number} className="bg-navy p-5">
                  <div className="font-mono text-xs font-bold text-steel">{val.number}</div>
                  <h3 className="mt-1.5 font-display text-base font-bold text-white">{t(val.title)}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">{t(val.description)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13. OFFICIAL PROFILE BROCHURE & DIRECT COMMUNICATION */}
      <section className="py-16 lg:py-20 bg-white border-b border-stone-line">
        <div className="container-wide grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-crimson font-bold">
              <span className="h-2 w-2 rounded-full bg-crimson" />
              {t({ en: "Vendor Pre-Qualification & Direct Contact", ar: "ملف التأهيل والتواصل المباشر" })}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
              {t({ en: "Download our 31-page profile or connect directly.", ar: "حمّل الملف التعريفي الكامل أو تواصل معنا مباشرة." })}
            </h2>
            <p className="text-sm leading-relaxed text-ink-muted max-w-2xl">
              {t({
                en: "Review our full capability portfolio, ZATCA VAT certificate, Jazan Chamber membership, Saudi CR, and all 17 service divisions — then reach our team directly by WhatsApp, email, or phone.",
                ar: "استعرض ملف قدراتنا الكامل وشهادة ضريبة القيمة المضافة والغرفة التجارية والسجل التجاري وجميع الـ 17 قسماً، ثم تواصل مع فريقنا فوراً عبر واتساب أو البريد الإلكتروني أو الهاتف.",
              })}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="/company-profile.pdf"
                download="AL-NASR-General-Contracting-Profile.pdf"
                className="inline-flex items-center gap-2 bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-navy-mid transition-colors"
              >
                <ArrowDownToLine className="h-4 w-4" />
                {t({ en: "Download Company Profile (PDF)", ar: "تنزيل الملف التعريفي (PDF)" })}
              </a>
              <a
                href={COMPANY.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-emerald-700 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {t({ en: "WhatsApp Direct", ar: "واتساب مباشر" })}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="inline-flex items-center gap-2 border border-stone-line px-5 py-3 text-xs font-bold uppercase tracking-wider text-navy hover:bg-stone transition-colors"
              >
                <Mail className="h-4 w-4" />
                {t({ en: "Email Desk", ar: "البريد الإلكتروني" })}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-px border border-stone-line bg-stone-line">
            <div className="bg-stone-warm p-5 text-center">
              <HardHat className="h-5 w-5 text-steel mx-auto mb-2" />
              <div className="font-display text-xl font-extrabold text-navy">TUV</div>
              <div className="text-[11px] text-ink-muted">{t({ en: "& Aramco Trades", ar: "واعتمادات أرامكو" })}</div>
            </div>
            <div className="bg-stone-warm p-5 text-center">
              <ShieldCheck className="h-5 w-5 text-steel mx-auto mb-2" />
              <div className="font-display text-xl font-extrabold text-navy">100%</div>
              <div className="text-[11px] text-ink-muted">{t({ en: "GOSI & Medical", ar: "تأمينات وطبي" })}</div>
            </div>
            <div className="bg-stone-warm p-5 text-center">
              <MapPin className="h-5 w-5 text-steel mx-auto mb-2" />
              <div className="font-display text-xl font-extrabold text-navy">Al Jubail</div>
              <div className="text-[11px] text-ink-muted">{t({ en: "& KSA-Wide Sites", ar: "ومواقع المملكة" })}</div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. LATEST INSIGHTS & EVENTS */}
      <section className="py-16 lg:py-24 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
                <span className="h-px w-8 bg-steel" />
                {t({ en: "Field Insights & Events", ar: "مقالات ميدانية وفعاليات" })}
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-navy">
                {t({ en: "Ideas & engagements from the field.", ar: "تجارب هندسية ولقاءات من الميدان." })}
              </h2>
            </div>
            <div className="flex gap-4 text-xs font-bold uppercase tracking-wider">
              <Link href="/blog" className="text-navy hover:text-crimson">
                {t({ en: "All Articles →", ar: "كل المقالات ←" })}
              </Link>
              <Link href="/events" className="text-steel hover:text-navy">
                {t({ en: "All Events →", ar: "كل الفعاليات ←" })}
              </Link>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Featured Article */}
            <Link
              href={`/blog/${featuredArticle.slug}`}
              className="group lg:col-span-6 border border-stone-line bg-white flex flex-col overflow-hidden hover:border-navy transition-colors"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={featuredArticle.image}
                  alt={t(featuredArticle.title)}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-steel">
                    <span className="font-bold uppercase">{featuredArticle.category}</span>
                    <span>·</span>
                    <span>{featuredArticle.date}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-navy group-hover:text-crimson transition-colors">
                    {t(featuredArticle.title)}
                  </h3>
                  <p className="text-sm text-ink-muted leading-relaxed">{t(featuredArticle.excerpt)}</p>
                </div>
                <div className="pt-3 text-xs font-semibold text-navy">
                  {t({ en: "Read field report →", ar: "اقرأ التقرير ←" })}
                </div>
              </div>
            </Link>

            {/* Latest Articles + Events */}
            <div className="lg:col-span-6 space-y-6">
              <div className="divide-y divide-stone-line border border-stone-line bg-white">
                {latestArticles.map((art) => (
                  <Link
                    key={art.slug}
                    href={`/blog/${art.slug}`}
                    className="block p-5 hover:bg-stone-warm transition-colors"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-steel">
                      <span className="font-bold">{art.category}</span>
                      <span>·</span>
                      <span>{art.date}</span>
                      <span>·</span>
                      <span>{art.readTime}</span>
                    </div>
                    <h4 className="mt-1.5 font-display text-base font-bold text-navy hover:text-crimson">
                      {t(art.title)}
                    </h4>
                  </Link>
                ))}
              </div>

              <div className="border border-navy-border bg-navy-deep p-6 text-white space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-steel">
                    {t({ en: "Upcoming Briefings & Drives", ar: "الفعاليات واللقاءات القادمة" })}
                  </span>
                  <Link href="/events" className="text-xs font-semibold text-sky-300 hover:text-white">
                    {t({ en: "Schedule →", ar: "الجدول ←" })}
                  </Link>
                </div>
                <div className="space-y-3">
                  {EVENTS.slice(0, 2).map((ev) => (
                    <Link
                      key={ev.slug}
                      href={`/events/${ev.slug}`}
                      className="flex items-start gap-4 border border-white/10 bg-white/5 p-3.5 hover:border-steel transition-colors"
                    >
                      <div className="shrink-0 border border-white/15 bg-navy px-2.5 py-1.5 text-center font-mono">
                        <div className="text-sm font-bold text-white">{ev.day}</div>
                        <div className="text-[10px] text-steel">{ev.month}</div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white line-clamp-1">{t(ev.title)}</div>
                        <div className="mt-1 flex items-center gap-3 text-[11px] text-slate-300">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3 w-3 text-steel" />
                            {t(ev.type)}
                          </span>
                          <span className="inline-flex items-center gap-1 truncate">
                            <MapPin className="h-3 w-3 text-steel" />
                            {t(ev.location)}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 15. FAQ ACCORDION */}
      <FaqAccordion />

      {/* 16. FINAL CTA */}
      <CtaBanner />
    </div>
  );
}

