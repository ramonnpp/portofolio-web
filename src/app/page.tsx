"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import WorkSection from "@/components/WorkSection";
import StackSection from "@/components/StackSection";
import MediaSection from "@/components/MediaSection";
import ContactSection from "@/components/ContactSection";
import { MotionConfig } from "framer-motion";

export default function Home() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <AboutSection />
        <WorkSection />
        <StackSection />
        <MediaSection />
      </main>
      <ContactSection />
    </MotionConfig>
  );
}
