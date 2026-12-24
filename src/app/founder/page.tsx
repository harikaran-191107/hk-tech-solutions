import React from "react";
import { User, Quote, Compass, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteData";

export const metadata = {
  title: "Founder Profile",
  description: "Founder Profile of HK TECH SOLUTIONS.",
};

export default function FounderPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Leadership
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Founder Profile
        </h1>
        <p className="mt-2 text-sm text-amber-600 dark:text-amber-400">
          Note: Editable placeholders are shown below until actual founder details and photograph are provided.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-8 items-start">
        {/* Founder Photograph Placeholder */}
        <div className="p-6 rounded-2xl bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/20 flex flex-col items-center text-center space-y-4">
          <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-600/20 to-cyan-500/20 border-2 border-dashed border-cyan-500/50 flex items-center justify-center">
            <User className="w-16 h-16 text-cyan-500/70" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              [Founder Name]
            </h2>
            <p className="text-sm text-blue-600 dark:text-cyan-400 font-medium">
              Founder, HK TECH SOLUTIONS
            </p>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            Photo Placeholder
          </span>
        </div>

        {/* Biography, Vision & Personal Message */}
        <div className="md:col-span-2 space-y-6">
          <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-3">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Professional Biography
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              [Editable Placeholder: Add the founder&apos;s background, technical expertise, education, and journey in building HK TECH SOLUTIONS here. No personal details have been invented.]
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-3">
            <div className="flex items-center gap-2 text-cyan-500 font-bold">
              <Compass className="w-5 h-5" />
              <h3 className="text-lg text-slate-900 dark:text-white">Vision</h3>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              [Editable Placeholder: Describe the long-term vision for HK TECH SOLUTIONS — empowering students, startups, and businesses with accessible, high-quality digital solutions.]
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 border border-cyan-500/30 text-white space-y-3">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Quote className="w-5 h-5" />
              <h3 className="text-lg">Personal Message</h3>
            </div>
            <p className="text-sm text-slate-300 italic leading-relaxed">
              &ldquo;[Editable Placeholder: A personal note from the founder to clients, students, and partners about trust, quality, and innovation.]&rdquo;
            </p>
          </div>

          <a
            href={getWhatsAppUrl("Hello HK TECH SOLUTIONS, I would like to connect with the founder.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 text-white font-semibold text-sm hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Connect on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
