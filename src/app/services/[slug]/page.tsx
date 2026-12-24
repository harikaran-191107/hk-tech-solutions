import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SERVICES, getWhatsAppUrl } from "@/data/siteData";
import { CheckCircle2, MessageCircle, ArrowLeft, Clock } from "lucide-react";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.shortDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <Link
        href="/services"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-cyan-400 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Services
      </Link>

      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          {service.category}
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          {service.title}
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {service.fullDesc}
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white">Key Features</h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {service.features.map((f) => (
              <li key={f} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-4">
          <h2 className="font-bold text-slate-900 dark:text-white">Deliverables & Timeline</h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
            {service.deliverables.map((d) => (
              <li key={d} className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Clock className="w-4 h-4 text-cyan-500" />
            <span>Estimated Timeline: {service.timeline}</span>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-800 border border-cyan-500/30 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg">Ready to get started?</h3>
          <p className="text-sm text-slate-300">
            Get a custom WhatsApp quotation & free limited-time consultation.
          </p>
        </div>
        <a
          href={getWhatsAppUrl(service.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 text-white font-bold text-sm hover:bg-emerald-600 transition-colors shrink-0"
        >
          <MessageCircle className="w-4 h-4" />
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}
