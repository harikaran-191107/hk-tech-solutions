"use client";

import React, { useState } from "react";
import { COMPANY_INFO, SERVICES, getWhatsAppUrl } from "@/data/siteData";
import { MessageCircle, Mail, MapPin } from "lucide-react";

export default function ContactPage() {
  const [selectedService, setSelectedService] = useState(SERVICES[0].title);
  const [notes, setNotes] = useState("");

  const customMessage = `Hello HK TECH SOLUTIONS, I would like to enquire about *${selectedService}*.${
    notes.trim() ? `\n\nProject Details: ${notes.trim()}` : ""
  }`;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-cyan-500">
          Get in Touch
        </span>
        <h1 className="mt-2 text-4xl font-extrabold text-slate-900 dark:text-white">
          Contact Us (WhatsApp Only)
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          We handle all project enquiries directly via WhatsApp for fast, personal communication.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Service-Specific WhatsApp Launcher */}
        <div className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/20 space-y-5">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Start a Service-Specific Enquiry
          </h2>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Select Service
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-400"
            >
              {SERVICES.map((s) => (
                <option key={s.slug} value={s.title}>
                  {s.title}
                </option>
              ))}
              <option value="Student Special Package">Student Special Package</option>
              <option value="Startup Launch Package">Startup Launch Package</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              Brief Project Notes (Optional)
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tell us a little about your timeline or requirements..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-navy-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <a
            href={getWhatsAppUrl(customMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700 transition-colors"
          >
            <MessageCircle className="w-5 h-5" />
            Send Enquiry on WhatsApp
          </a>
        </div>

        {/* Direct Info */}
        <div className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Direct Contact Details
          </h2>
          <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex items-start gap-3">
              <MessageCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">WhatsApp</div>
                <div>{COMPANY_INFO.whatsappDisplay}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-cyan-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">Email</div>
                <div>{COMPANY_INFO.email}</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold text-slate-900 dark:text-white">Location</div>
                <div>{COMPANY_INFO.location}</div>
              </div>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400 space-y-1">
            <p>• Free limited-time consultation</p>
            <p>• UPI payments only with PDF invoices</p>
            <p>• Final delivery via WhatsApp & Google Drive</p>
          </div>
        </div>
      </div>
    </div>
  );
}
