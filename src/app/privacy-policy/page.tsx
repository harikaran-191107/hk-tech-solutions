import React from "react";
import { COMPANY_INFO } from "@/data/siteData";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for HK TECH SOLUTIONS.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-6">
      <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white">
        Privacy Policy
      </h1>
      <p className="text-sm text-slate-500">
        Effective Date: 2026 • {COMPANY_INFO.name}
      </p>
      <div className="space-y-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
        <p>
          {COMPANY_INFO.name} respects your privacy. This website does not require user accounts, customer logins, or admin dashboards, and we do not collect personal data through web forms.
        </p>
        <p>
          All project enquiries are conducted directly via WhatsApp. Any project details, files, or contact information you share on WhatsApp are used solely to prepare your quotation, deliver your project via WhatsApp and Google Drive, and issue PDF invoices.
        </p>
        <p>
          We do not sell or rent your information to third parties. For questions, please contact us on WhatsApp at {COMPANY_INFO.whatsappDisplay}.
        </p>
      </div>
    </div>
  );
}
