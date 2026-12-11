"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

export default function MediaSection() {
  const channels = [
    {
      label: "GitHub",
      sublabel: "@ramonnpp",
      href: socialLinks.github,
      Icon: Github,
      color: "#034694",
      description:
        "Open-source code, utility libraries, and side projects.",
    },
  ];

  return (
    <section
      id="media"
      className="bg-card-light dark:bg-card-dark py-14 sm:py-20 border-t border-line-light dark:border-line-dark scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
            >
              Open Source
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-primary dark:text-ink-dark-primary tracking-tight">
              Media &{" "}
              <span style={{ color: "#034694" }}>Open Source</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {channels.map(
            ({ label, sublabel, href, Icon, color, description }, idx) => (
              <FadeIn key={label} delay={idx * 0.08}>
                <motion.a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -4 }}
                  className="group relative bg-surface-light dark:bg-surface-dark border border-line-light dark:border-line-dark rounded-xl p-6 hover:border-brand-blue dark:hover:border-brand-orange transition-colors duration-300 cursor-pointer block"
                >
                  <div
                    className="absolute left-0 top-0 bottom-0 rounded-l-xl"
                    style={{ width: "4px", background: color }}
                  />

                  <div className="pl-5">
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="flex items-center justify-center w-10 h-10 rounded-lg"
                        style={{ background: `${color}18` }}
                      >
                        <Icon className="w-5 h-5" style={{ color }} />
                      </span>
                      <div>
                        <p className="font-bold text-ink-primary dark:text-ink-dark-primary">
                          {label}
                        </p>
                        <p
                          className="text-xs text-ink-muted dark:text-ink-dark-muted"
                          style={{ fontFamily: "var(--font-mono)" }}
                        >
                          {sublabel}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-ink-muted dark:text-ink-dark-muted ml-auto group-hover:text-brand-blue dark:group-hover:text-brand-orange transition-colors" />
                    </div>
                    <p className="text-sm text-ink-muted dark:text-ink-dark-muted leading-relaxed">
                      {description}
                    </p>
                  </div>
                </motion.a>
              </FadeIn>
            )
          )}
        </div>
      </div>
    </section>
  );
}
