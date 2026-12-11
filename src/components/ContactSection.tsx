"use client";

import { Mail } from "lucide-react";
import { FadeIn } from "./MotionPrimitives";
import CopyEmailButton from "./CopyEmailButton";
import { SocialLinksFooter } from "./SocialLinks";
import { studioInfo } from "@/data/portfolio";

export default function ContactSection() {
  return (
    <>
      {/* CTA Block */}
      <section
        id="contact"
        className="relative overflow-hidden"
        style={{ background: "#034694" }}
      >
        <div
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.05] pointer-events-none -translate-y-1/2 translate-x-1/2"
          style={{ background: "#FF8000" }}
        />
        <div
          className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full opacity-[0.04] pointer-events-none translate-y-1/2"
          style={{ background: "#ffffff" }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="max-w-2xl mx-auto text-center">
            <FadeIn>
              <p
                className="text-xs font-bold tracking-widest uppercase mb-4"
                style={{ color: "#FF8000", fontFamily: "var(--font-mono)" }}
              >
                Get in Touch
              </p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
                Have a project in mind{" "}
                <span style={{ color: "#FF8000" }}>to build</span>?
              </h2>
              <p className="text-lg text-white/70 mb-10 leading-relaxed">
                I am open to conversations about mobile apps, web interfaces,
                and full-stack systems. Let&apos;s talk about what you need.
              </p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <CopyEmailButton
                  variant="orange"
                  className="text-base px-6 py-3"
                />
                <a
                  href={`mailto:${studioInfo.email}`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all"
                >
                  <Mail className="w-4 h-4" />
                  Send an Email
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.15}>
              <div className="flex justify-center mt-10">
                <SocialLinksFooter />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-line-dark bg-surface-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center gap-2">
            <p
              className="text-sm text-ink-dark-muted"
              style={{ fontFamily: "var(--font-mono)" }}
            >
              © {new Date().getFullYear()}{" "}
              <span style={{ color: "#034694" }}>ramonnpp</span> — Built
              with Next.js & Framer Motion
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
