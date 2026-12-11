"use client";

import { motion } from "framer-motion";
import { Code2, Layers, Sparkles, ShieldCheck } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";

const services = [
  {
    icon: Layers,
    title: "Arsitektur Sistem End-to-End",
    description:
      "Dari desain database dan API contracts hingga implementasi dan deployment otomatis. Arsitektur yang terukur sejak awal mengurangi tech debt di kemudian hari.",
    highlight: "No more rewrites later",
  },
  {
    icon: Code2,
    title: "Mobile & Web Development",
    description:
      "Aplikasi Flutter untuk tablet, mobile, dan web platform. Shared codebase, konsistent UI, dan deployment pipeline yang streamlined.",
    highlight: "Flutter, Next.js, TypeScript",
  },
  {
    icon: Sparkles,
    title: "Real-Time Integration",
    description:
      "Supabase Realtime, WebSocket, dan optimasi optimistic UI. Data tersinkronisasi di semua perangkat tanpa polling yang boros.",
    highlight: "Sub-100ms update latency",
  },
  {
    icon: ShieldCheck,
    title: "Keamanan & Otorisasi",
    description:
      "Row Level Security (RLS), autentikasi multi-role, dan audit trail. Akses data terkontrol sampai level baris database.",
    highlight: "PostgreSQL RLS",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="bg-card-light dark:bg-card-dark py-20 sm:py-28 border-t border-line-light dark:border-line-dark scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <div className="mb-12 max-w-2xl">
            <p
              className="text-xs font-bold tracking-widest uppercase mb-2"
              style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
            >
              Layanan
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-ink-primary dark:text-ink-dark-primary tracking-tight mb-4">
              Apa yang Kami{" "}
              <span style={{ color: "#034694" }}>Bangun</span>
            </h2>
            <p className="text-base text-ink-muted dark:text-ink-dark-muted leading-relaxed">
              Fokus pada sistem yang benar-benar digunakan di produksi — bukan
              prototype yang mati di GitHub.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {services.map((service, idx) => (
            <FadeIn key={service.title} delay={idx * 0.07}>
              <motion.div
                whileHover={{ y: -3 }}
                className="bg-surface-light dark:bg-surface-dark border border-line-light dark:border-line-dark rounded-xl p-6 hover:border-brand-blue dark:hover:border-brand-orange transition-colors duration-300"
              >
                <div className="flex items-start gap-4">
                  <span
                    className="flex items-center justify-center w-12 h-12 rounded-xl shrink-0"
                    style={{ background: "rgba(3, 70, 148, 0.08)" }}
                  >
                    <service.icon
                      className="w-6 h-6"
                      style={{ color: "#034694" }}
                    />
                  </span>
                  <div>
                    <h3 className="font-bold text-ink-primary dark:text-ink-dark-primary mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-ink-muted dark:text-ink-dark-muted leading-relaxed mb-3">
                      {service.description}
                    </p>
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-md"
                      style={{
                        background: "rgba(255, 128, 0, 0.1)",
                        color: "#FF8000",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {service.highlight}
                    </span>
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
