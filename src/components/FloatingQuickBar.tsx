"use client";

import React, { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { COMPANY } from "@/data/company";
import { useLanguage } from "@/lib/i18n";

export function FloatingQuickBar() {
  const [showTop, setShowTop] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 end-5 z-30 flex items-center gap-2 no-print">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center border border-stone-line bg-white text-navy shadow-lg hover:bg-stone transition-colors"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      <a
        href={`${COMPANY.whatsappUrl}?text=${encodeURIComponent(
          "Hello AL NASR General Contracting, I would like to discuss a project scope / RFQ."
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-11 items-center gap-2 border border-emerald-700 bg-emerald-700 px-4 text-xs font-bold text-white shadow-lg hover:bg-emerald-800 transition-colors"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">
          {t({ en: "WhatsApp Desk", ar: "واتساب المباشر" })}
        </span>
      </a>
    </div>
  );
}

