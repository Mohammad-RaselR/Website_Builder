import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ARTICLES } from "@/data/insights";
import { ArticleDetailClient } from "@/components/ArticleDetailClient";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const art = ARTICLES.find((a) => a.slug === params.slug);
  if (!art) return { title: "Article Not Found — AL NASR" };
  return { title: `${art.title.en} — AL NASR Insights`, description: art.excerpt.en };
}

export default function ArticleDetailPage({ params }: { params: { slug: string } }) {
  const art = ARTICLES.find((a) => a.slug === params.slug);
  if (!art) notFound();
  return <ArticleDetailClient article={art} />;
}

