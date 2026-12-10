import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { EVENTS } from "@/data/insights";
import { EventDetailClient } from "@/components/EventDetailClient";

export function generateStaticParams() {
  return EVENTS.map((e) => ({ slug: e.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const ev = EVENTS.find((e) => e.slug === params.slug);
  if (!ev) return { title: "Event Not Found — AL NASR" };
  return { title: `${ev.title.en} — AL NASR Events`, description: ev.summary.en };
}

export default function EventDetailPage({ params }: { params: { slug: string } }) {
  const ev = EVENTS.find((e) => e.slug === params.slug);
  if (!ev) notFound();
  return <EventDetailClient event={ev} />;
}

