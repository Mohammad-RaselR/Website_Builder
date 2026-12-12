"use client";

import React, { useEffect, useState } from "react";
import { X, Printer, Download, ShieldCheck, Building2, CheckCircle2 } from "lucide-react";
import { COMPANY } from "@/data/company";
import { ALL_MAJOR_SERVICES } from "@/data/services";
import { useLanguage } from "@/lib/i18n";

export function openCapabilityModal() {
  window.dispatchEvent(new CustomEvent("open-capability-modal"));
}

export function CapabilityModal() {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handler = () => setOpen(true);
    window.addEventListener("open-capability-modal", handler);
    return () => window.removeEventListener("open-capability-modal", handler);
  }, []);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cap-modal-title"
    >
      <div className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-stone-line bg-white shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-stone-line bg-white px-6 py-4">
          <div className="flex items-center gap-3">
            <img src="/images/alnasr-logo.png" alt="AL NASR" className="h-12 w-auto object-contain" />
            <div>
              <h2 id="cap-modal-title" className="text-base font-bold text-navy">
                {t({ en: "Corporate Capability Statement & Credentials", ar: "بيان القدرات المؤسسية والاعتمادات الرسمية" })}
              </h2>
              <p className="text-xs text-ink-muted">{t(COMPANY.legalName)}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-stone-line px-3 py-1.5 text-xs font-semibold text-navy hover:bg-stone transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              {t({ en: "Print", ar: "طباعة" })}
            </button>
            <a
              href="/company-profile.pdf"
              download="AL-NASR-General-Contracting-Profile.pdf"
              className="inline-flex items-center gap-1.5 bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-mid transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              {t({ en: "Full PDF (31 Pages)", ar: "تنزيل الملف الكامل PDF" })}
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="ml-2 p-1.5 text-ink-muted hover:text-navy"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          <div className="grid gap-6 border border-stone-line bg-stone-warm p-5 sm:grid-cols-3">
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle">
                {t({ en: "Head Office", ar: "المقر الرئيسي" })}
              </div>
              <div className="mt-1 text-sm font-semibold text-navy">{t(COMPANY.address)}</div>
              <div className="mt-1 text-[11px] text-ink-muted">
                {t({ en: "Branch:", ar: "الفرع:" })} {t(COMPANY.branchAddress)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle">
                {t({ en: "Commercial Contact", ar: "التواصل التجاري" })}
              </div>
              <div className="mt-1 text-sm font-semibold text-navy" dir="ltr">
                {COMPANY.phoneDisplay}
              </div>
              <div className="text-xs text-ink-muted">{COMPANY.email}</div>
            </div>
            <div>
              <div className="text-[11px] font-mono uppercase tracking-wider text-ink-subtle">
                {t({ en: "Safety Track Record", ar: "سجل السلامة المهنية" })}
              </div>
              <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-crimson">
                <ShieldCheck className="h-4 w-4" />
                {t({ en: "8+ Years · Zero Fatalities", ar: "+8 سنوات · صفر وفيات" })}
              </div>
              <div className="text-xs text-ink-muted">
                {t({ en: "Client Safety & QC Award Honoree", ar: "حائزة على جوائز السلامة والجودة" })}
              </div>
            </div>
          </div>

          <div>
            <h3 className="mb-3 flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-steel">
              <Building2 className="h-4 w-4" />
              {t({ en: "Official Saudi Commercial & Tax Registrations", ar: "السجلات والتراخيص الرسمية السعودية" })}
            </h3>
            <div className="grid gap-px border border-stone-line bg-stone-line sm:grid-cols-2 lg:grid-cols-3">
              {COMPANY.registrations.map((reg) => (
                <div key={reg.code} className="bg-white p-4">
                  <div className="text-[11px] font-mono text-ink-subtle">{t(reg.title)}</div>
                  <div className="mt-1 font-mono text-base font-bold text-navy" dir="ltr">
                    {reg.number}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">{t(reg.authority)}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-3 text-xs font-mono uppercase tracking-widest text-steel">
              {t({ en: "17 Major Contracting, Manpower, Equipment & Supply Divisions", ar: "17 قسماً متخصصاً في المقاولات والقوى العاملة والمعدات والتوريد" })}
            </h3>
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {ALL_MAJOR_SERVICES.map((svc) => (
                <div key={svc.id} className="flex items-start gap-2 border border-stone-line px-3 py-2 text-xs">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-steel" />
                  <div>
                    <span className="font-mono text-[10px] text-ink-subtle">{svc.number} · </span>
                    <span className="font-semibold text-navy">{t(svc.title)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

