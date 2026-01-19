"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CinemaParticles } from "@/components/cinema-particles";
import { ThemeToggle } from "@/components/theme-toggle";
import { HeroSection } from "@/components/hero-section";
import { ManifestoSection } from "@/components/manifesto-section";
import { InsightSection } from "@/components/insight-section";
import { RevealSection } from "@/components/reveal-section";
import { OutcomesSection } from "@/components/outcomes-section";
import { WaitlistSection } from "@/components/waitlist-section";
import { FooterSection } from "@/components/footer-section";

gsap.registerPlugin(ScrollTrigger);

export default function AlephLanding() {
  useEffect(() => {
    // Initial page load animation
    gsap.fromTo(
      "body",
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: "power2.out" }
    );

    // Refresh ScrollTrigger after page load
    ScrollTrigger.refresh();

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      {/* Theme Toggle */}
      <ThemeToggle />

      {/* 3D Particle Background */}
      <CinemaParticles />

      {/* Main Content */}
      <main className="relative z-10 bg-transparent">
        {/* Hero - The Physics of Cinema */}
        <HeroSection />

        {/* Manifesto - The Problem */}
        <ManifestoSection />

        {/* Insight - Psychology vs Physics */}
        <InsightSection />

        {/* Reveal - Aleph */}
        <RevealSection />

        {/* Outcomes - What becomes possible */}
        <OutcomesSection />

        {/* Waitlist - Call to action */}
        <WaitlistSection />

        {/* Footer */}
        <FooterSection />
      </main>

      {/* Film grain overlay */}
      <div 
        className="fixed inset-0 z-50 pointer-events-none opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </>
  );
}
