"use client";

import { FadeIn } from "./MotionPrimitives";
import { projects } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function WorkSection() {
  return (
    <section
      id="work"
      className="bg-surface-light dark:bg-surface-dark py-14 sm:py-20 border-t border-line-light dark:border-line-dark scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 max-w-2xl">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
            >
              Featured Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-primary dark:text-ink-dark-primary tracking-tight mb-4">
              Selected{" "}
              <span style={{ color: "#034694" }}>Projects</span>
            </h2>
            <p className="text-base text-ink-muted dark:text-ink-dark-muted leading-relaxed">
              Each project is described by its context, the approach I took,
              and the technical challenges I worked through.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard key={project.slug} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
