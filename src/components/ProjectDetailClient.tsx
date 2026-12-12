"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, MapPin, MessageCircle, Send } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";
import { CtaBanner } from "@/components/CtaBanner";

export function ProjectDetailClient({ project }: { project: ProjectItem }) {
  const { t } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("RFQ / Quote Request");
  const [message, setMessage] = useState("");
  const [sentMode, setSentMode] = useState<"email" | "whatsapp" | null>(null);
  const [error, setError] = useState("");

  const buildMsg = () =>
    `Project Inquiry: ${project.title.en}\nType: ${subject}\nName: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\nPhone: ${phone || "N/A"}\n\n${message}`;

  const dispatchDirect = (channel: "email" | "whatsapp") => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError(t({ en: "Please complete Name, Email, and Message.", ar: "يرجى تعبئة الاسم والبريد والرسالة." }));
      return;
    }
    setError("");
    const body = buildMsg();
    const url =
      channel === "email"
        ? `mailto:${COMPANY.email}?subject=${encodeURIComponent(`Project Inquiry: ${project.title.en}`)}&body=${encodeURIComponent(body)}`
        : `${COMPANY.whatsappUrl}?text=${encodeURIComponent(body)}`;
    window.open(url, channel === "whatsapp" ? "_blank" : "_self");
    setSentMode(channel);
  };

  return (
    <div>
      <section className="bg-navy-deep py-14 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs text-sky-300 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ en: "Back to all projects", ar: "العودة لجميع المشاريع" })}
          </Link>

          <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
            <span className="border border-steel/40 bg-steel/10 px-2.5 py-1 text-sky-300">
              {t(project.sector)}
            </span>
            <span className="text-slate-300">#{project.number}</span>
            <span className="border border-white/15 px-2.5 py-1 text-slate-200">{t(project.scaleBadge)}</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight max-w-4xl">
            {t(project.title)}
          </h1>
          <p className="max-w-3xl text-base text-slate-200 leading-relaxed">{t(project.summary)}</p>

          <div className="grid sm:grid-cols-3 gap-4 border-t border-white/15 pt-6 text-xs">
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">{t({ en: "Client / Sector", ar: "العميل / القطاع" })}</div>
              <div className="mt-1 font-bold">{t(project.client)}</div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">{t({ en: "Location", ar: "الموقع" })}</div>
              <div className="mt-1 font-bold flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-steel" />
                {t(project.location)}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] uppercase text-slate-400">{t({ en: "Delivery Mode", ar: "نمط التنفيذ" })}</div>
              <div className="mt-1 font-bold">{t(project.timeline)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Image */}
      <section className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="border border-stone-line bg-white p-2">
              <img src={project.image} alt={t(project.title)} className="aspect-[16/10] w-full object-cover" />
            </div>

            <div className="border border-stone-line bg-white p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-navy">
                {t({ en: "Scope Deliverables & Work Fronts", ar: "نطاق التسليم والأعمال الميدانية" })}
              </h2>
              <ul className="space-y-3">
                {project.scopeBullets.map((b) => (
                  <li key={b.en} className="flex items-start gap-2.5 text-sm text-navy">
                    <CheckCircle2 className="h-4 w-4 text-steel shrink-0 mt-0.5" />
                    <span>{t(b)}</span>
                  </li>
                ))}
              </ul>
            </div>

            {project.specs.length > 0 && (
              <div className="border border-stone-line bg-white p-6 space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-steel font-bold">
                  {t({ en: "Technical Specifications", ar: "المواصفات الفنية" })}
                </h3>
                <div className="divide-y divide-stone-line">
                  {project.specs.map((sp) => (
                    <div key={sp.label.en} className="py-3 flex justify-between gap-4 text-xs">
                      <span className="text-ink-muted font-medium">{t(sp.label)}</span>
                      <span className="font-bold text-navy">{t(sp.value)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Inline Project Inquiry Form */}
          <div className="lg:col-span-5">
            <div className="border border-stone-line bg-white p-6 sm:p-8 space-y-5 sticky top-24">
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-crimson font-bold">
                  {t({ en: "Project Desk", ar: "مكتب المشاريع" })}
                </div>
                <h2 className="mt-1 font-display text-2xl font-bold text-navy">
                  {t({ en: "Talk to our team about a similar scope", ar: "تواصل معنا لمناقشة مشروع مماثل" })}
                </h2>
              </div>

              {sentMode ? (
                <div className="border border-emerald-200 bg-emerald-50 p-5 space-y-3 text-sm text-emerald-900">
                  <div className="font-bold flex items-center gap-2">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    {sentMode === "email"
                      ? t({ en: "Email Draft Opened", ar: "تم فتح مسودة البريد" })
                      : t({ en: "WhatsApp Draft Opened", ar: "تم فتح واتساب" })}
                  </div>
                  <p className="text-xs">
                    {t({
                      en: `Complete sending in your opened app to reach ${COMPANY.email} / ${COMPANY.phoneDisplay}.`,
                      ar: `أكمل الإرسال من التطبيق للوصول إلى ${COMPANY.email} أو ${COMPANY.phoneDisplay}.`,
                    })}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    <a
                      href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Project Inquiry: ${project.title.en}`)}&body=${encodeURIComponent(buildMsg())}`}
                      className="bg-navy px-3 py-2 text-xs font-bold text-white"
                    >
                      {t({ en: "Open Email", ar: "فتح البريد" })}
                    </a>
                    <a
                      href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(buildMsg())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-emerald-700 px-3 py-2 text-xs font-bold text-white"
                    >
                      {t({ en: "Open WhatsApp", ar: "فتح واتساب" })}
                    </a>
                    <button
                      type="button"
                      onClick={() => setSentMode(null)}
                      className="border border-emerald-700 px-3 py-2 text-xs font-bold"
                    >
                      {t({ en: "Edit", ar: "تعديل" })}
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    dispatchDirect("email");
                  }}
                  className="space-y-3.5 text-xs"
                >
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({ en: "Full name *", ar: "الاسم الكامل *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Email *", ar: "البريد الإلكتروني *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={t({ en: "Company", ar: "الشركة" })}
                      className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                    />
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t({ en: "Phone", ar: "الهاتف" })}
                      className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                    />
                  </div>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full border border-stone-line bg-white px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  >
                    <option value="RFQ / Quote Request">{t({ en: "RFQ / Quote Request", ar: "طلب عرض سعر" })}</option>
                    <option value="Manpower & Scaffolding">{t({ en: "Manpower & Scaffolding", ar: "القوى العاملة والسقالات" })}</option>
                    <option value="Equipment Rental">{t({ en: "Equipment Rental", ar: "تأجير المعدات" })}</option>
                    <option value="Vendor Pre-Qualification">{t({ en: "Vendor Pre-Qualification", ar: "تأهيل الموردين" })}</option>
                  </select>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t({ en: "Briefly describe your scope, timeline & location *", ar: "اشرح باختصار نطاق العمل والموقع والمدة *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  {error && <p className="text-xs text-crimson font-semibold">{error}</p>}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-1.5 bg-crimson px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {t({ en: "Email", ar: "إرسال بالبريد" })}
                    </button>
                    <button
                      type="button"
                      onClick={() => dispatchDirect("whatsapp")}
                      className="inline-flex items-center justify-center gap-1.5 bg-emerald-700 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {t({ en: "WhatsApp", ar: "واتساب" })}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {project.faqs.length > 0 && <FaqAccordion items={project.faqs} />}
      <CtaBanner />
    </div>
  );
}

