"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";
import { studioInfo } from "@/data/portfolio";

export default function CopyEmailButton({
  variant = "orange",
  className = "",
}: {
  variant?: "orange" | "blue" | "outline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studioInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  const variantClasses = {
    orange:
      "bg-brand-orange text-[#111827] hover:bg-brand-orange-hover font-semibold",
    blue: "bg-brand-blue text-white hover:bg-brand-blue-hover font-semibold",
    outline:
      "bg-transparent border border-line-light dark:border-line-dark text-ink-primary dark:text-ink-dark-primary hover:border-brand-blue dark:hover:border-brand-orange hover:text-brand-blue dark:hover:text-brand-orange",
  } as const;

  return (
    <motion.button
      onClick={handleCopy}
      whileTap={{ scale: 0.96 }}
      whileHover={{ y: -1 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors cursor-pointer ${variantClasses[variant]} ${className}`}
      aria-label={`Copy email ${studioInfo.email}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {copied ? (
          <motion.span
            key="check"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-2"
          >
            <Check className="w-4 h-4" />
            Copied!
          </motion.span>
        ) : (
          <motion.span
            key="copy"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.15 }}
            className="inline-flex items-center gap-2"
          >
            <Mail className="w-4 h-4" />
            Copy Email
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
