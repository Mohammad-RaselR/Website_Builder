"use client";

import React from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, FileCheck2, Mail, MapPin, Phone, ShieldAlert } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";
import { useLanguage } from "@/lib/i18n";
import { openCapabilityModal } from "./CapabilityModal";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-deep text-white border-t border-navy-border">
      <div className="container-wide py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-white/95 p-1.5 rounded-sm">
                <img
                  src="/images/alnasr-logo.png"
                  alt="AL NASR General Contracting"
                  className="h-10 w-auto object-contain"
                />
              </div>
              <div>
                <div className="font-display text-base font-extrabold tracking-tight text-white">
                  {t(COMPANY.brandName)}
                </div>
                <div className="font-mono text-[10px] tracking-[0.16em] text-steel uppercase">
                  {t(COMPANY.subTitle)}
                </div>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              {t({
                en: "AL NASR Contracting Est. for General & Contracting Ltd. — delivering industrial manpower, heavy equipment rental, civil & E&I contracting, PEB fabrication, and material supply across Saudi Arabia with an 8+ year zero-fatality safety record.",
                ar: "مؤسسة النصر الجديد للمقاولات العامة — شريك صناعي متكامل في القوى العاملة وتأجير المعدات والأعمال المدنية والكهربائية وتصنيع الهياكل وتوريد المواد، بسجل يتجاوز 8 سنوات خالياً من الوفيات.",
              })}
            </p>

            <div className="flex flex-wrap gap-2.5">
              <a
                href="/company-profile.pdf"
                download="AL-NASR-General-Contracting-Profile.pdf"
                className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white hover:bg-white hover:text-navy transition-colors"
              >
                <ArrowDownToLine className="h-3.5 w-3.5" />
                {t({ en: "Download Company Profile (PDF)", ar: "تنزيل الملف التعريفي (PDF)" })}
              </a>

              <button
                type="button"
                onClick={openCapabilityModal}
                className="inline-flex items-center gap-2 border border-steel/40 bg-steel/10 px-4 py-2.5 text-xs font-semibold text-sky-200 hover:bg-steel hover:text-white transition-colors"
              >
                <FileCheck2 className="h-3.5 w-3.5" />
                {t({ en: "Credentials & CR", ar: "السجلات الرسمية" })}
              </button>
            </div>

            <div>
              <Link
                href="/complain"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300 hover:text-white transition-colors"
              >
                <ShieldAlert className="h-3.5 w-3.5 text-crimson" />
                {t({ en: "Worker & Client Complaint Portal (5 Languages)", ar: "بوابة الشكاوى للعملاء والعمال (5 لغات)" })}
              </Link>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8 lg:col-span-4 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-steel mb-4">
                {t({ en: "Company", ar: "المؤسسة" })}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                {[
                  { href: "/about", label: { en: "About Us", ar: "عن المؤسسة" } },
                  { href: "/capabilities", label: { en: "Capabilities", ar: "القدرات الهندسية" } },
                  { href: "/projects", label: { en: "Projects", ar: "المشاريع" } },
                  { href: "/requirements", label: { en: "Urgent Requirements", ar: "الاحتياجات العاجلة" } },
                  { href: "/insights", label: { en: "Blog & Events", ar: "المقالات والفعاليات" } },
                  { href: "/careers", label: { en: "Careers", ar: "الوظائف" } },
                  { href: "/contact", label: { en: "Contact", ar: "اتصل بنا" } },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-steel mb-4">
                {t({ en: "Services", ar: "الخدمات" })}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>
                  <Link href="/services" className="hover:text-white transition-colors font-semibold text-white">
                    {t({ en: "All 17 Services", ar: "جميع الخدمات (17)" })}
                  </Link>
                </li>
                {SERVICE_PILLARS.map((svc) => (
                  <li key={svc.slug}>
                    <Link href={`/services/${svc.slug}`} className="hover:text-white transition-colors">
                      {t(svc.title)}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/rfq" className="text-sky-300 hover:text-white font-semibold transition-colors">
                    {t({ en: "Request RFQ →", ar: "طلب عرض سعر ←" })}
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Contact Column */}
          <div className="border-t border-white/10 pt-8 lg:col-span-4 lg:border-t-0 lg:border-s lg:ps-8 lg:pt-0 space-y-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-steel">
              {t({ en: "Get in Touch", ar: "التواصل والموقع" })}
            </h3>

            <div className="space-y-3 text-sm text-slate-300">
              <div>
                <div className="font-semibold text-white">{t({ en: "Head Office", ar: "المقر الرئيسي" })}</div>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">{t(COMPANY.address)}</p>
                <a
                  href={COMPANY.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-white"
                >
                  <MapPin className="h-3 w-3" />
                  {t({ en: "View map", ar: "عرض الخريطة" })}
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </div>

              <div>
                <div className="font-semibold text-white">{t({ en: "Coverage Corridor", ar: "نطاق التغطية الميدانية" })}</div>
                <p className="mt-0.5 text-xs text-slate-300">{t(COMPANY.serviceCorridor)}</p>
              </div>

              <div className="flex flex-col gap-1.5 pt-1">
                <a
                  href={`tel:+${COMPANY.phoneRaw}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-sky-300"
                  dir="ltr"
                >
                  <Phone className="h-4 w-4 text-steel" />
                  {COMPANY.phoneDisplay}
                </a>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="inline-flex items-center gap-2 text-sm text-slate-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 text-steel" />
                  {COMPANY.email}
                </a>
              </div>

              <div className="border-t border-white/10 pt-3 text-xs text-slate-400">
                <div className="font-mono uppercase tracking-wider text-slate-300 mb-1">
                  {t({ en: "Office hours · KSA · GMT+3", ar: "ساعات العمل · السعودية · GMT+3" })}
                </div>
                <div className="flex justify-between">
                  <span>{t(COMPANY.officeHours.weekdays)}</span>
                  <span className="font-mono text-white" dir="ltr">{COMPANY.officeHours.hours}</span>
                </div>
                <div className="flex justify-between mt-0.5">
                  <span>{t(COMPANY.officeHours.weekend)}</span>
                  <span>{t(COMPANY.officeHours.weekendStatus)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-white/10 bg-[#020A16]">
        <div className="container-wide flex flex-col sm:flex-row items-center justify-between gap-3 py-5 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} {t(COMPANY.legalName)}. {t({ en: "All rights reserved.", ar: "جميع الحقوق محفوظة." })}
          </div>
          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px]">
            <span>CR: 5900143144</span>
            <span>·</span>
            <span>ZATCA VAT: 301334178400003</span>
            <span>·</span>
            <span>GOSI: 641665282</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

