"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";
import CopyEmailButton from "./CopyEmailButton";
import { studioInfo } from "@/data/portfolio";

const techPills = [
  "Flutter",
  "Next.js",
  "Supabase",
  "TypeScript",
  "PostgreSQL",
  "Firebase",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface-light dark:bg-surface-dark">
      {/* Geometric accent blocks */}
      <div
        className="absolute top-0 right-0 w-72 h-72 opacity-[0.045] pointer-events-none"
        style={{ background: "#034694" }}
      />
      <div
        className="absolute bottom-0 left-0 w-48 h-48 opacity-[0.06] pointer-events-none rounded-full"
        style={{ background: "#FF8000" }}
      />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <FadeIn delay={0.05}>
            <div className="inline-flex items-center gap-2 mb-6">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-brand-orange" />
              <span
                className="text-sm font-semibold tracking-widest uppercase"
                style={{ color: "#034694", fontFamily: "var(--font-mono)" }}
              >
                Mobile & Web Developer
              </span>
            </div>
          </FadeIn>

          {/* Headline */}
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.1] tracking-tight text-ink-primary dark:text-ink-dark-primary mb-6">
              Building{" "}
              <span style={{ color: "#034694" }}>Mobile</span> &{" "}
              <span style={{ color: "#FF8000" }}>Web</span> Experiences
              Users Enjoy.
            </h1>
          </FadeIn>

          {/* Sub-headline */}
          <FadeIn delay={0.15}>
            <p className="text-lg sm:text-xl text-ink-muted dark:text-ink-dark-muted leading-relaxed mb-10 max-w-2xl">
              I&apos;m {studioInfo.legalName}, a developer building responsive
              cross-platform apps with Flutter and Dart, and modern web
              interfaces with JavaScript, HTML, and CSS. I focus on clean,
              maintainable code.
            </p>
          </FadeIn>

          {/* CTAs */}
          <FadeIn delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#work"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-[#111827] hover:bg-brand-orange-hover transition-colors"
                style={{ background: "#FF8000" }}
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-3">
                <a
                  href="https://github.com/ramonnpp/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white hover:bg-brand-blue-hover transition-colors"
                  style={{ background: "#034694" }}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                  </svg>
                  GitHub
                </a>
                <CopyEmailButton variant="outline" />
              </div>
            </div>
          </FadeIn>

          {/* Tech pills */}
          <FadeIn delay={0.25}>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mt-12 pt-10 border-t border-line-light dark:border-line-dark">
              {techPills.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-medium px-3 py-1 rounded-full border border-line-light dark:border-line-dark text-ink-muted dark:text-ink-dark-muted"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
