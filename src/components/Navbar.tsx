"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "./ThemeToggle";
import { studioInfo } from "@/data/portfolio";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Stack", href: "#stack" },
  { label: "Media", href: "#media" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface-light/90 dark:bg-surface-dark/90 backdrop-blur-md border-b border-line-light dark:border-line-dark">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Brand + Status */}
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-extrabold text-lg text-ink-primary dark:text-ink-dark-primary tracking-tight group-hover:text-brand-blue dark:group-hover:text-brand-orange transition-colors">
              MonTech
            </span>
          </Link>
          <span className="hidden sm:flex items-center gap-1.5 text-xs font-medium text-ink-muted dark:text-ink-dark-muted">
            <span className="inline-block w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
            Available for Work
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm font-medium text-ink-muted dark:text-ink-dark-muted hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="w-px h-5 bg-line-light dark:bg-line-dark mx-1" />
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-2">
          <ThemeToggle />
          <button
            className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-brand-blue/5 dark:hover:bg-white/5 transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-line-light dark:border-line-dark bg-surface-light dark:bg-surface-dark px-4 py-4 flex flex-col gap-3"
          >
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-ink-primary dark:text-ink-dark-primary hover:text-brand-blue dark:hover:text-brand-orange transition-colors py-2"
              >
                {item.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
