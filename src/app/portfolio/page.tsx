import React from "react";
import { PORTFOLIO_ITEMS, getWhatsAppUrl } from "@/data/siteData";
import { MessageCircle } from "lucide-react";

export const metadata = {
  title: "Portfolio",
  description: "Explore sample work and project showcases by HK TECH SOLUTIONS.",
};

export default function PortfolioPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Our Work
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Portfolio
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Sample showcases below. Actual client projects will be added as they are completed and approved for display.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PORTFOLIO_ITEMS.map((item) => (
          <div
            key={item.title}
            className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 flex flex-col justify-between"
          >
            <div>
              <span className="text-xs font-semibold text-cyan-500">
                {item.category}
              </span>
              <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                {item.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {item.desc}
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {item.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-cyan-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Want to see a free limited sample for your specific project?
        </p>
        <a
          href={getWhatsAppUrl("Hello HK TECH SOLUTIONS, I would like to request a free limited sample.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700"
        >
          <MessageCircle className="w-4 h-4" />
          Request Sample on WhatsApp
        </a>
      </div>
    </div>
  );
}
