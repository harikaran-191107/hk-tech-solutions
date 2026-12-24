import React from "react";
import { PACKAGES, COMPANY_INFO, getWhatsAppUrl } from "@/data/siteData";
import { CheckCircle2, MessageCircle, Info } from "lucide-react";

export const metadata = {
  title: "Pricing & Packages",
  description: "Student-special, startup, and custom packages at HK TECH SOLUTIONS.",
};

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Transparent Quotations
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Packages & Pricing
        </h1>
        <p className="text-slate-600 dark:text-slate-300">
          Every project is quoted fairly on WhatsApp based on your exact requirements. Special rates available for students and startups.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {PACKAGES.map((pkg) => (
          <div
            key={pkg.name}
            className={`p-7 rounded-2xl border flex flex-col justify-between ${
              pkg.highlight
                ? "bg-gradient-to-b from-navy-900 to-navy-950 text-white border-cyan-400 shadow-xl shadow-cyan-500/10"
                : "bg-white dark:bg-navy-900 border-slate-200 dark:border-cyan-500/15"
            }`}
          >
            <div>
              <span
                className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                  pkg.highlight
                    ? "bg-cyan-500/20 text-cyan-300"
                    : "bg-blue-500/10 text-blue-600 dark:text-cyan-400"
                }`}
              >
                {pkg.badge}
              </span>
              <h2 className="mt-4 text-2xl font-bold">{pkg.name}</h2>
              <p
                className={`mt-2 text-sm ${
                  pkg.highlight ? "text-slate-300" : "text-slate-600 dark:text-slate-400"
                }`}
              >
                {pkg.description}
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={getWhatsAppUrl(pkg.whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold text-sm hover:opacity-95 transition-opacity"
            >
              <MessageCircle className="w-4 h-4" />
              Get WhatsApp Quote
            </a>
          </div>
        ))}
      </div>

      {/* Payment Policy Box */}
      <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/20 space-y-3">
        <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
          <Info className="w-5 h-5 text-cyan-500" />
          <h3>Payment & Invoicing Policy</h3>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          <strong>UPI Payments Only:</strong> We accept {COMPANY_INFO.upiApps.join(", ")}. Official PDF invoices are provided for every payment.
        </p>
        <p className="text-sm text-amber-600 dark:text-amber-400">
          {COMPANY_INFO.paymentNote}
        </p>
      </div>
    </div>
  );
}
