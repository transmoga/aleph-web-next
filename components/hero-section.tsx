"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AlephLogo } from "./aleph-logo";

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo reveal animation
      gsap.fromTo(
        logoRef.current,
        { 
          opacity: 0, 
          y: -30,
          scale: 0.95
        },
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          duration: 1.2, 
          ease: "power3.out",
          delay: 0.1
        }
      );

      // Title reveal animation
      gsap.fromTo(
        titleRef.current,
        { 
          opacity: 0, 
          y: 60,
          clipPath: "inset(100% 0% 0% 0%)"
        },
        { 
          opacity: 1, 
          y: 0, 
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4, 
          ease: "power4.out",
          delay: 0.3
        }
      );

      // Subtitle fade in
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 30 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: "power3.out",
          delay: 0.8
        }
      );

      // Scroll indicator pulse
      gsap.to(scrollIndicatorRef.current, {
        y: 10,
        opacity: 0.5,
        duration: 1.5,
        ease: "power2.inOut",
        repeat: -1,
        yoyo: true,
        delay: 1.5
      });

      
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center px-6"
    >
      <div className="text-center max-w-5xl mx-auto relative z-10">
        <div ref={logoRef} className="flex flex-col items-center">
          <AlephLogo className="w-40 sm:w-52 md:w-64 lg:w-80 h-auto" fill="currentColor" />
          <h1 
            ref={titleRef}
            className="mt-3 md:mt-4 text-xs sm:text-sm md:text-base tracking-[0.2em] sm:tracking-[0.25em] text-muted-foreground uppercase w-40 sm:w-52 md:w-64 lg:w-80"
          >
            The Physics of Cinema
          </h1>
        </div>
        
        <p 
          ref={subtitleRef}
          className="mt-16 md:mt-24 text-foreground text-2xl sm:text-3xl md:text-4xl lg:text-5xl max-w-4xl mx-auto font-medium tracking-tight leading-tight"
        >
          Cinema has laws.<br className="hidden sm:block" />
          <span className="text-muted-foreground">We made them computable.</span>
        </p>
      </div>

      <div 
        ref={scrollIndicatorRef}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-xs tracking-[0.3em] text-muted-foreground uppercase">
          Scroll to reveal
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-muted-foreground/50 to-transparent" />
      </div>
    </section>
  );
}
