"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Check, Share2 } from "lucide-react";
import { ARTICLES, type BlogArticle } from "@/data/insights";
import { useLanguage } from "@/lib/i18n";
import { NewsletterBox } from "@/components/NewsletterBox";

export function ArticleDetailClient({ article }: { article: BlogArticle }) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);
  const more = ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  const copyLink = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // ignore
    }
  };

  return (
    <div>
      <section className="bg-navy-deep py-14 lg:py-20 text-white border-b border-navy-border">
        <div className="container-wide max-w-4xl space-y-5">
          <Link href="/blog" className="inline-flex items-center gap-2 font-mono text-xs text-sky-300 hover:text-white">
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ en: "All Articles", ar: "جميع المقالات" })}
          </Link>
          <div className="font-mono text-xs text-steel font-bold">
            {article.category} · {article.date} · {article.readTime}
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold leading-tight">
            {t(article.title)}
          </h1>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-xs">
            <div>
              <div className="font-bold text-white">{t(article.author)}</div>
              <div className="text-slate-300">{t(article.authorRole)}</div>
            </div>
            <button
              type="button"
              onClick={copyLink}
              className="inline-flex items-center gap-2 border border-white/25 px-4 py-2 text-xs font-semibold hover:bg-white hover:text-navy transition-colors"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
              {copied ? t({ en: "Link Copied", ar: "تم نسخ الرابط" }) : t({ en: "Share Link", ar: "مشاركة الرابط" })}
            </button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-stone-line">
        <div className="container-wide max-w-4xl space-y-8">
          <div className="border border-stone-line p-2 bg-stone-warm">
            <img src={article.image} alt={t(article.title)} className="aspect-[16/9] w-full object-cover" />
          </div>
          <div className="space-y-5 text-base leading-relaxed text-ink">
            <p className="text-lg font-semibold text-navy">{t(article.excerpt)}</p>
            {article.body.map((para, i) => (
              <p key={i} className="text-ink-muted leading-relaxed">
                {t(para)}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-stone-warm border-b border-stone-line">
        <div className="container-wide space-y-6">
          <h2 className="font-display text-2xl font-bold text-navy">
            {t({ en: "More from Insights", ar: "المزيد من التقارير" })}
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {more.map((m) => (
              <Link key={m.slug} href={`/blog/${m.slug}`} className="border border-stone-line bg-white p-5 hover:border-navy transition-colors">
                <div className="font-mono text-[11px] text-steel">{m.category} · {m.date}</div>
                <div className="mt-2 font-display text-base font-bold text-navy">{t(m.title)}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <NewsletterBox />
    </div>
  );
}

