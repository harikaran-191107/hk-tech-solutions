import React from "react";
import Link from "next/link";
import { Home, MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/data/siteData";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center space-y-6">
      <div className="text-7xl sm:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-400">
        404
      </div>
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
        Page Not Found
      </h1>
      <p className="text-slate-600 dark:text-slate-400 max-w-md text-sm">
        The page you are looking for does not exist or has been moved. Let&apos;s get you back on track.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold text-sm hover:bg-blue-700 transition-colors"
        >
          <Home className="w-4 h-4" />
          Back to Home
        </Link>
        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white font-semibold text-sm hover:border-cyan-400 transition-colors"
        >
          <MessageCircle className="w-4 h-4 text-emerald-500" />
          WhatsApp Support
        </a>
      </div>
    </div>
  );
}
