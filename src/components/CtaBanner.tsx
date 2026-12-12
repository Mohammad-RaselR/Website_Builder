"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";
import { openCapabilityModal } from "./CapabilityModal";

export function CtaBanner() {
  const { t } = useLanguage();

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container-wide">
        <div className="border border-stone-line bg-stone-warm p-8 sm:p-12 lg:p-14">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-wider">
                <span className="border border-navy/20 bg-white px-2.5 py-1 font-bold text-navy">
                  CR 5900143144
                </span>
                <span className="border border-steel/30 bg-steel-soft px-2.5 py-1 font-semibold text-steel">
                  ZATCA VAT Registered
                </span>
                <span className="inline-flex items-center gap-1.5 text-emerald-700 font-semibold">
                  <span className="h-2 w-2 rounded-full bg-emerald-600" />
                  {t({ en: "Available for new RFQs", ar: "متاح لطلبات الأسعار الجديدة" })}
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-navy leading-[1.08]">
                {t({
                  en: "Have a project that demands dependable execution?",
                  ar: "هل لديك مشروع يتطلب تنفيذاً موثوقاً والتزاماً بالسلامة؟",
                })}
              </h2>
              <p className="max-w-2xl text-sm sm:text-base text-ink-muted leading-relaxed">
                {t({
                  en: "Submit an RFQ for civil, E&I, PEB fabrication, equipment rental, or TUV/Aramco manpower scopes — or inspect our verified capability credentials and company profile.",
                  ar: "أرسل طلب عرض سعر لأعمال المدني أو الكهرباء والأجهزة أو تصنيع PEB أو تأجير المعدات أو القوى العاملة المعتمدة، أو استعرض بيانات التأهيل الرسمية.",
                })}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-2 bg-crimson px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
                >
                  {t({ en: "Submit RFQ", ar: "تقديم طلب عرض سعر" })}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={openCapabilityModal}
                  className="inline-flex items-center gap-2 border border-navy bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-navy hover:bg-navy hover:text-white transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  {t({ en: "Capability Statement", ar: "بيان القدرات والسجلات" })}
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid gap-px border border-stone-line bg-stone-line sm:grid-cols-2">
              <a
                href={`tel:+${COMPANY.phoneRaw}`}
                className="bg-white p-5 hover:bg-stone transition-colors"
              >
                <Phone className="h-4 w-4 text-steel mb-2" />
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {t({ en: "Direct Phone", ar: "هاتف مباشر" })}
                </div>
                <div className="mt-1 text-sm font-bold text-navy" dir="ltr">
                  {COMPANY.phoneDisplay}
                </div>
              </a>

              <a
                href={`mailto:${COMPANY.email}`}
                className="bg-white p-5 hover:bg-stone transition-colors"
              >
                <Mail className="h-4 w-4 text-steel mb-2" />
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {t({ en: "Email", ar: "البريد الإلكتروني" })}
                </div>
                <div className="mt-1 text-xs font-bold text-navy break-all">{COMPANY.email}</div>
              </a>

              <a
                href={COMPANY.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white p-5 hover:bg-stone transition-colors"
              >
                <MapPin className="h-4 w-4 text-steel mb-2" />
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {t({ en: "Head Office", ar: "المقر الرئيسي" })}
                </div>
                <div className="mt-1 text-sm font-bold text-navy">
                  {t({ en: "Al Dana, Al Jubail 35514", ar: "حي الدانة، الجبيل 35514" })}
                </div>
              </a>

              <div className="bg-white p-5">
                <MapPin className="h-4 w-4 text-steel mb-2" />
                <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  {t({ en: "Regional Branch & Reach", ar: "الفرع والنطاق الميداني" })}
                </div>
                <div className="mt-1 text-sm font-bold text-navy">
                  {t({ en: "Baysh–Jizan & KSA-Wide", ar: "بيش–جازان وكافة المملكة" })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

