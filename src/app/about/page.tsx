import React from "react";
import Link from "next/link";
import { COMPANY_INFO, getWhatsAppUrl } from "@/data/siteData";
import { CheckCircle2, MessageCircle } from "lucide-react";

export const metadata = {
  title: "About Us",
  description: "Learn about HK TECH SOLUTIONS, our mission, and how we deliver modern digital services.",
};

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div className="space-y-4">
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          About Us
        </span>
        <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
          Building Digital Products with Clarity & Precision
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
          {COMPANY_INFO.name} ({COMPANY_INFO.tagline}) is a digital services company dedicated to helping businesses, startups, and students bring their ideas to life online.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/20 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">Our Approach</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            We believe in keeping things simple, transparent, and fast. There are no complicated client portals or logins—every project is discussed directly on WhatsApp, reviewed via watermarked previews, and delivered cleanly through WhatsApp and Google Drive.
          </p>
        </div>
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/20 space-y-3">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">What We Stand For</h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
              Free limited-time consultation before you commit
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
              UPI-only payments with official PDF invoices
            </li>
            <li className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0" />
              Dedicated Student & Startup packages
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-wrap gap-4">
        <Link
          href="/company-profile"
          className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors"
        >
          View Company Profile
        </Link>
        <Link
          href="/founder"
          className="px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white font-semibold text-sm hover:border-cyan-400 transition-colors"
        >
          Meet the Founder
        </Link>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp Us
        </a>
      </div>
    </div>
  );
}
