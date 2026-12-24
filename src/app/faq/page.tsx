import React from "react";
import { FAQS, getWhatsAppUrl } from "@/data/siteData";
import { MessageCircle } from "lucide-react";

export const metadata = {
  title: "FAQ",
  description: "Frequently asked questions about HK TECH SOLUTIONS.",
};

export default function FAQPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Help Center
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="space-y-4">
        {FAQS.map((item) => (
          <div
            key={item.q}
            className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-2"
          >
            <h2 className="font-bold text-slate-900 dark:text-white">{item.q}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.a}
            </p>
          </div>
        ))}
      </div>

      <div className="text-center pt-4">
        <a
          href={getWhatsAppUrl("Hello HK TECH SOLUTIONS, I have a question.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700"
        >
          <MessageCircle className="w-4 h-4" />
          Ask Us on WhatsApp
        </a>
      </div>
    </div>
  );
}
