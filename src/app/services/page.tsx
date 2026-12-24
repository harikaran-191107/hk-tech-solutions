import React from "react";
import Link from "next/link";
import { SERVICES, getWhatsAppUrl } from "@/data/siteData";

export const metadata = {
  title: "Our Services",
  description: "Explore all 12 digital services offered by HK TECH SOLUTIONS.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="max-w-2xl">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          What We Do
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Our 12 Digital Services
        </h1>
        <p className="mt-3 text-slate-600 dark:text-slate-300">
          From full-stack websites and Android apps to SEO and creative design. Click any service for full details or request a WhatsApp quotation.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service) => (
          <div
            key={service.slug}
            className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 flex flex-col justify-between hover:border-cyan-400/50 transition-colors"
          >
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                {service.category}
              </span>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {service.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {service.shortDesc}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <Link
                href={`/services/${service.slug}`}
                className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
              >
                View Details →
              </Link>
              <a
                href={getWhatsAppUrl(service.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20"
              >
                WhatsApp Quote
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
