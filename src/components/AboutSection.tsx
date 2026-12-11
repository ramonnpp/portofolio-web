"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Smartphone, Database } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

const focusAreas = [
  {
    icon: Smartphone,
    title: "Cross-Platform Mobile",
    description:
      "Responsive mobile and tablet applications built with Flutter and Dart, with a focus on structured code and consistent UI.",
  },
  {
    icon: Code2,
    title: "Modern Web Interfaces",
    description:
      "Interactive web experiences built with HTML, CSS, and JavaScript, designed to be clear, accessible, and easy to maintain.",
  },
  {
    icon: Database,
    title: "Backend & Data Flows",
    description:
      "Backend and database workflows using PHP, Laravel, MySQL, and PostgreSQL, with reliable data flows between client and server.",
  },
  {
    icon: Layers,
    title: "Architecture & Maintainability",
    description:
      "Clean code architecture, design system consistency, and maintainable state management so applications stay easy to evolve over time.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="bg-card-light dark:bg-card-dark py-14 sm:py-20 border-t border-line-light dark:border-line-dark scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 max-w-2xl">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
            >
              About
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-primary dark:text-ink-dark-primary tracking-tight mb-4">
              What I <span style={{ color: "#034694" }}>Focus On</span>
            </h2>
            <p className="text-base text-ink-muted dark:text-ink-dark-muted leading-relaxed">
              As a tech enthusiast, I also use AI tools like Gemini and Claude
              while continuously exploring modern engineering practices, so the
              applications I build stay practical, scalable, and easy to evolve.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {focusAreas.map((area, idx) => (
            <FadeIn key={area.title} delay={idx * 0.07}>
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-surface-light dark:bg-surface-dark border border-line-light dark:border-line-dark rounded-xl p-6 hover:border-brand-blue dark:hover:border-brand-orange transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "rgba(3, 70, 148, 0.08)" }}
                  >
                    <area.icon className="w-6 h-6" style={{ color: "#034694" }} />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink-primary dark:text-ink-dark-primary mb-2">
                      {area.title}
                    </h3>
                    <p className="text-sm text-ink-muted dark:text-ink-dark-muted leading-relaxed">
                      {area.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
