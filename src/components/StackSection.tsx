"use client";

import TechMatrix from "./TechMatrix";
import { FadeIn } from "./MotionPrimitives";

export default function StackSection() {
  return (
    <section
      id="stack"
      className="bg-surface-light dark:bg-surface-dark py-14 sm:py-20 border-t border-line-light dark:border-line-dark scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 max-w-2xl">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
            >
              Technical Stack
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-primary dark:text-ink-dark-primary tracking-tight mb-4">
              Tech Stack{" "}
              <span style={{ color: "#034694" }}>Matrix</span>
            </h2>
            <p className="text-base text-ink-muted dark:text-ink-dark-muted leading-relaxed">
              The tools I use day to day, grouped by the role they play in
              building applications.
            </p>
          </div>
        </FadeIn>

        <TechMatrix />
      </div>
    </section>
  );
}
