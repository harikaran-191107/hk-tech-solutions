import React from "react";
import { TESTIMONIALS } from "@/data/siteData";
import { Award } from "lucide-react";

export const metadata = {
  title: "Testimonials",
  description: "Client testimonials for HK TECH SOLUTIONS.",
};

export default function TestimonialsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Feedback
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Client Testimonials
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          We only publish genuine customer testimonials. Placeholder cards are shown below until verified client reviews are added.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t, i) => (
          <div
            key={i}
            className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15"
          >
            <Award className="w-6 h-6 text-cyan-500 mb-3" />
            <p className="text-sm text-slate-600 dark:text-slate-300 italic">
              &ldquo;{t.quote}&rdquo;
            </p>
            <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              <div className="font-bold text-sm text-slate-900 dark:text-white">
                {t.name}
              </div>
              <div className="text-xs text-slate-500">{t.role}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
