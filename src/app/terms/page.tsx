import React from "react";
import { COMPANY_INFO } from "@/data/siteData";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for HK TECH SOLUTIONS.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
        Terms & Conditions
      </h1>
      <p className="text-sm text-slate-500">
        {COMPANY_INFO.name} • {COMPANY_INFO.tagline}
      </p>
      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          <strong>1. Quotations & Enquiries:</strong> All project scopes, timelines, and pricing are confirmed via official WhatsApp quotations.
        </p>
        <p>
          <strong>2. Payments:</strong> We accept UPI payments only (Google Pay, PhonePe, Paytm, and other UPI apps). Official PDF invoices are issued for payments. Payment terms (100% upfront or 50% advance + 50% before final delivery) are confirmed in your quotation.
        </p>
        <p>
          <strong>3. Previews & Revisions:</strong> Watermarked previews may be shared during review. Revisions are provided according to the agreed terms in your quotation.
        </p>
        <p>
          <strong>4. Delivery & Warranty:</strong> Final deliverables are sent via WhatsApp and Google Drive. There is no post-delivery warranty period; ongoing support is available via our maintenance services.
        </p>
      </div>
    </div>
  );
}
