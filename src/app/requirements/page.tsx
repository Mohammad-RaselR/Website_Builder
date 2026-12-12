"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone, X } from "lucide-react";
import { URGENT_REQUIREMENTS, type ManpowerRequirement } from "@/data/requirements";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { CtaBanner } from "@/components/CtaBanner";

export default function RequirementsPage() {
  const { t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<string>("All");
  const [applyingRole, setApplyingRole] = useState<ManpowerRequirement | null>(null);

  // Modal state
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [iqama, setIqama] = useState("");
  const [experience, setExperience] = useState("");
  const [note, setNote] = useState("");
  const [formErr, setFormErr] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const projectFilters = ["All", ...Array.from(new Set(URGENT_REQUIREMENTS.map((r) => r.project.en)))];
  const filtered = URGENT_REQUIREMENTS.filter(
    (r) => selectedProject === "All" || r.project.en === selectedProject
  );

  const openModal = (role: ManpowerRequirement) => {
    setApplyingRole(role);
    setFormErr("");
    setSubmittedRef(null);
  };

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !experience) {
      setFormErr(
        t({
          en: "Please enter your Name, Phone/WhatsApp number, and Experience level.",
          ar: "يرجى إدخال الاسم ورقم الجوال/الواتساب وسنوات الخبرة.",
        })
      );
      return;
    }
    setFormErr("");
    const refId = `AN-REQ-${Date.now().toString().slice(-6)}`;
    try {
      const prev = JSON.parse(localStorage.getItem("alnasr_req_apps") || "[]");
      localStorage.setItem(
        "alnasr_req_apps",
        JSON.stringify([
          ...prev,
          { refId, role: applyingRole?.id, name, phone, email, iqama, experience, note, at: new Date().toISOString() },
        ])
      );
    } catch {
      // ignore
    }
    setSubmittedRef(refId);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Urgent Requirements", ar: "الاحتياجات العاجلة" })}</span>
          </div>
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-red-300">
            <span className="h-2 w-2 rounded-full bg-crimson animate-pulse" />
            {t({ en: "08 · Hiring · Live Mobilization", ar: "08 · توظيف · تعبئة فورية" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "Urgent Manpower Requirements.", ar: "احتياجات القوى العاملة العاجلة." })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t({
              en: "Live site trade openings across Al Jubail, Eastern Province, Jazan, and Al-Shuqaiq industrial packages. TUV & Aramco approved positions with GOSI, KSA medical insurance, food, and accommodation.",
              ar: "شواغر ميدانية فورية في مشاريع الجبيل والمنطقة الشرقية وجازان والشقيق، بتغطية كاملة بالتأمينات الاجتماعية والتأمين الطبي والسكن والإعاشة.",
            })}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#openings"
              className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              {t({ en: "View Openings", ar: "استعرض الشواغر" })}
            </a>
            <a
              href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                "Hello AL NASR, I would like to apply for a position from your urgent requirements list."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-emerald-500 bg-emerald-700/80 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              {t({ en: "Apply on WhatsApp", ar: "تقديم عبر واتساب" })}
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px border border-white/15 bg-white/15 mt-6">
            {[
              { val: String(URGENT_REQUIREMENTS.filter((r) => r.status === "urgent").length), label: { en: "Urgent Roles", ar: "شواغر عاجلة" } },
              { val: "100%", label: { en: "GOSI & Medical Insured", ar: "تأمينات وتأمين طبي" } },
              { val: "Monthly", label: { en: "Salary Cycle", ar: "راتب شهري منتظم" } },
              { val: "< 4 hrs", label: { en: "Recruitment Response", ar: "استجابة التوظيف" } },
            ].map((s) => (
              <div key={s.label.en} className="bg-navy-deep p-5">
                <div className="font-display text-2xl font-extrabold">{s.val}</div>
                <div className="mt-1 text-xs text-slate-300">{t(s.label)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter & Open Positions */}
      <section id="openings" className="py-16 lg:py-24 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
                {t({ en: "Open Positions", ar: "الشواغر المتاحة" })}
              </div>
              <h2 className="font-display text-3xl font-bold text-navy">
                {t({ en: "Apply today. Mobilize this week.", ar: "قدّم اليوم وباشر العمل خلال أيام." })}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs text-ink-subtle me-1">{t({ en: "Filter:", ar: "تصفية:" })}</span>
              {projectFilters.map((proj) => (
                <button
                  key={proj}
                  type="button"
                  onClick={() => setSelectedProject(proj)}
                  className={`px-3 py-1.5 text-xs font-semibold border transition-colors ${
                    selectedProject === proj
                      ? "border-navy bg-navy text-white"
                      : "border-stone-line bg-white text-ink-muted hover:text-navy"
                  }`}
                >
                  {proj === "All" ? t({ en: "All Projects", ar: "جميع المشاريع" }) : proj}
                </button>
              ))}
            </div>
          </div>

          <div className="text-xs font-mono text-ink-subtle">
            {t({ en: `Showing ${filtered.length} of ${URGENT_REQUIREMENTS.length} roles`, ar: `عرض ${filtered.length} من ${URGENT_REQUIREMENTS.length} وظائف` })}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {filtered.map((req) => (
              <article
                id={req.id}
                key={req.id}
                className="border border-stone-line bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${
                        req.status === "urgent"
                          ? "bg-crimson text-white"
                          : "bg-steel-soft text-steel"
                      }`}
                    >
                      {req.status === "urgent"
                        ? t({ en: "Urgent", ar: "عاجل" })
                        : t({ en: "Active Hiring", ar: "توظيف نشط" })}
                    </span>
                    <span className="font-mono text-xs text-ink-subtle">{req.postedAt}</span>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-steel">{t(req.project)}</div>
                    <h3 className="mt-1 font-display text-2xl font-bold text-navy">{t(req.title)}</h3>
                    <div className="mt-2 inline-block border border-stone-line bg-stone-warm px-2.5 py-1 font-mono text-[11px] font-semibold text-navy">
                      {t(req.badge)}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-px border border-stone-line bg-stone-line text-xs">
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Positions", ar: "العدد" })}</div>
                      <div className="mt-0.5 font-bold text-navy">{req.positions} Nos.</div>
                    </div>
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Hourly Rate", ar: "الأجر بالساعة" })}</div>
                      <div className="mt-0.5 font-bold text-crimson">{t(req.rate)}</div>
                    </div>
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Duration", ar: "المدة" })}</div>
                      <div className="mt-0.5 font-bold text-navy">{t(req.duration)}</div>
                    </div>
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Salary", ar: "الراتب" })}</div>
                      <div className="mt-0.5 font-bold text-navy">{t(req.salaryCycle)}</div>
                    </div>
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Food", ar: "الإعاشة" })}</div>
                      <div className="mt-0.5 font-bold text-navy">{t(req.food)}</div>
                    </div>
                    <div className="bg-white p-3">
                      <div className="text-[10px] font-mono text-ink-subtle">{t({ en: "Accommodation", ar: "السكن" })}</div>
                      <div className="mt-0.5 font-bold text-navy">{t(req.accommodation)}</div>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle mb-2">
                      {t({ en: "Required Documents", ar: "المستندات المطلوبة" })}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {req.docs.map((d) => (
                        <span key={d.en} className="inline-flex items-center gap-1 border border-stone-line px-2.5 py-1 text-[11px] font-medium text-navy">
                          <CheckCircle2 className="h-3 w-3 text-steel" />
                          {t(d)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-line pt-5">
                  <button
                    type="button"
                    onClick={() => openModal(req)}
                    className="bg-navy px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson transition-colors"
                  >
                    {t({ en: "Apply Now", ar: "قدّم الآن" })}
                  </button>
                  <div className="flex items-center gap-3 text-xs">
                    <a
                      href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                        `Hello AL NASR, I am interested in the ${req.title.en} position for ${req.project.en}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-bold text-emerald-700 hover:underline"
                    >
                      <MessageCircle className="h-4 w-4" />
                      {t({ en: "WhatsApp", ar: "واتساب" })}
                    </a>
                    <a
                      href={`tel:+${COMPANY.phoneRaw}`}
                      className="inline-flex items-center gap-1 font-mono font-semibold text-navy"
                      dir="ltr"
                    >
                      <Phone className="h-3.5 w-3.5 text-steel" />
                      {COMPANY.phoneDisplay}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white border-b border-stone-line">
        <div className="container-wide space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
            {t({ en: "From application to site mobilization in days.", ar: "من التقديم حتى مباشرة العمل في الموقع خلال أيام." })}
          </h2>
          <div className="grid gap-px border border-stone-line bg-stone-line sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", title: { en: "Reach Out", ar: "التقديم السريع" }, desc: { en: "Submit the application modal or send CV, Iqama, and certificates via WhatsApp.", ar: "أرسل بياناتك أو السيرة الذاتية والإقامة والشهادات عبر واتساب." } },
              { n: "02", title: { en: "Screening Call", ar: "المقابلة والتقييم" }, desc: { en: "Short screening call with our recruitment desk to verify trade approvals.", ar: "مكالمة سريعة مع قسم التوظيف للتحقق من الاعتمادات الفنية." } },
              { n: "03", title: { en: "Offer & Documents", ar: "العرض والتوثيق" }, desc: { en: "Formal offer, GOSI & approved KSA medical insurance onboarding.", ar: "عرض عمل رسمي وتفعيل التأمين الطبي والتأمينات الاجتماعية." } },
              { n: "04", title: { en: "Mobilization", ar: "التحرك للموقع" }, desc: { en: "Transport, accommodation, and full PPE arranged before first shift.", ar: "توفير النقل والسكن ومعدات السلامة الكاملة قبل مباشرة العمل." } },
            ].map((step) => (
              <div key={step.n} className="bg-stone-warm p-6 space-y-2">
                <div className="font-mono text-xs font-bold text-crimson">{step.n}</div>
                <div className="font-display text-lg font-bold text-navy">{t(step.title)}</div>
                <p className="text-xs text-ink-muted leading-relaxed">{t(step.desc)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Apply Modal */}
      {applyingRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg border border-stone-line bg-white p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-stone-line pb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-crimson font-bold">
                  {t(applyingRole.project)}
                </div>
                <h3 className="font-display text-xl font-bold text-navy mt-1">
                  {t({ en: "Apply:", ar: "تقديم:" })} {t(applyingRole.title)}
                </h3>
              </div>
              <button type="button" onClick={() => setApplyingRole(null)} className="text-ink-muted hover:text-navy">
                <X className="h-5 w-5" />
              </button>
            </div>

            {submittedRef ? (
              <div className="space-y-4 bg-emerald-50 border border-emerald-200 p-5 text-sm text-emerald-900">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  {t({ en: "Application Received", ar: "تم استلام طلبك بنجاح" })}
                </div>
                <p className="text-xs">
                  {t({ en: "Tracking Reference:", ar: "الرقم المرجعي:" })}{" "}
                  <span className="font-mono font-bold">{submittedRef}</span>.{" "}
                  {t({
                    en: "Our recruitment desk responds within 4 working hours. For immediate review, forward via WhatsApp below.",
                    ar: "يتواصل فريق التوظيف خلال 4 ساعات عمل. للمراجعة الفورية أرسل الملخص عبر واتساب أدناه.",
                  })}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
                      `Application via website (${submittedRef}):\nPosition: ${applyingRole.title.en}\nName: ${name}\nPhone: ${phone}\nIqama: ${iqama || "N/A"}\nExperience: ${experience}\nNote: ${note}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-emerald-700 px-4 py-2.5 text-xs font-bold text-white"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {t({ en: "Send via WhatsApp", ar: "إرسال عبر واتساب" })}
                  </a>
                  <button
                    type="button"
                    onClick={() => setApplyingRole(null)}
                    className="border border-emerald-700 px-4 py-2.5 text-xs font-bold"
                  >
                    {t({ en: "Close", ar: "إغلاق" })}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApply} className="space-y-3.5 text-xs">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t({ en: "Full Name *", ar: "الاسم الكامل *" })}
                  className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t({ en: "Phone / WhatsApp *", ar: "الجوال / واتساب *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    value={iqama}
                    onChange={(e) => setIqama(e.target.value)}
                    placeholder={t({ en: "Iqama / ID (optional)", ar: "رقم الإقامة / الهوية (اختياري)" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Email (optional)", ar: "البريد الإلكتروني (اختياري)" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <select
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    className="w-full border border-stone-line bg-white px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  >
                    <option value="">{t({ en: "Experience *", ar: "سنوات الخبرة *" })}</option>
                    <option value="1-3 years">1–3 {t({ en: "years", ar: "سنوات" })}</option>
                    <option value="3-5 years">3–5 {t({ en: "years", ar: "سنوات" })}</option>
                    <option value="5-10 years">5–10 {t({ en: "years", ar: "سنوات" })}</option>
                    <option value="10+ years">10+ {t({ en: "years", ar: "سنة" })}</option>
                  </select>
                </div>
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t({ en: "Certifications, availability or short note (optional)", ar: "الشهادات المهنية أو ملاحظة قصيرة (اختياري)" })}
                  className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                />
                {formErr && <p className="text-crimson font-semibold">{formErr}</p>}
                <button
                  type="submit"
                  className="w-full bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
                >
                  {t({ en: "Submit Application", ar: "إرسال الطلب" })}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      <CtaBanner />
    </div>
  );
}

