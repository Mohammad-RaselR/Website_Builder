"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ARTICLES, type BlogArticle } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { FaqAccordion } from "@/components/FaqAccordion";
import { NewsletterBox } from "@/components/NewsletterBox";

type Cat = "All" | BlogArticle["category"];

export default function BlogPage() {
  const { t } = useLanguage();
  const [cat, setCat] = useState<Cat>("All");

  const categories: Cat[] = ["All", "Safety", "Case Study", "Civil & Infra", "Operations"];
  const filtered = ARTICLES.filter((a) => cat === "All" || a.category === cat);

  const blogFaqs = [
    {
      q: { en: "How often are new field notes and case studies published?", ar: "ما وتيرة نشر المقالات والدراسات الميدانية الجديدة؟" },
      a: { en: "New technical notes, EHS updates, and project delivery briefs are published regularly as site milestones clear review.", ar: "تنشر المقالات والدراسات وتحديثات السلامة بشكل دوري فور اعتمادها للنشر." },
    },
    {
      q: { en: "Can we share articles with our procurement or project team?", ar: "هل يمكننا مشاركة المقالات مع فريق المشتريات والمشاريع لدينا؟" },
      a: { en: "Yes. Every article page includes a quick share link button for sharing with engineering and vendor evaluation teams.", ar: "نعم، تحتوي كل مقالة على زر نسخ الرابط لسهولة مشاركته مع فرق الهندسة والمشتريات." },
    },
  ];

  return (
    <div>
      <section className="bg-navy-deep py-16 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide space-y-5">
          <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
            <Link href="/" className="hover:text-white">{t({ en: "Home", ar: "الرئيسية" })}</Link>
            <span>/</span>
            <Link href="/insights" className="hover:text-white">{t({ en: "Insights", ar: "المقالات" })}</Link>
            <span>/</span>
            <span className="text-sky-300">{t({ en: "Articles", ar: "المقالات" })}</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight">
            {t({ en: "Insights from the industrial frontline.", ar: "رؤى وتجارب من الميدان الصناعي." })}
          </h1>
        </div>
      </section>

      <section id="latest" className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCat(c)}
                className={`px-4 py-2 text-xs font-bold border transition-colors ${
                  cat === c
                    ? "border-navy bg-navy text-white"
                    : "border-stone-line bg-white text-ink-muted hover:text-navy"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((art) => (
              <Link
                key={art.slug}
                href={`/blog/${art.slug}`}
                className="group border border-stone-line bg-white hover:border-navy transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden">
                  <img src={art.image} alt={t(art.title)} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-7 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="font-mono text-xs text-steel font-bold">
                      {art.category} · {art.date} · {art.readTime}
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-bold text-navy group-hover:text-crimson">
                      {t(art.title)}
                    </h2>
                    <p className="mt-2 text-sm text-ink-muted leading-relaxed">{t(art.excerpt)}</p>
                  </div>
                  <div className="pt-3 border-t border-stone-line text-xs font-semibold text-navy">
                    {t(art.author)} · {t(art.authorRole)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FaqAccordion
        items={blogFaqs}
        eyebrow={{ en: "Article Help", ar: "إرشادات القراءة" }}
        title={{ en: "Before you dive in.", ar: "معلومات تهم القارئ." }}
        subtitle={{ en: "Answers for procurement and engineering teams following AL NASR updates.", ar: "إجابات سريعة لفرق الهندسة والمشتريات." }}
      />
      <NewsletterBox />
    </div>
  );
}

