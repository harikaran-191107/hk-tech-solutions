import React from "react";
import { PROCESS_STEPS, getWhatsAppUrl } from "@/data/siteData";
import { MessageCircle } from "lucide-react";

export const metadata = {
  title: "Our Process",
  description: "How HK TECH SOLUTIONS works from WhatsApp enquiry to Google Drive delivery.",
};

export default function ProcessPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Workflow
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Our Working Process
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Simple, transparent, and fast — no customer login or admin dashboard required.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROCESS_STEPS.map((p) => (
          <div
            key={p.step}
            className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15"
          >
            <span className="text-3xl font-black text-blue-600/30 dark:text-cyan-400/30">
              {p.step}
            </span>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
              {p.title}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {p.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          Start Step 01 on WhatsApp
        </a>
      </div>
    </div>
  );
}
