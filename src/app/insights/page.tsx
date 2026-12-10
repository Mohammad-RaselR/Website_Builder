"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { ARTICLES, EVENTS } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { NewsletterBox } from "@/components/NewsletterBox";

export default function InsightsHubPage() {
  const { t } = useLanguage();
  const featured = ARTICLES.find((a) => a.featured) || ARTICLES[0];
  const recent = ARTICLES.filter((a) => a.slug !== featured.slug);

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Insights & Events", ar: "المقالات والفعاليات" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "Field Knowledge & Engagements", ar: "المعرفة الميدانية واللقاءات" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            {t({ en: "Insights & Events", ar: "الأخبار، الدراسات والفعاليات" })}
          </h1>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/blog" className="bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark">
              {t({ en: "All Articles", ar: "تصفح المقالات" })}
            </Link>
            <Link href="/events" className="border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors">
              {t({ en: "All Events", ar: "جدول الفعاليات" })}
            </Link>
          </div>
        </div>
      </section>

      {/* Editor's Pick */}
      <section className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-6">
          <div className="font-mono text-xs uppercase tracking-widest text-steel font-bold">
            {t({ en: "Editor's Pick", ar: "التقرير المميز" })}
          </div>
          <Link
            href={`/blog/${featured.slug}`}
            className="grid lg:grid-cols-12 border border-stone-line bg-white hover:border-navy transition-colors overflow-hidden"
          >
            <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto overflow-hidden">
              <img src={featured.image} alt={t(featured.title)} className="h-full w-full object-cover" />
            </div>
            <div className="lg:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="font-mono text-xs text-steel font-bold">
                  {featured.category} · {featured.date} · {featured.readTime}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">{t(featured.title)}</h2>
                <p className="text-sm text-ink-muted leading-relaxed">{t(featured.excerpt)}</p>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-bold text-crimson">
                {t({ en: "Read full report", ar: "قراءة التقرير الكامل" })}
                <ArrowUpRight className="h-4 w-4" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Latest Articles */}
      <section id="latest" className="py-16 bg-white border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              {t({ en: "Latest Articles", ar: "أحدث المقالات والتجارب" })}
            </h2>
            <Link href="/blog" className="text-xs font-bold text-crimson hover:underline">
              {t({ en: "Filter all articles →", ar: "عرض وتصفية الكل ←" })}
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {recent.map((art) => (
              <Link
                key={art.slug}
                href={`/blog/${art.slug}`}
                className="group border border-stone-line bg-stone-warm flex flex-col hover:border-navy transition-colors"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={art.image} alt={t(art.title)} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-[11px] text-steel font-bold">
                      {art.category} · {art.date}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy group-hover:text-crimson">
                      {t(art.title)}
                    </h3>
                  </div>
                  <p className="text-xs text-ink-muted line-clamp-2 pt-2">{t(art.excerpt)}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Events Strip */}
      <section id="events" className="py-16 bg-stone border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
              {t({ en: "Where we connect next.", ar: "لقاءاتنا وورش العمل." })}
            </h2>
            <Link href="/events" className="text-xs font-bold text-crimson hover:underline">
              {t({ en: "All events →", ar: "جميع الفعاليات ←" })}
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {EVENTS.map((ev) => (
              <Link
                key={ev.slug}
                href={`/events/${ev.slug}`}
                className="border border-stone-line bg-white p-6 hover:border-navy transition-colors flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="bg-navy text-white px-2.5 py-1 font-bold">{ev.day} {ev.month}</span>
                    <span className={ev.status === "upcoming" ? "text-emerald-700 font-bold" : "text-ink-subtle"}>
                      {ev.status === "upcoming" ? t({ en: "Upcoming", ar: "قادم" }) : t({ en: "Past", ar: "سابق" })}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-navy">{t(ev.title)}</h3>
                  <p className="text-xs text-ink-muted">{t(ev.summary)}</p>
                </div>
                <div className="border-t border-stone-line pt-3 space-y-1 text-[11px] text-ink-muted">
                  <div className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5 text-steel" />{t(ev.type)}</div>
                  <div className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5 text-steel" />{t(ev.location)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBox />
    </div>
  );
}

