"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Copy, Check, Mail, MessageCircle, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ALL_MAJOR_SERVICES, SERVICE_PILLARS } from "@/data/services";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";

function RfqFormInner() {
  const { t } = useLanguage();
  const params = useSearchParams();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [location, setLocation] = useState("");
  const [timeline, setTimeline] = useState("");
  const [budget, setBudget] = useState("Prefer not to say");
  const [scope, setScope] = useState("");
  const [err, setErr] = useState("");
  const [rfqSent, setRfqSent] = useState<"email" | "whatsapp" | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const svc = params.get("service");
    const item = params.get("item");
    if (svc) setService(svc);
    if (item && !scope) {
      setScope(`Equipment / Service Item Requested: ${item}\nQuantity / Duration: `);
    }
  }, [params, scope]);

  const summaryText = `RFQ Request — AL NASR General Contracting\nCompany: ${company}\nContact: ${name} (${email} | ${phone})\nService: ${service}\nLocation: ${location}\nTimeline: ${timeline}\nBudget: ${budget}\nScope:\n${scope}`;

  const dispatchRfq = (channel: "email" | "whatsapp") => {
    if (!name.trim() || !email.trim() || !company.trim() || !phone.trim() || !service || !location.trim() || !timeline || !scope.trim()) {
      setErr(
        t({
          en: "Please complete all required (*) fields before sending your RFQ.",
          ar: "يرجى تعبئة جميع الحقول الإلزامية (*) قبل إرسال طلب عرض السعر.",
        })
      );
      return;
    }
    setErr("");
    const url =
      channel === "email"
        ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(`RFQ — ${service} (${company})`)}&body=${encodeURIComponent(summaryText)}`
        : `${COMPANY.whatsappUrl}?text=${encodeURIComponent(summaryText)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self");
    setRfqSent(channel);
  };

  const copySummary = () => {
    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="rfq-form" className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
      <div className="container-wide grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-8 border border-stone-line bg-white p-7 sm:p-10">
          {rfqSent ? (
            <div className="space-y-6">
              <div className="border border-emerald-200 bg-emerald-50 p-6 space-y-3 text-emerald-900">
                <div className="flex items-center gap-2 font-bold text-lg">
                  <CheckCircle2 className="h-6 w-6 text-emerald-600" />
                  {rfqSent === "email"
                    ? t({ en: "RFQ Email Draft Prepared", ar: "تم تجهيز بريد طلب عرض السعر" })
                    : t({ en: "RFQ WhatsApp Message Prepared", ar: "تم تجهيز رسالة واتساب لطلب عرض السعر" })}
                </div>
                <p className="text-xs">
                  {t({
                    en: `Send the pre-filled message in your opened app to ${COMPANY.email} or ${COMPANY.phoneDisplay}. Our Al Jubail commercial team responds within 1 business day.`,
                    ar: `أكمل إرسال الرسالة الجاهزة إلى ${COMPANY.email} أو ${COMPANY.phoneDisplay}. يتواصل فريقنا التجاري خلال يوم عمل واحد.`,
                  })}
                </p>
              </div>

              <pre className="whitespace-pre-wrap border border-stone-line bg-stone-warm p-4 font-mono text-xs text-navy">
                {summaryText}
              </pre>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copySummary}
                  className="inline-flex items-center gap-2 border border-navy px-4 py-2.5 text-xs font-bold text-navy hover:bg-stone"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                  {copied ? t({ en: "Copied", ar: "تم النسخ" }) : t({ en: "Copy Summary", ar: "نسخ الملخص" })}
                </button>
                <a
                  href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`RFQ — ${service} (${company})`)}&body=${encodeURIComponent(summaryText)}`}
                  className="inline-flex items-center gap-2 bg-navy px-5 py-2.5 text-xs font-bold text-white"
                >
                  <Mail className="h-4 w-4" />
                  {t({ en: "Open Email", ar: "فتح البريد" })}
                </a>
                <a
                  href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(summaryText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-700 px-5 py-2.5 text-xs font-bold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t({ en: "Open WhatsApp", ar: "فتح واتساب" })}
                </a>
                <button
                  type="button"
                  onClick={() => setRfqSent(null)}
                  className="border border-stone-line px-4 py-2.5 text-xs font-semibold text-ink-muted hover:text-navy"
                >
                  {t({ en: "Edit RFQ", ar: "تعديل الطلب" })}
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                dispatchRfq("email");
              }}
              className="space-y-8 text-xs"
            >
              {/* 01 Contact */}
              <div className="space-y-4">
                <div className="border-b border-stone-line pb-2 font-mono text-xs font-bold uppercase tracking-wider text-steel">
                  01 · {t({ en: "Your Contact", ar: "بيانات التواصل" })}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ en: "Full Name *", ar: "الاسم الكامل *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Work Email *", ar: "البريد الإلكتروني *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    name="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t({ en: "Company Name *", ar: "اسم الشركة *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t({ en: "Phone (+966 ...) *", ar: "رقم الهاتف (+966 ...) *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                </div>
              </div>

              {/* 02 Project Details */}
              <div className="space-y-4">
                <div className="border-b border-stone-line pb-2 font-mono text-xs font-bold uppercase tracking-wider text-steel">
                  02 · {t({ en: "Project Details", ar: "تفاصيل المشروع" })}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <select
                    name="service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-stone-line bg-white px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  >
                    <option value="">{t({ en: "Select Service Required *", ar: "اختر الخدمة المطلوبة *" })}</option>
                    <optgroup label={t({ en: "Core Pillars", ar: "القطاعات الرئيسية" })}>
                      {SERVICE_PILLARS.map((p) => (
                        <option key={p.slug} value={p.title.en}>
                          {t(p.title)}
                        </option>
                      ))}
                    </optgroup>
                    <optgroup label={t({ en: "17 Specific Divisions", ar: "جميع الأقسام الـ 17" })}>
                      {ALL_MAJOR_SERVICES.map((m) => (
                        <option key={m.id} value={m.title.en}>
                          {m.number} · {t(m.title)}
                        </option>
                      ))}
                    </optgroup>
                  </select>

                  <input
                    type="text"
                    name="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder={t({ en: "Site Location (e.g. Al Jubail / Eastern Province, KSA) *", ar: "موقع المشروع (مثلاً: الجبيل / المنطقة الشرقية) *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />

                  <select
                    name="timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full border border-stone-line bg-white px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  >
                    <option value="">{t({ en: "When do you need to start? *", ar: "الجدول الزمني للبدء *" })}</option>
                    <option value="Emergency (under 1 week)">{t({ en: "Emergency (under 1 week)", ar: "عاجل (أقل من أسبوع)" })}</option>
                    <option value="Short-term (2 – 4 weeks)">{t({ en: "Short-term (2 – 4 weeks)", ar: "قريب (2 – 4 أسابيع)" })}</option>
                    <option value="Medium (1 – 3 months)">{t({ en: "Medium (1 – 3 months)", ar: "متوسط (1 – 3 أشهر)" })}</option>
                    <option value="Long-term (3+ months)">{t({ en: "Long-term (3+ months)", ar: "طويل الأمد (+3 أشهر)" })}</option>
                  </select>

                  <select
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full border border-stone-line bg-white px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  >
                    <option value="Prefer not to say">{t({ en: "Indicative Budget (Optional)", ar: "الميزانية التقديرية (اختياري)" })}</option>
                    <option value="Under 100k SAR">Under 100k SAR</option>
                    <option value="100k – 500k SAR">100k – 500k SAR</option>
                    <option value="500k – 2M SAR">500k – 2M SAR</option>
                    <option value="2M – 10M SAR">2M – 10M SAR</option>
                    <option value="10M+ SAR">10M+ SAR</option>
                  </select>
                </div>
              </div>

              {/* 03 Scope */}
              <div className="space-y-4">
                <div className="border-b border-stone-line pb-2 font-mono text-xs font-bold uppercase tracking-wider text-steel">
                  03 · {t({ en: "Scope of Work", ar: "نطاق العمل المطلوب" })}
                </div>
                <textarea
                  name="scope"
                  rows={5}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder={t({
                    en: "Quantities, TUV/Aramco certifications required, equipment specs, dewatering/civil conditions, mobilization expectations... *",
                    ar: "الكميات، الاعتمادات المطلوبة، مواصفات المعدات، شروط الموقع والمدة المتوقعة... *",
                  })}
                  className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                />
              </div>

              {err && <p className="text-crimson font-semibold">{err}</p>}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-line pt-5">
                <span className="text-[11px] text-ink-subtle">
                  {t({ en: "Information used strictly for quotation & pre-qualification.", ar: "تُستخدم بياناتكم حصراً لإعداد عرض السعر والتأهيل." })}
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {t({ en: "Send RFQ via Email", ar: "إرسال الطلب بالبريد" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatchRfq("whatsapp")}
                    className="inline-flex items-center gap-2 bg-emerald-700 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t({ en: "Send via WhatsApp", ar: "إرسال عبر واتساب" })}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Side Process Panel */}
        <div className="lg:col-span-4 space-y-5">
          <div className="border border-navy-border bg-navy-deep p-7 text-white space-y-5">
            <div className="font-mono text-xs uppercase tracking-wider text-steel">
              {t({ en: "What Happens Next", ar: "الخطوات التالية" })}
            </div>
            <h3 className="font-display text-2xl font-bold">
              {t({ en: "From RFQ to mobilization — a clear path.", ar: "من طلب السعر حتى بدء العمل بالموقع." })}
            </h3>
            <div className="space-y-4 border-t border-white/15 pt-4 text-xs">
              {[
                { n: "01", text: { en: "We acknowledge your RFQ within hours.", ar: "تأكيد استلام الطلب خلال ساعات." } },
                { n: "02", text: { en: "Technical & commercial team reviews scope & BOQ.", ar: "مراجعة النطاق وجدول الكميات." } },
                { n: "03", text: { en: "Structured proposal & CR/ZATCA pack sent in 1 business day.", ar: "إرسال العرض المالي والفني خلال يوم عمل." } },
                { n: "04", text: { en: "Crew, equipment & GOSI/medical clearance mobilized.", ar: "تعبئة الكوادر والمعدات المؤمنة للموقع." } },
              ].map((s) => (
                <div key={s.n} className="flex gap-3">
                  <span className="font-mono font-bold text-steel">{s.n}</span>
                  <span className="text-slate-200">{t(s.text)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-white/15 pt-4 space-y-2 text-xs">
              <a href={`tel:+${COMPANY.phoneRaw}`} className="flex items-center gap-2 font-bold text-white" dir="ltr">
                <Phone className="h-3.5 w-3.5 text-steel" />
                {COMPANY.phoneDisplay}
              </a>
              <a href={`mailto:${COMPANY.email}`} className="flex items-center gap-2 text-slate-200">
                <Mail className="h-3.5 w-3.5 text-steel" />
                {COMPANY.email}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function RfqPage() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Request RFQ", ar: "طلب عرض سعر" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "06 · Request for Quotation", ar: "06 · طلب عرض سعر (RFQ)" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            {t({ en: "Request a Quote", ar: "اطلب عرض سعر لمشروعك" })}
          </h1>
          <p className="max-w-2xl text-base text-slate-300 leading-relaxed">
            {t({
              en: "Share your project scope, location, and schedule. Our commercial desk responds within one business day with a clear proposal and full Saudi CR / ZATCA / GOSI documentation.",
              ar: "شاركنا نطاق العمل والموقع والجدول الزمني، وسيرد فريقنا التجاري خلال يوم عمل واحد بعرض واضح ومستندات التأهيل الرسمية.",
            })}
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="py-16 text-center text-sm text-ink-muted">Loading RFQ form...</div>}>
        <RfqFormInner />
      </Suspense>

      <FaqAccordion />
    </div>
  );
}

