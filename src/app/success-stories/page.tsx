import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Customer Success Stories",
  description: "Real-world digital transformation stories from HK TECH SOLUTIONS clients.",
};

export default function SuccessStoriesPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Case Studies
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Customer Success Stories
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          Detailed case studies will be published here as client projects are completed.
        </p>
      </div>

      <div className="p-8 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-4">
        <span className="text-xs font-semibold text-cyan-500 uppercase">
          Placeholder Case Study
        </span>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Startup Digital Launch Story
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          [Placeholder: This section will highlight how HK TECH SOLUTIONS helped a startup or student project go from an initial WhatsApp consultation to a live website, logo, and social media launch.]
        </p>
        <Link
          href="/contact"
          className="inline-block text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
        >
          Start Your Success Story →
        </Link>
      </div>
    </div>
  );
}
