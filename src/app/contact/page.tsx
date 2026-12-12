"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";

export default function ContactPage() {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [err, setErr] = useState("");
  const [sentChannel, setSentChannel] = useState<"email" | "whatsapp" | null>(null);

  const buildBody = () =>
    `Subject: ${subject}\nName: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nPhone: ${phone || "N/A"}\n\nMessage:\n${message}`;

  const dispatchDirect = (channel: "email" | "whatsapp") => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErr(t({ en: "Please enter Full name, Email, and Message.", ar: "يرجى إدخال الاسم الكامل والبريد والرسالة." }));
      return;
    }
    setErr("");
    const body = buildBody();
    const url =
      channel === "email"
        ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(`${subject} — ${name}`)}&body=${encodeURIComponent(body)}`
        : `${COMPANY.whatsappUrl}?text=${encodeURIComponent(body)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self");
    setSentChannel(channel);
  };

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Contact", ar: "تواصل معنا" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "05 · Contact · Commercial Team", ar: "05 · التواصل · الإدارة التجارية" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            {t({ en: "Contact AL NASR", ar: "تواصل مع مؤسسة النصر" })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed">
            {t({
              en: "Whether you require civil contracting, TUV/Aramco manpower, equipment rental, or industrial material supply, our Al Jubail headquarters desk responds promptly.",
              ar: "سواء كنتم بحاجة لأعمال مقاولات مدنية أو قوى عاملة معتمدة أو تأجير معدات أو توريد مواد، يستجيب مكتبنا الرئيسي بالجبيل بسرعة وكفاءة.",
            })}
          </p>
          <div className="flex flex-wrap gap-6 pt-2 text-sm font-semibold">
            <a href={`tel:+${COMPANY.phoneRaw}`} className="inline-flex items-center gap-2 hover:text-sky-300" dir="ltr">
              <Phone className="h-4 w-4 text-steel" />
              {COMPANY.phoneDisplay}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 hover:text-sky-300">
              <Mail className="h-4 w-4 text-steel" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </section>

      {/* Form + Commercial Desk */}
      <section className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 border border-stone-line bg-white p-7 sm:p-10 space-y-6">
            <div>
              <div className="font-mono text-xs uppercase tracking-wider text-steel font-bold">
                {t({ en: "Send a Message", ar: "أرسل رسالة" })}
              </div>
              <h2 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-navy">
                {t({ en: "Tell us about your scope.", ar: "أخبرنا عن نطاق عملك." })}
              </h2>
              <p className="mt-1 text-xs text-ink-muted">
                {t({ en: "We respond within one business day — official registration & pre-qualification docs ready.", ar: "نرد خلال يوم عمل واحد مع جاهزية ملف التأهيل والمستندات الرسمية." })}
              </p>
            </div>

            {sentChannel ? (
              <div className="border border-emerald-200 bg-emerald-50 p-6 space-y-4 text-sm text-emerald-900">
                <div className="flex items-center gap-2 font-bold text-base">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  {sentChannel === "email"
                    ? t({ en: "Email Draft Opened", ar: "تم فتح رسالة البريد الإلكتروني" })
                    : t({ en: "WhatsApp Message Opened", ar: "تم فتح محادثة واتساب" })}
                </div>
                <p className="text-xs leading-relaxed">
                  {t({
                    en: `Your inquiry has been pre-filled for ${COMPANY.email} / ${COMPANY.phoneDisplay}. Send it from your opened app, or use the quick links below.`,
                    ar: `تم تجهيز رسالتك لإرسالها إلى ${COMPANY.email} أو ${COMPANY.phoneDisplay}. أكمل الإرسال من التطبيق أو اختر وسيلة بديلة أدناه.`,
                  })}
                </p>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`${subject} — ${name}`)}&body=${encodeURIComponent(buildBody())}`}
                    className="bg-navy px-4 py-2.5 text-xs font-bold text-white"
                  >
                    {t({ en: "Open Email Again", ar: "فتح البريد مرة أخرى" })}
                  </a>
                  <a
                    href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(buildBody())}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    {t({ en: "Open WhatsApp", ar: "فتح واتساب" })}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSentChannel(null)}
                    className="border border-emerald-700 px-4 py-2.5 text-xs font-bold"
                  >
                    {t({ en: "Edit Message", ar: "تعديل الرسالة" })}
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  dispatchDirect("email");
                }}
                className="space-y-4 text-xs"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ en: "Full name *", ar: "الاسم الكامل *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Email *", ar: "البريد الإلكتروني *" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    name="company"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t({ en: "Company", ar: "اسم الشركة" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    name="phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t({ en: "Phone", ar: "رقم الهاتف" })}
                    className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <select
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-stone-line bg-white px-4 py-3 text-navy focus:border-navy focus:outline-none"
                >
                  <option value="General Inquiry">{t({ en: "General Inquiry", ar: "استفسار عام" })}</option>
                  <option value="RFQ / Quote Request">{t({ en: "RFQ / Quote Request", ar: "طلب عرض سعر" })}</option>
                  <option value="Vendor Pre-qualification">{t({ en: "Vendor Pre-qualification", ar: "تأهيل الموردين" })}</option>
                  <option value="Manpower Supply">{t({ en: "Manpower Supply", ar: "توريد قوى عاملة" })}</option>
                  <option value="Equipment Rental">{t({ en: "Equipment Rental", ar: "تأجير معدات" })}</option>
                  <option value="Partnership / Other">{t({ en: "Partnership / Other", ar: "شراكة / أخرى" })}</option>
                </select>
                <textarea
                  name="message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t({ en: "Briefly describe your scope, timeline and location *", ar: "اشرح نطاق العمل والموقع والمدة المطلوبة *" })}
                  className="w-full border border-stone-line px-4 py-3 text-navy focus:border-navy focus:outline-none"
                />
                {err && <p className="text-crimson font-semibold">{err}</p>}
                <div className="flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {t({ en: "Send via Email", ar: "إرسال عبر البريد" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatchDirect("whatsapp")}
                    className="inline-flex items-center gap-2 bg-emerald-700 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    {t({ en: "Send via WhatsApp", ar: "إرسال عبر واتساب" })}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="border border-navy-border bg-navy-deep p-7 text-white space-y-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                {t({ en: "Live Commercial Desk", ar: "المكتب التجاري المباشر" })}
              </div>
              <h3 className="font-display text-2xl font-bold">
                {t({ en: "Speak directly with our team.", ar: "تحدث مباشرة مع فريقنا." })}
              </h3>
              <div className="space-y-4 border-t border-white/15 pt-4 text-xs">
                <a href={`tel:+${COMPANY.phoneRaw}`} className="flex items-start gap-3 hover:text-sky-300">
                  <Phone className="h-4 w-4 text-steel mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-white" dir="ltr">{COMPANY.phoneDisplay}</div>
                    <div className="text-slate-300">{t({ en: "Mobile & Direct Dispatch · Office Tel:", ar: "جوال مباشر · هاتف المكتب:" })} <span dir="ltr">{COMPANY.telOffice}</span></div>
                  </div>
                </a>
                <a href={`mailto:${COMPANY.email}`} className="flex items-start gap-3 hover:text-sky-300">
                  <Mail className="h-4 w-4 text-steel mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-white">{COMPANY.email}</div>
                    <div className="text-slate-300">{t({ en: "Commercial & RFQ Inbox", ar: "بريد عروض الأسعار والمشاريع" })}</div>
                  </div>
                </a>
                <a href={COMPANY.whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-emerald-300">
                  <MessageCircle className="h-4 w-4 text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <div className="font-bold text-white">{t({ en: "WhatsApp Quick Desk", ar: "واتساب للاستجابة السريعة" })}</div>
                    <div className="text-slate-300" dir="ltr">{COMPANY.phoneDisplay}</div>
                  </div>
                </a>
              </div>
            </div>

            <div className="border border-stone-line bg-white p-7 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div className="font-mono text-xs uppercase tracking-wider text-steel font-bold">
                  {t({ en: "Find Us · Head Office", ar: "المقر الرئيسي" })}
                </div>
                <span className="font-mono text-[10px] text-ink-subtle" dir="ltr">
                  {COMPANY.coordinates}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-navy">
                {t({ en: "Al Dana District, Al Jubail 35514, KSA", ar: "حي الدانة، الجبيل 35514، المملكة العربية السعودية" })}
              </h3>
              <p className="text-xs text-ink-muted leading-relaxed">{t(COMPANY.address)}</p>
              <div className="border-t border-stone-line pt-3 text-xs text-ink-muted">
                <span className="font-semibold text-navy">{t({ en: "Southern Branch (CR Registered):", ar: "الفرع الجنوبي:" })}</span>{" "}
                {t(COMPANY.branchAddress)}
              </div>
              <div className="overflow-hidden border border-stone-line bg-stone-warm">
                <iframe
                  title="AL NASR Al Jubail Head Office Map"
                  src={COMPANY.mapEmbedUrl}
                  className="h-52 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href={COMPANY.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-navy px-4 py-2.5 text-xs font-bold text-navy hover:bg-navy hover:text-white transition-colors"
              >
                <MapPin className="h-3.5 w-3.5" />
                {t({ en: "Get Directions on Google Maps", ar: "عرض الموقع على خرائط جوجل" })}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqAccordion />
    </div>
  );
}

