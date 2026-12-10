"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight, Phone } from "lucide-react";
import { COMPANY } from "@/data/company";
import { SERVICE_PILLARS } from "@/data/services";
import { useLanguage } from "@/lib/i18n";

export function Navbar() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [reqOpen, setReqOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-line bg-white/95 backdrop-blur-md">
      <div className="container-wide flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/images/alnasr-logo.png"
            alt="AL NASR General Contracting"
            className="h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
          />
          {lang === "ar" && (
            <div className="hidden sm:block leading-tight">
              <div className="font-display text-sm font-extrabold tracking-tight text-navy">
                {t(COMPANY.brandName)}
              </div>
              <div className="font-mono text-[10px] font-semibold text-crimson">
                {t(COMPANY.subTitle)}
              </div>
            </div>
          )}
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          <Link
            href="/"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/") ? "text-navy font-semibold" : "text-ink-muted hover:text-navy"
            }`}
          >
            {t({ en: "Home", ar: "الرئيسية" })}
          </Link>
          <Link
            href="/about"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/about") ? "text-navy font-semibold" : "text-ink-muted hover:text-navy"
            }`}
          >
            {t({ en: "About", ar: "عن الشركة" })}
          </Link>
          <Link
            href="/projects"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/projects") ? "text-navy font-semibold" : "text-ink-muted hover:text-navy"
            }`}
          >
            {t({ en: "Projects", ar: "المشاريع" })}
          </Link>

          {/* Services Mega Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link
              href="/services"
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/services") || isActive("/capabilities")
                  ? "text-navy font-semibold"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              {t({ en: "Services", ar: "الخدمات" })}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {servicesOpen && (
              <div className="absolute start-0 top-full w-[540px] border border-stone-line bg-white p-4 shadow-xl">
                <div className="mb-3 flex items-center justify-between border-b border-stone-line pb-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                    {t({ en: "6 Core Divisions · 17 Major Services", ar: "6 قطاعات رئيسية · 17 خدمة متخصصة" })}
                  </span>
                  <Link
                    href="/capabilities"
                    className="text-xs font-semibold text-steel hover:underline"
                    onClick={() => setServicesOpen(false)}
                  >
                    {t({ en: "Capabilities →", ar: "القدرات ←" })}
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {SERVICE_PILLARS.map((svc) => (
                    <Link
                      key={svc.slug}
                      href={`/services/${svc.slug}`}
                      onClick={() => setServicesOpen(false)}
                      className="group border border-transparent p-2.5 hover:border-stone-line hover:bg-stone transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[11px] text-steel">{svc.code}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                      <div className="mt-1 text-xs font-bold text-navy">{t(svc.title)}</div>
                      <div className="mt-0.5 line-clamp-2 text-[11px] text-ink-muted">
                        {t(svc.shortDesc)}
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-3 border-t border-stone-line pt-2.5 flex items-center justify-between">
                  <Link
                    href="/services"
                    onClick={() => setServicesOpen(false)}
                    className="text-xs font-semibold text-navy hover:text-crimson"
                  >
                    {t({ en: "Explore Full 17-Service Directory →", ar: "استعرض دليل الـ 17 خدمة بالكامل ←" })}
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Requirements & Careers Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setReqOpen(true)}
            onMouseLeave={() => setReqOpen(false)}
          >
            <Link
              href="/requirements"
              className={`inline-flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors ${
                isActive("/requirements") || isActive("/careers")
                  ? "text-navy font-semibold"
                  : "text-ink-muted hover:text-navy"
              }`}
            >
              {t({ en: "Requirements", ar: "الوظائف والاحتياجات" })}
              <ChevronDown className="h-3.5 w-3.5" />
            </Link>
            {reqOpen && (
              <div className="absolute start-0 top-full w-72 border border-stone-line bg-white p-2 shadow-xl">
                <Link
                  href="/requirements"
                  onClick={() => setReqOpen(false)}
                  className="block p-3 hover:bg-stone transition-colors"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-navy">
                    <span className="h-2 w-2 rounded-full bg-crimson" />
                    {t({ en: "Urgent Manpower Requirements", ar: "احتياجات القوى العاملة العاجلة" })}
                  </div>
                  <p className="mt-1 text-[11px] text-ink-muted">
                    {t({ en: "Open site trades & immediate WhatsApp mobilization", ar: "شواغر ميدانية فورية وتوظيف مباشر" })}
                  </p>
                </Link>
                <Link
                  href="/careers"
                  onClick={() => setReqOpen(false)}
                  className="block p-3 hover:bg-stone transition-colors border-t border-stone-line"
                >
                  <div className="text-xs font-bold text-navy">
                    {t({ en: "Careers & Staff Openings", ar: "الوظائف الهندسية والإدارية" })}
                  </div>
                  <p className="mt-1 text-[11px] text-ink-muted">
                    {t({ en: "Join engineers, QC, safety & site leadership teams", ar: "انضم لفرق الهندسة والجودة والسلامة" })}
                  </p>
                </Link>
              </div>
            )}
          </div>

          <Link
            href="/insights"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/insights") || isActive("/blog") || isActive("/events")
                ? "text-navy font-semibold"
                : "text-ink-muted hover:text-navy"
            }`}
          >
            {t({ en: "Blog & Events", ar: "الأخبار والفعاليات" })}
          </Link>
          <Link
            href="/contact"
            className={`px-3 py-2 text-sm font-medium transition-colors ${
              isActive("/contact") ? "text-navy font-semibold" : "text-ink-muted hover:text-navy"
            }`}
          >
            {t({ en: "Contact", ar: "تواصل معنا" })}
          </Link>
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <div className="inline-flex border border-stone-line bg-stone p-0.5 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 transition-colors ${
                lang === "en" ? "bg-navy text-white" : "text-ink-muted hover:text-navy"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("ar")}
              className={`px-2.5 py-1 transition-colors ${
                lang === "ar" ? "bg-navy text-white" : "text-ink-muted hover:text-navy"
              }`}
            >
              ع
            </button>
          </div>

          <Link
            href="/rfq"
            className="hidden sm:inline-flex items-center gap-2 bg-crimson px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-crimson-dark transition-colors"
          >
            {t({ en: "Request RFQ", ar: "طلب عرض سعر" })}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open menu"
            className="lg:hidden border border-stone-line p-2 text-navy hover:bg-stone"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-stone-line bg-white px-5 py-6 space-y-4">
          <div className="grid gap-1">
            {[
              { href: "/", label: { en: "Home", ar: "الرئيسية" } },
              { href: "/about", label: { en: "About Us", ar: "عن المؤسسة" } },
              { href: "/capabilities", label: { en: "Capabilities", ar: "القدرات الهندسية" } },
              { href: "/services", label: { en: "All Services (17 Divisions)", ar: "جميع الخدمات (17 قسماً)" } },
              { href: "/projects", label: { en: "Projects", ar: "المشاريع" } },
              { href: "/requirements", label: { en: "Urgent Requirements", ar: "الاحتياجات العاجلة" } },
              { href: "/careers", label: { en: "Careers", ar: "الوظائف" } },
              { href: "/insights", label: { en: "Blog & Events", ar: "المقالات والفعاليات" } },
              { href: "/complain", label: { en: "Submit a Complaint", ar: "تقديم شكوى" } },
              { href: "/contact", label: { en: "Contact Us", ar: "اتصل بنا" } },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-stone-line/60 py-2.5 text-sm font-semibold text-navy hover:text-crimson"
              >
                {t(item.label)}
              </Link>
            ))}
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <Link
              href="/rfq"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 bg-crimson px-4 py-3 text-xs font-bold uppercase tracking-wider text-white"
            >
              {t({ en: "Request RFQ", ar: "طلب عرض سعر (RFQ)" })}
            </Link>
            <a
              href={`tel:+${COMPANY.phoneRaw}`}
              className="flex items-center justify-center gap-2 border border-stone-line px-4 py-2.5 text-xs font-semibold text-navy"
              dir="ltr"
            >
              <Phone className="h-3.5 w-3.5" />
              {COMPANY.phoneDisplay}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

