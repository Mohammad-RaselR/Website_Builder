"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Calendar, CheckCircle2, MapPin } from "lucide-react";
import { EVENTS, type IndustryEvent } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { NewsletterBox } from "@/components/NewsletterBox";

export function EventDetailClient({ event }: { event: IndustryEvent }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [rsvpRef, setRsvpRef] = useState<string | null>(null);
  const [err, setErr] = useState("");

  const more = EVENTS.filter((e) => e.slug !== event.slug);

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setErr(t({ en: "Please enter Name and Email.", ar: "يرجى إدخال الاسم والبريد." }));
      return;
    }
    setErr("");
    const id = `AN-EVT-${Date.now().toString().slice(-5)}`;
    try {
      const prev = JSON.parse(localStorage.getItem("alnasr_event_rsvps") || "[]");
      localStorage.setItem("alnasr_event_rsvps", JSON.stringify([...prev, { id, event: event.slug, name, email, company, at: new Date().toISOString() }]));
    } catch {
      // ignore
    }
    setRsvpRef(id);
  };

  return (
    <div>
      <section className="bg-navy-deep py-14 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide max-w-4xl space-y-5">
          <Link href="/events" className="inline-flex items-center gap-2 font-mono text-xs text-sky-300 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ en: "All Events", ar: "جميع الفعاليات" })}
          </Link>
          <div className="font-mono text-xs text-steel font-bold uppercase">
            {t(event.type)} · {event.status}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold">{t(event.title)}</h1>
          <div className="flex flex-wrap gap-6 text-xs text-slate-200 pt-2">
            <span className="inline-flex items-center gap-2"><Calendar className="h-4 w-4 text-steel" />{t(event.dateFull)}</span>
            <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-steel" />{t(event.location)}</span>
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-stone-line bg-white p-7 space-y-4">
              <h2 className="font-display text-2xl font-bold text-navy">{t({ en: "Event Overview & Agenda", ar: "نبذة عن الفعالية وجدول الأعمال" })}</h2>
              <p className="text-sm text-ink-muted leading-relaxed">{t(event.summary)}</p>
              <div className="divide-y divide-stone-line border-t border-stone-line pt-2">
                {event.agenda.map((ag) => (
                  <div key={ag.time} className="py-3.5 flex gap-4 text-xs">
                    <span className="font-mono font-bold text-crimson shrink-0">{ag.time}</span>
                    <span className="font-semibold text-navy">{t(ag.topic)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-stone-line bg-white p-7 space-y-4">
              <h3 className="font-display text-xl font-bold text-navy">
                {t({ en: "Request a Meeting / RSVP", ar: "طلب اجتماع / تأكيد حضور" })}
              </h3>
              {rsvpRef ? (
                <div className="bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-900 space-y-2">
                  <div className="font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    {t({ en: "Registration Confirmed", ar: "تم تأكيد التسجيل" })}
                  </div>
                  <div>Ref: <span className="font-mono font-bold">{rsvpRef}</span></div>
                </div>
              ) : (
                <form onSubmit={handleRsvp} className="space-y-3 text-xs">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ en: "Full Name *", ar: "الاسم الكامل *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Work Email *", ar: "البريد الإلكتروني *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t({ en: "Company / Role", ar: "الشركة / المنصب" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  {err && <p className="text-crimson font-semibold">{err}</p>}
                  <button type="submit" className="w-full bg-crimson py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark">
                    {t({ en: "Confirm Request", ar: "تأكيد الطلب" })}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-white border-b border-stone-line">
        <div className="container-wide space-y-4">
          <h3 className="font-display text-xl font-bold text-navy">{t({ en: "More Events", ar: "فعاليات أخرى" })}</h3>
          <div className="grid gap-4 md:grid-cols-2">
            {more.map((e) => (
              <Link key={e.slug} href={`/events/${e.slug}`} className="border border-stone-line p-5 hover:border-navy transition-colors">
                <div className="font-mono text-xs text-steel">{e.day} {e.month} · {t(e.type)}</div>
                <div className="mt-1 font-display font-bold text-navy">{t(e.title)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBox />
    </div>
  );
}

