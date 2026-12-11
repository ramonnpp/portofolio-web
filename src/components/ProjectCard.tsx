"use client";

import { motion } from "framer-motion";
import { Github, ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { FadeIn } from "./MotionPrimitives";

export default function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  return (
    <FadeIn delay={index * 0.06}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="group relative bg-card-light dark:bg-card-dark rounded-xl border border-line-light dark:border-line-dark overflow-hidden hover:border-brand-blue dark:hover:border-brand-orange transition-colors duration-300 h-full flex flex-col"
      >
        <div className="h-1 w-full flex">
          <div className="flex-1" style={{ background: "#034694" }} />
          <div className="w-16" style={{ background: "#FF8000" }} />
        </div>

        <div className="p-6 sm:p-8 flex flex-col flex-1">
          <div className="flex items-center justify-between mb-4">
            <span
              className="text-xs font-semibold tracking-wider uppercase px-2.5 py-1 rounded"
              style={{
                background: "rgba(3, 70, 148, 0.08)",
                color: "#034694",
                fontFamily: "var(--font-mono)",
              }}
            >
              {project.category}
            </span>
            <span
              className="text-xs text-ink-muted dark:text-ink-dark-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="text-2xl font-bold text-ink-primary dark:text-ink-dark-primary mb-1 tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm text-ink-muted dark:text-ink-dark-muted mb-5 font-medium">
            {project.subtitle}
          </p>

          <p className="text-sm text-ink-muted dark:text-ink-dark-muted leading-relaxed mb-6">
            {project.description}
          </p>

          {project.techStack.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6 mt-auto">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs px-2.5 py-1 rounded-md bg-surface-light dark:bg-surface-dark border border-line-light dark:border-line-dark text-ink-muted dark:text-ink-dark-muted"
                  style={{ fontFamily: "var(--font-mono)", fontSize: "0.7rem" }}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          <div className="flex items-center gap-4 pt-4 mt-auto border-t border-line-light dark:border-line-dark">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary dark:text-ink-dark-primary hover:text-brand-blue dark:hover:text-brand-orange transition-colors"
            >
              <Github className="w-4 h-4" />
              Source Code
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>
      </motion.article>
    </FadeIn>
  );
}
