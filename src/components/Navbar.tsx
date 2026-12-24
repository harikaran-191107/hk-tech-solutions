"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Search, Sun, Moon, MessageCircle } from "lucide-react";
import { HKLogo } from "./HKLogo";
import { useTheme } from "./ThemeProvider";
import { SERVICES, getWhatsAppUrl } from "@/data/siteData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const SEARCHABLE_PAGES = [
  { title: "Home", href: "/", category: "Page" },
  { title: "About Us", href: "/about", category: "Page" },
  { title: "Company Profile", href: "/company-profile", category: "Page" },
  { title: "Founder Profile", href: "/founder", category: "Page" },
  { title: "Our Services", href: "/services", category: "Page" },
  { title: "Portfolio", href: "/portfolio", category: "Page" },
  { title: "Pricing & Packages", href: "/pricing", category: "Page" },
  { title: "Testimonials", href: "/testimonials", category: "Page" },
  { title: "Customer Success Stories", href: "/success-stories", category: "Page" },
  { title: "Our Process", href: "/process", category: "Page" },
  { title: "FAQ", href: "/faq", category: "Page" },
  { title: "Contact Us", href: "/contact", category: "Page" },
  { title: "Privacy Policy", href: "/privacy-policy", category: "Legal" },
  { title: "Terms & Conditions", href: "/terms", category: "Legal" },
];

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const serviceHits = SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.shortDesc.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
    ).map((s) => ({
      title: s.title,
      href: `/services/${s.slug}`,
      category: s.category,
    }));
    const pageHits = SEARCHABLE_PAGES.filter((p) =>
      p.title.toLowerCase().includes(q)
    );
    return [...serviceHits, ...pageHits].slice(0, 8);
  }, [query]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200/70 dark:border-cyan-500/15 bg-white/80 dark:bg-navy-950/80 backdrop-blur-xl transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="shrink-0">
          <HKLogo size="sm" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-cyan-500/10"
                    : "text-slate-700 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 hover:bg-slate-100 dark:hover:bg-white/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search website"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={toggleTheme}
            aria-label="Toggle dark/light mode"
            className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5 text-amber-400" />
            ) : (
              <Moon className="w-5 h-5 text-slate-700" />
            )}
          </button>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-500 text-white text-sm font-semibold shadow-md shadow-blue-500/20 hover:opacity-95 transition-opacity"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Enquire</span>
          </a>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Live Search Bar */}
      {searchOpen && (
        <div className="border-t border-slate-200 dark:border-cyan-500/15 bg-white dark:bg-navy-900 px-4 py-3">
          <div className="max-w-3xl mx-auto relative">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-300 dark:border-cyan-500/30 bg-slate-50 dark:bg-navy-950">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search services, pricing, FAQ, or pages..."
                autoFocus
                className="w-full bg-transparent text-sm text-slate-900 dark:text-white focus:outline-none"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="text-xs text-slate-400 hover:text-slate-200"
                >
                  Clear
                </button>
              )}
            </div>
            {query && (
              <div className="mt-2 rounded-xl border border-slate-200 dark:border-cyan-500/20 bg-white dark:bg-navy-950 shadow-xl overflow-hidden">
                {searchResults.length > 0 ? (
                  searchResults.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => {
                        setSearchOpen(false);
                        setQuery("");
                      }}
                      className="flex items-center justify-between px-4 py-2.5 text-sm hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                    >
                      <span className="font-medium text-slate-900 dark:text-white">
                        {item.title}
                      </span>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-cyan-400">
                        {item.category}
                      </span>
                    </Link>
                  ))
                ) : (
                  <p className="px-4 py-3 text-sm text-slate-500">
                    No matching services or pages found.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 dark:border-cyan-500/15 bg-white dark:bg-navy-950 px-4 py-4 space-y-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 grid grid-cols-2 gap-2">
            <Link
              href="/founder"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm text-slate-600 dark:text-slate-400"
            >
              Founder Profile
            </Link>
            <Link
              href="/process"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm text-slate-600 dark:text-slate-400"
            >
              Our Process
            </Link>
            <Link
              href="/faq"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm text-slate-600 dark:text-slate-400"
            >
              FAQ
            </Link>
            <Link
              href="/testimonials"
              onClick={() => setMobileOpen(false)}
              className="px-3 py-2 text-sm text-slate-600 dark:text-slate-400"
            >
              Testimonials
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
