"use client";

import React from "react";
import { ArrowDownToLine, Mail, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";

export function NewsletterBox() {
  const { t } = useLanguage();

  return (
    <section className="bg-navy py-16 text-white border-t border-navy-border">
      <div className="container-wide grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-7 space-y-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">
            {t({ en: "Company Dossier & Direct Desk", ar: "الملف التعريفي والتواصل المباشر" })}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
            {t({ en: "Review our full capability profile or reach our commercial desk.", ar: "حمّل الملف التعريفي الكامل أو تواصل مباشرة مع الإدارة التجارية." })}
          </h2>
          <p className="text-sm text-slate-300">
            {t({
              en: "Download our 31-page PDF profile with Saudi CR, ZATCA VAT, and Jazan Chamber certificates, or connect directly via WhatsApp or Email.",
              ar: "نزّل الملف التعريفي (31 صفحة PDF) المتضمن السجل التجاري وضريبة القيمة المضافة وشهادة الغرفة التجارية، أو تواصل فوراً عبر واتساب أو البريد.",
            })}
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
          <a
            href="/company-profile.pdf"
            download="AL-NASR-General-Contracting-Profile.pdf"
            className="inline-flex items-center gap-2 bg-crimson px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
          >
            <ArrowDownToLine className="h-4 w-4" />
            {t({ en: "Profile PDF", ar: "الملف PDF" })}
          </a>
          <a
            href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent("Hello AL NASR, I reviewed your company profile and would like to connect.")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-700 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-emerald-800 transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            {t({ en: "WhatsApp", ar: "واتساب" })}
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-white hover:text-navy transition-colors"
          >
            <Mail className="h-4 w-4" />
            {t({ en: "Email", ar: "البريد" })}
          </a>
        </div>
      </div>
    </section>
  );
}
