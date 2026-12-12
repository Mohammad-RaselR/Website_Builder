"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, HeartPulse, MapPin, ShieldCheck, X, UploadCloud } from "lucide-react";
import { CAREER_OPENINGS, type CareerOpening } from "@/data/requirements";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { CtaBanner } from "@/components/CtaBanner";

export default function CareersPage() {
  const { t } = useLanguage();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cvName, setCvName] = useState("");
  const [cover, setCover] = useState("");
  const [err, setErr] = useState("");
  const [receipt, setReceipt] = useState<string | null>(null);

  const openApply = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setErr("");
    setReceipt(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setErr(t({ en: "Please enter Name, Email, and Phone.", ar: "يرجى إدخال الاسم والبريد ورقم الهاتف." }));
      return;
    }
    setErr("");
    const id = `AN-JOB-${Date.now().toString().slice(-6)}`;
    try {
      const prev = JSON.parse(localStorage.getItem("alnasr_career_apps") || "[]");
      localStorage.setItem(
        "alnasr_career_apps",
        JSON.stringify([...prev, { id, role: selectedRole, name, email, phone, cvName, cover, at: new Date().toISOString() }])
      );
    } catch {
      // ignore
    }
    setReceipt(id);
  };

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-24 text-white border-b border-navy-border">
        <div className="container-wide space-y-6">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Careers", ar: "الوظائف" })}</span>
          </div>
          <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel">
            {t({ en: "Join Our Workforce", ar: "انضم لفريق العمل" })}
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-4xl">
            {t({ en: "Build Industrial Saudi Arabia With Us.", ar: "ابنِ مستقبل المشاريع الصناعية معنا." })}
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed">
            {t({
              en: "Every AL NASR team member is protected by active GOSI coverage, Workmen Compensation, and medical insurance at approved hospitals across Saudi Arabia.",
              ar: "يتمتع جميع منسوبي مؤسسة النصر بتسجيل في التأمينات الاجتماعية، وتأمين إصابات العمل، وتأمين طبي شامل في المستشفيات المعتمدة بالمملكة.",
            })}
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#openings"
              className="bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              {t({ en: "View Open Positions", ar: "استعرض الوظائف المتاحة" })}
            </a>
            <button
              type="button"
              onClick={() => openApply("Spontaneous Application")}
              className="border border-white/25 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
            >
              {t({ en: "Submit General CV", ar: "إرسال سيرة ذاتية عامة" })}
            </button>
          </div>
        </div>
      </section>

      {/* Workplace Pillars */}
      <section className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-8">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-navy">
            {t({ en: "A workplace built for safety and long-term growth.", ar: "بيئة عمل آمنة ومستقرة للنمو المهني." })}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: { en: "8+ Years Zero Fatalities", ar: "+8 سنوات دون وفيات" },
                desc: { en: "Strict EHS Manual enforcement and line-management responsibility for protecting every crew member.", ar: "تطبيق صارم لدليل السلامة ومسؤولية مباشرة من الإدارة لحماية جميع العاملين." },
              },
              {
                icon: HeartPulse,
                title: { en: "Medical & GOSI Protection", ar: "التأمين الطبي والاجتماعي" },
                desc: { en: "Expatriate medical insurance at approved KSA hospitals plus full GOSI (641665282) & Workmen Comp.", ar: "تأمين طبي بالمستشفيات المعتمدة بالمملكة مع تغطية كاملة بالتأمينات الاجتماعية." },
              },
              {
                icon: CheckCircle2,
                title: { en: "Skill & Certification Growth", ar: "التطوير والاعتماد الفني" },
                desc: { en: "TUV, Aramco, scaffolding, E&I, and leadership pathways across Al Jubail, Baysh–Jazan, and Kingdom-wide operations.", ar: "فرص التدرج والاعتمادات الفنية في مشاريع الجبيل وبيش وجازان وكافة أنحاء المملكة." },
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title.en} className="border border-stone-line bg-white p-7 space-y-3">
                  <Icon className="h-6 w-6 text-steel" />
                  <h3 className="font-display text-lg font-bold text-navy">{t(item.title)}</h3>
                  <p className="text-xs text-ink-muted leading-relaxed">{t(item.desc)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section id="openings" className="py-16 lg:py-24 bg-white border-b border-stone-line">
        <div className="container-wide space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="font-mono text-xs uppercase tracking-[0.24em] text-steel mb-2">
                {t({ en: "Current Openings", ar: "الوظائف الشاغرة" })}
              </div>
              <h2 className="font-display text-3xl font-bold text-navy">
                {t({ en: "Engineering, Supervision & Craft Positions", ar: "وظائف الهندسة والإشراف والحرفيين" })}
              </h2>
            </div>
            <Link href="/requirements" className="text-xs font-bold text-crimson hover:underline">
              {t({ en: "Looking for Urgent Hourly Trades? →", ar: "تبحث عن احتياجات الساعة العاجلة؟ ←" })}
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {CAREER_OPENINGS.map((job: CareerOpening) => (
              <div key={job.id} className="border border-stone-line bg-stone-warm p-6 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-steel">{t(job.department)}</span>
                    <span className="bg-white border border-stone-line px-2.5 py-0.5 font-mono text-[11px] text-navy">
                      {t(job.type)}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-navy">{t(job.title)}</h3>
                  <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <MapPin className="h-3.5 w-3.5 text-steel" />
                    {t(job.location)}
                  </div>
                  <p className="text-xs leading-relaxed text-ink-muted">{t(job.summary)}</p>
                  <ul className="space-y-1.5 pt-1">
                    {job.requirements.map((r) => (
                      <li key={r.en} className="flex items-start gap-2 text-[11px] text-navy font-medium">
                        <CheckCircle2 className="h-3.5 w-3.5 text-steel shrink-0 mt-0.5" />
                        <span>{t(r)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-stone-line pt-4 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => openApply(job.title.en)}
                    className="bg-navy px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson transition-colors"
                  >
                    {t({ en: "Apply Now", ar: "قدّم الآن" })}
                  </button>
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Application — ${job.title.en}`)}`}
                    className="text-xs font-semibold text-steel hover:underline"
                  >
                    {t({ en: "Or Email CV →", ar: "أو أرسل عبر البريد ←" })}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Spontaneous CV Card */}
          <div className="border border-navy-border bg-navy-deep p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="font-mono text-xs uppercase tracking-wider text-sky-300">
                {t({ en: "Don't see your exact role?", ar: "لم تجد تخصصك المناسب؟" })}
              </div>
              <h3 className="font-display text-2xl font-bold">
                {t({ en: "Send your CV to our talent roster.", ar: "أرسل سيرتك الذاتية لقائمة الكفاءات لدينا." })}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {t({
                  en: "We keep an active vetted roster of engineers, QA/QC inspectors, safety supervisors, welders, riggers, scaffolders, and machinery operators for upcoming awards.",
                  ar: "نحتفظ بقاعدة بيانات نشطة للمهندسين ومفتشي الجودة وضباط السلامة والفنيين ومشغلي المعدات للمشاريع القادمة.",
                })}
              </p>
            </div>
            <button
              type="button"
              onClick={() => openApply("Spontaneous Talent Roster Application")}
              className="shrink-0 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark"
            >
              {t({ en: "Submit Your CV", ar: "إرسال السيرة الذاتية" })}
            </button>
          </div>
        </div>
      </section>

      {/* Application Modal */}
      {selectedRole && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg border border-stone-line bg-white p-6 sm:p-8 shadow-2xl space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-stone-line pb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-wider text-steel font-bold">
                  {t({ en: "AL NASR Recruitment", ar: "التوظيف – النصر" })}
                </div>
                <h3 className="font-display text-xl font-bold text-navy mt-1">{selectedRole}</h3>
              </div>
              <button type="button" onClick={() => setSelectedRole(null)} className="text-ink-muted hover:text-navy">
                <X className="h-5 w-5" />
              </button>
            </div>

            {receipt ? (
              <div className="bg-emerald-50 border border-emerald-200 p-5 space-y-3 text-sm text-emerald-900">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                  {t({ en: "Career Application Logged", ar: "تم تسجيل طلب التوظيف" })}
                </div>
                <p className="text-xs">
                  {t({ en: "Reference:", ar: "الرقم المرجعي:" })} <span className="font-mono font-bold">{receipt}</span>
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Career Application (${receipt}) — ${selectedRole}`)}&body=${encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nCV File: ${cvName || "Attached manually"}\n\n${cover}`)}`}
                    className="bg-navy px-4 py-2 text-xs font-bold text-white"
                  >
                    {t({ en: "Also Send via Email", ar: "إرسال نسخة بالبريد" })}
                  </a>
                  <button
                    type="button"
                    onClick={() => setSelectedRole(null)}
                    className="border border-emerald-700 px-4 py-2 text-xs font-bold"
                  >
                    {t({ en: "Done", ar: "تم" })}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t({ en: "Full Name *", ar: "الاسم الكامل *" })}
                  className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t({ en: "Email *", ar: "البريد الإلكتروني *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t({ en: "Phone *", ar: "رقم الهاتف *" })}
                    className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                  />
                </div>
                <label className="flex items-center justify-between border border-dashed border-stone-line bg-stone-warm px-4 py-3 cursor-pointer hover:border-navy">
                  <span className="flex items-center gap-2 text-navy font-medium">
                    <UploadCloud className="h-4 w-4 text-steel" />
                    {cvName || t({ en: "Select CV / Certificate (PDF or DOCX)", ar: "اختر ملف السيرة الذاتية (PDF/DOCX)" })}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) => setCvName(e.target.files?.[0]?.name || "")}
                  />
                </label>
                <textarea
                  rows={3}
                  value={cover}
                  onChange={(e) => setCover(e.target.value)}
                  placeholder={t({ en: "Brief summary of KSA experience & certifications", ar: "نبذة عن الخبرة في السعودية والشهادات المهنية" })}
                  className="w-full border border-stone-line px-3.5 py-2.5 text-navy focus:border-navy focus:outline-none"
                />
                {err && <p className="text-crimson font-semibold">{err}</p>}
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

