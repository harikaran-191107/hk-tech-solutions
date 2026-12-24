"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  ShieldCheck,
  Zap,
  Clock,
  Award,
} from "lucide-react";
import {
  COMPANY_INFO,
  SERVICES,
  PROCESS_STEPS,
  PORTFOLIO_ITEMS,
  TESTIMONIALS,
  MARKETING_OFFERS,
  getWhatsAppUrl,
} from "@/data/siteData";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Selective3DAccent } from "@/components/Selective3DAccent";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function HomePage() {
  return (
    <div className="overflow-hidden">
      {/* 1. Animated Hero Section (No animated background, no sound, no 3D hero) */}
      <section className="relative py-20 sm:py-28 lg:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-navy-950 dark:to-navy-900 border-b border-slate-200 dark:border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-cyan-400 text-xs font-semibold uppercase tracking-wider mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{COMPANY_INFO.tagline}</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-tight"
          >
            Digital Solutions Engineered for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500">
              Modern Growth
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed"
          >
            Websites, E-commerce, Android Apps, Web Applications, SEO, and Creative Design — delivered with direct WhatsApp support, free limited-time consultations, and UPI-only payments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg shadow-blue-500/25 hover:scale-[1.02] transition-transform"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enquire on WhatsApp</span>
            </a>
            <Link
              href="/services"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl border border-slate-300 dark:border-cyan-500/30 text-slate-800 dark:text-white font-semibold hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
            >
              <span>Explore 12 Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-500" /> Free Limited-Time Consultation
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-500" /> Free Limited Samples
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-cyan-500" /> Student & Startup Packages
            </span>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-16 sm:py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-5"
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Welcome to <span className="text-cyan-500">HK TECH SOLUTIONS</span>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              We are a technology-driven digital services company focused on helping startups, students, and growing businesses establish a powerful online presence. From custom Next.js websites and Android apps to brand logos and pitch decks, we combine clean engineering with modern design.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/about"
                className="px-5 py-2.5 rounded-lg bg-blue-600/10 text-blue-600 dark:text-cyan-400 font-semibold text-sm hover:bg-blue-600/20 transition-colors"
              >
                About Us →
              </Link>
              <Link
                href="/founder"
                className="px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold text-sm hover:border-cyan-400 transition-colors"
              >
                Founder Profile
              </Link>
            </div>
          </motion.div>

          {/* 5. Selective 3D Effect in Why Choose Us / Intro */}
          <div>
            <Selective3DAccent />
          </div>
        </div>
      </section>

      {/* 3. Interactive Service Cards */}
      <section className="py-16 sm:py-24 bg-slate-50 dark:bg-navy-950 border-y border-slate-200 dark:border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
                Our Digital Services
              </h2>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                12 specialized services tailored for businesses, startups, and students.
              </p>
            </div>
            <Link
              href="/services"
              className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline inline-flex items-center gap-1"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 6).map((service, idx) => (
              <motion.div
                key={service.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                whileHover={{ y: -6 }}
                className="group p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15 shadow-sm hover:shadow-xl hover:border-cyan-400/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-cyan-400">
                    {service.category}
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
                  >
                    Details →
                  </Link>
                  <a
                    href={getWhatsAppUrl(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                  >
                    WhatsApp Quote
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Portfolio */}
      <section className="py-16 sm:py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Featured Portfolio
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Sample showcases (real client projects will be added as completed).
              </p>
            </div>
            <Link
              href="/portfolio"
              className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
            >
              View Portfolio →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PORTFOLIO_ITEMS.map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-cyan-500/15"
              >
                <span className="text-xs font-semibold text-cyan-500">
                  {item.category}
                </span>
                <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2.5 py-1 rounded-md bg-blue-500/10 text-blue-600 dark:text-cyan-400"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 & 6. Why Choose Us & Achievements */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-950 border-y border-slate-200 dark:border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              Why Choose HK TECH SOLUTIONS?
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              Transparent workflow, direct communication, and zero unnecessary complexity.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Zap,
                title: "Fast & Modern Stack",
                desc: "Built with Next.js, Tailwind CSS, and clean, maintainable code.",
              },
              {
                icon: MessageCircle,
                title: "Direct WhatsApp Support",
                desc: "No login portals or ticket queues — talk directly with us on WhatsApp.",
              },
              {
                icon: ShieldCheck,
                title: "UPI & PDF Invoices",
                desc: "Simple UPI payments (GPay, PhonePe, Paytm) with official PDF invoices.",
              },
              {
                icon: Clock,
                title: "Free Samples & Previews",
                desc: "Free limited samples and watermarked previews before final delivery.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 rounded-2xl bg-white dark:bg-navy-900 border border-slate-200 dark:border-cyan-500/15"
              >
                <item.icon className="w-8 h-8 text-cyan-500 mb-4" />
                <h3 className="font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Achievements Placeholder */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-navy-900 to-navy-800 border border-cyan-500/20 text-white grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { label: "Services Offered", value: "12+" },
              { label: "Payment Mode", value: "100% UPI" },
              { label: "Delivery", value: "Drive & WA" },
              { label: "Milestones", value: "Growing" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">
                  {stat.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-slate-300 mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Working Process */}
      <section className="py-16 sm:py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
              How We Work
            </h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">
              From your first WhatsApp message to final Google Drive delivery.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((p) => (
              <div
                key={p.step}
                className="p-6 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-cyan-500/15"
              >
                <span className="text-3xl font-black text-blue-600/30 dark:text-cyan-400/30">
                  {p.step}
                </span>
                <h3 className="mt-2 font-bold text-slate-900 dark:text-white">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 & 9. Testimonials & Success Stories */}
      <section className="py-16 sm:py-20 bg-slate-50 dark:bg-navy-950 border-y border-slate-200 dark:border-cyan-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
                Client Testimonials
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Genuine reviews will be published here (placeholder cards below).
              </p>
            </div>
            <Link
              href="/success-stories"
              className="text-sm font-semibold text-blue-600 dark:text-cyan-400 hover:underline"
            >
              Success Stories →
            </Link>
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
      </section>

      {/* 10. Seasonal Offers */}
      <section className="py-16 sm:py-20 bg-white dark:bg-navy-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-blue-950 border border-cyan-500/30 text-white">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                  Seasonal & Festival Offers
                </span>
                <h2 className="text-3xl font-bold">
                  Unlock Special Discounts & Loyalty Perks
                </h2>
                <p className="text-slate-300 text-sm">
                  Take advantage of our limited-time festival offers, referral discounts, cashback, and student/startup packages.
                </p>
              </div>
              <CountdownTimer />
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {MARKETING_OFFERS.map((offer) => (
                <div
                  key={offer.title}
                  className="p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <span className="text-[11px] font-semibold text-cyan-400 uppercase">
                    {offer.badge}
                  </span>
                  <h3 className="mt-1 font-bold text-sm">{offer.title}</h3>
                  <p className="mt-1 text-xs text-slate-300">{offer.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. WhatsApp Call-To-Action */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Ready to Build Something Great?
          </h2>
          <p className="text-blue-50 text-lg">
            Start with a free limited-time consultation on WhatsApp. No login required.
          </p>
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-navy-950 text-white font-bold shadow-xl hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            <span>Chat on WhatsApp Now</span>
          </a>
        </div>
      </section>
    </div>
  );
}
