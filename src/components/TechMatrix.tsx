"use client";

import {
  Smartphone,
  Code2,
  Layout,
  Printer,
  Triangle,
  Atom,
  FileCode,
  Paintbrush,
  Zap,
  Database,
  Server,
  Flame,
  Globe,
  GitBranch,
  Network,
  FileText,
  Rocket,
  type LucideProps,
} from "lucide-react";
import { techStack, type TechCategory } from "@/data/portfolio";
import { StaggerGroup, StaggerItem } from "./MotionPrimitives";

const iconMap: Record<string, React.FC<LucideProps>> = {
  Smartphone,
  Code2,
  Layout,
  Printer,
  Triangle,
  Atom,
  FileCode,
  Paintbrush,
  Zap,
  Database,
  Server,
  Flame,
  Globe,
  GitBranch,
  Network,
  FileText,
  Rocket,
};

export default function TechMatrix() {
  return (
    <StaggerGroup className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {techStack.map((category: TechCategory, idx: number) => (
        <StaggerItem key={category.category}>
          <div className="h-full bg-card-light dark:bg-card-dark rounded-xl border border-line-light dark:border-line-dark p-6 hover:border-brand-blue dark:hover:border-brand-orange transition-colors duration-300">
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-line-light dark:border-line-dark">
              <span
                className="text-xs font-bold"
                style={{
                  color: "#FF8000",
                  fontFamily: "var(--font-mono)",
                }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="text-sm font-bold text-ink-primary dark:text-ink-dark-primary leading-snug">
                {category.category}
              </h3>
            </div>

            <ul className="space-y-3">
              {category.items.map((item) => {
                const Icon = iconMap[item.icon] || Code2;
                return (
                  <li key={item.name} className="flex items-center gap-3">
                    <span
                      className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
                      style={{ background: "rgba(3, 70, 148, 0.06)" }}
                    >
                      <Icon
                        className="w-4 h-4"
                        style={{ color: "#034694" }}
                      />
                    </span>
                    <span
                      className="text-sm text-ink-primary dark:text-ink-dark-primary font-medium"
                      style={{ fontFamily: "var(--font-mono)" }}
                    >
                      {item.name}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </StaggerItem>
      ))}
    </StaggerGroup>
  );
}
