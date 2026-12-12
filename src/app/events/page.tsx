"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Calendar, MapPin } from "lucide-react";
import { EVENTS } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";
import { NewsletterBox } from "@/components/NewsletterBox";

export default function EventsPage() {
  const { t } = useLanguage();
  const [statusFilter, setStatusFilter] = useState<"all" | "upcoming" | "past">("all");
  const filtered = EVENTS.filter((e) => statusFilter === "all" || e.status === statusFilter);

  const eventFaqs = [
    {
      q: { en: "How do I request a one-on-one meeting at an upcoming briefing?", ar: "كيف أطلب اجتماعاً ثنائياً خلال فعالية قادمة؟" },
      a: { en: "Open any event page and submit the RSVP / Meeting Request form. Our Al Jubail commercial desk confirms timeslots within one business day.", ar: "افتح صفحة الفعالية وأرسل نموذج حجز الاجتماع، وسيؤكد مكتبنا الموعد خلال يوم عمل." },
    },
    {
      q: { en: "Can procurement teams schedule private capability briefings in Al Jubail or online?", ar: "هل يمكن حجز جلسة تعريفية خاصة لفرق المشتريات بالجبيل أو عن بُعد؟" },
      a: { en: "Yes, contact +966 50 299 1751 or email info.helal@alnasrcont.com to arrange an in-person yard walkthrough or virtual briefing.", ar: "نعم، يمكنكم التواصل عبر الهاتف أو البريد لترتيب زيارة ميدانية أو جلسة تعريفية عن بُعد." },
    },
  ];

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <Link href="/insights" className="hover:text-white">{t({ en: "Insights", ar: "المقالات" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Events", ar: "الفعاليات" })}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            {t({ en: "Meet AL NASR in the field.", ar: "لقاءات وورش عمل مؤسسة النصر." })}
          </h1>
          <p className="max-w-2xl text-base text-slate-300">
            {t({
              en: "Vendor briefings, HSE safety workshops, and trade qualification drives across Al Jubail, Jazan, and Saudi industrial corridors.",
              ar: "جلسات تأهيل الموردين، ورش السلامة المهنية، وحملات الاختبار والتوظيف الفني في بيش وجازان.",
            })}
          </p>
        </div>
      </section>

      <section id="event-library" className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: { en: "All Events", ar: "جميع الفعاليات" } },
              { id: "upcoming", label: { en: "Upcoming", ar: "القادمة" } },
              { id: "past", label: { en: "Past", ar: "السابقة" } },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id as "all" | "upcoming" | "past")}
                className={`px-4 py-2 text-xs font-bold border transition-colors ${
                  statusFilter === tab.id
                    ? "border-navy bg-navy text-white"
                    : "border-stone-line bg-white text-ink-muted hover:text-navy"
                }`}
              >
                {t(tab.label)}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {filtered.map((ev) => (
              <Link
                key={ev.slug}
                href={`/events/${ev.slug}`}
                className="border border-stone-line bg-white p-7 hover:border-navy transition-colors flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="bg-navy text-white px-3 py-1.5 font-bold">{ev.day} {ev.month}</span>
                    <span className={ev.status === "upcoming" ? "text-emerald-700 font-bold" : "text-ink-subtle"}>
                      {ev.status === "upcoming" ? t({ en: "Upcoming", ar: "قادم" }) : t({ en: "Past", ar: "سابق" })}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-bold text-navy">{t(ev.title)}</h2>
                  <p className="text-xs text-ink-muted leading-relaxed">{t(ev.summary)}</p>
                </div>
                <div className="border-t border-stone-line pt-4 space-y-1.5 text-xs text-ink-muted">
                  <div className="flex items-center gap-2"><Calendar className="h-3.5 w-3.5 text-steel" />{t(ev.dateFull)}</div>
                  <div className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-steel" />{t(ev.location)}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={eventFaqs}
        eyebrow={{ en: "Event Help", ar: "معلومات الحضور" }}
        title={{ en: "Plan your visit.", ar: "خطط لحضورك." }}
        subtitle={{ en: "Everything needed before requesting a briefing or reviewing event recaps.", ar: "تفاصيل طلب الاجتماعات ومتابعة الفعاليات." }}
      />
      <NewsletterBox />
    </div>
  );
}

