"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus, Phone, Mail, ArrowUpRight } from "lucide-react";
import { COMPANY, type LocalizedText } from "@/data/company";
import { useLanguage } from "@/lib/i18n";

interface FaqItem {
  q: LocalizedText;
  a: LocalizedText;
}

interface FaqAccordionProps {
  items?: FaqItem[];
  eyebrow?: LocalizedText;
  title?: LocalizedText;
  subtitle?: LocalizedText;
}

export function FaqAccordion({
  items = COMPANY.faqs,
  eyebrow = { en: "Frequently Asked", ar: "الأسئلة الشائعة" },
  title = { en: "Answers, before you ask.", ar: "إجابات واضحة قبل أن تسأل." },
  subtitle = {
    en: "Procurement, pre-qualification, manpower categories, GOSI/medical coverage, and equipment fleet details.",
    ar: "تفاصيل التأهيل، القوى العاملة المعتمدة، التأمين الطبي والاجتماعي، والمعدات الثقيلة وطلبات الأسعار.",
  },
}: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number>(0);
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-24 bg-stone border-y border-stone-line">
      <div className="container-wide grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.24em] text-steel mb-3">
              <span className="h-px w-8 bg-steel" />
              {t(eyebrow)}
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold tracking-tight text-navy leading-tight">
              {t(title)}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t(subtitle)}</p>
          </div>

          <div className="border border-stone-line bg-white p-6 space-y-4">
            <div className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
              {t({ en: "Still curious?", ar: "هل لديك استفسار محدد؟" })}
            </div>
            <div className="text-base font-bold text-navy leading-snug">
              {t({ en: "Talk directly to our commercial & project desk.", ar: "تواصل مباشرة مع الإدارة التجارية والمشاريع." })}
            </div>
            <p className="text-xs text-ink-muted leading-relaxed">
              {t({
                en: "We respond to RFQs, tender inquiries, and vendor pre-qualification requests within one business day.",
                ar: "نستجيب لطلبات عروض الأسعار والمناقصات وتأهيل الموردين خلال يوم عمل واحد.",
              })}
            </p>
            <div className="space-y-2 border-t border-stone-line pt-4 text-xs">
              <a
                href={`tel:+${COMPANY.phoneRaw}`}
                className="flex items-center gap-2 font-semibold text-navy hover:text-crimson"
                dir="ltr"
              >
                <Phone className="h-3.5 w-3.5 text-steel" />
                {COMPANY.phoneDisplay}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-2 font-semibold text-navy hover:text-crimson"
              >
                <Mail className="h-3.5 w-3.5 text-steel" />
                {COMPANY.email}
              </a>
            </div>
            <Link
              href="/rfq"
              className="inline-flex w-full items-center justify-center gap-2 bg-navy px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-navy-mid transition-colors"
            >
              {t({ en: "Request RFQ", ar: "طلب عرض سعر" })}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-8 divide-y divide-stone-line border-y border-stone-line bg-white">
          {items.map((item, idx) => {
            const isOpen = openIdx === idx;
            const num = String(idx + 1).padStart(2, "0");
            return (
              <div key={num} className="px-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 py-5 text-start"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-0.5 font-mono text-xs font-bold text-steel">{num}</span>
                    <span className="text-sm sm:text-base font-bold text-navy leading-snug">
                      {t(item.q)}
                    </span>
                  </div>
                  <span className="shrink-0 border border-stone-line p-1.5 text-navy">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-6 ps-8 text-sm leading-relaxed text-ink-muted">
                    {t(item.a)}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

