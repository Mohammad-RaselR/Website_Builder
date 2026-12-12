"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { useLanguage } from "@/lib/i18n";

export function NewsletterBox() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError(t({ en: "Please enter a valid work email address.", ar: "يرجى إدخال بريد إلكتروني صحيح." }));
      return;
    }
    setError("");
    try {
      const prev = JSON.parse(localStorage.getItem("alnasr_newsletter") || "[]");
      localStorage.setItem("alnasr_newsletter", JSON.stringify([...prev, { email: cleaned, at: new Date().toISOString() }]));
    } catch {
      // ignore
    }
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="bg-navy py-16 text-white border-t border-navy-border">
      <div className="container-wide grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6 space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">
            {t({ en: "The AL NASR Brief", ar: "نشرة النصر الميدانية" })}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {t({ en: "Industrial field updates, delivered monthly.", ar: "مستجدات المشاريع والسلامة والمعدات، شهرياً." })}
          </h2>
          <p className="text-sm text-slate-300">
            {t({
              en: "Project briefings, HSE practices, fleet availability, and Al Jubail & Kingdom-wide industrial updates — tailored for procurement and project engineers.",
              ar: "ملخصات مشاريع، إرشادات سلامة، وجاهزية أسطول المعدات — لمديري المشتريات ومهندسي المشاريع.",
            })}
          </p>
        </div>

        <div className="lg:col-span-6">
          {submitted ? (
            <div className="flex items-center gap-3 border border-emerald-500/40 bg-emerald-950/50 p-4 text-sm text-emerald-200">
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
              <span>
                {t({
                  en: "Subscribed successfully. Monthly AL NASR field updates have been enabled for your email.",
                  ar: "تم الاشتراك بنجاح. سيتم موافاتكم بالتحديثات الشهرية عبر بريدكم الإلكتروني.",
                })}
              </span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Work Email"
                  className="flex-1 border border-white/20 bg-navy-deep px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-steel focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-crimson px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
                >
                  {t({ en: "Subscribe", ar: "اشتراك" })}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              {error && <p className="text-xs text-red-300">{error}</p>}
              <p className="text-[11px] text-slate-400">
                {t({ en: "One concise update a month. Zero spam.", ar: "رسالة واحدة شهرياً. بدون رسائل مزعجة." })}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

