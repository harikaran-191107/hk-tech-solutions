import React from "react";
import { COMPANY_INFO, SERVICES } from "@/data/siteData";

export const metadata = {
  title: "Company Profile",
  description: "Official company profile of HK TECH SOLUTIONS.",
};

export default function CompanyProfilePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Company Profile
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          {COMPANY_INFO.name}
        </h1>
        <p className="mt-2 text-lg font-medium text-blue-600 dark:text-cyan-400">
          {COMPANY_INFO.tagline}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-cyan-500/20 bg-white dark:bg-navy-900">
        <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
          {[
            { label: "Company Name", value: COMPANY_INFO.name },
            { label: "Tagline", value: COMPANY_INFO.tagline },
            { label: "Core Focus", value: "Web, Mobile, SEO & Creative Design Services" },
            { label: "Total Services", value: `${SERVICES.length} Specialized Digital Services` },
            { label: "Enquiry Channel", value: "WhatsApp Only (Direct Consultation)" },
            { label: "Payment Methods", value: "UPI Only (Google Pay, PhonePe, Paytm, BHIM)" },
            { label: "Invoicing", value: "Official PDF Invoices & WhatsApp Quotations" },
            { label: "Delivery", value: "WhatsApp & Google Drive" },
            { label: "Warranty Policy", value: "No post-delivery warranty period (Maintenance plans available)" },
          ].map((row) => (
            <div key={row.label} className="px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-slate-900 dark:text-white">{row.label}</dt>
              <dd className="sm:col-span-2 text-slate-600 dark:text-slate-300">{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
