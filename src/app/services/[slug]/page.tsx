import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SERVICE_PILLARS } from "@/data/services";
import { ServiceDetailClient } from "@/components/ServiceDetailClient";

export function generateStaticParams() {
  return SERVICE_PILLARS.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const pillar = SERVICE_PILLARS.find((s) => s.slug === params.slug);
  if (!pillar) return { title: "Service Not Found — AL NASR" };
  return {
    title: `${pillar.title.en} — AL NASR General Contracting`,
    description: pillar.shortDesc.en,
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const pillar = SERVICE_PILLARS.find((s) => s.slug === params.slug);
  if (!pillar) notFound();
  return <ServiceDetailClient pillar={pillar} />;
}

